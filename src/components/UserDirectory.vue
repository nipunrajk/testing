<template>
  <div>
    <header>
      <h1>User Directory</h1>
      <div>
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Search users..."
          class="search-input"
        />
      </div>
      <button @click="isModalVisible = true" class="add-user-btn">Add User (CSV)</button>
    </header>

    <!-- CSV Upload Modal Component -->
    <CsvUploadModal
      :is-visible="isModalVisible"
      @close="isModalVisible = false"
      @upload="handleFileUpload"
    />

    <div v-if="filteredUsers.length > 0" class="user-cards-container">
      <UserCard
        v-for="user in filteredUsers"
        :key="user.id"
        :user="user"
        @delete="handleDeleteUser"
      />
    </div>
    <div v-else class="no-users">No users found.</div>
  </div>
</template>

<script>
import UserCard from './userCard.vue';
import CsvUploadModal from './CsvUploadModal.vue';
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'UserDirectory',
  components: {
    UserCard,
    CsvUploadModal,
  },
  data() {
    return {
      searchQuery: '',
      isModalVisible: false,
      uploadError: '',
    };
  },
  created() {
    this.initialize();
  },
  methods: {
    ...mapActions({
      fetchUsers: 'fetchUsers',
      addUser: 'addUser',
      deleteUserAction: 'deleteUser',
    }),
    async initialize() {
      try {
        await this.fetchUsers();
      } catch (error) {
        console.error('Error initializing users:', error);
      }
    },
    handleDeleteUser(userId) {
      this.deleteUserAction(userId);
    },
    async handleFileUpload(file) {
      try {
        // Here you would typically send the file to your backend
        console.log('Uploading file:', file.name);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // After successful upload
        this.$toast.success('Users uploaded successfully!');
        this.isModalVisible = false;
        
        // Refresh the user list
        await this.fetchUsers();
      } catch (error) {
        console.error('Error uploading file:', error);
        this.uploadError = 'Failed to upload file. Please try again.';
      }
    },
  },
  computed: {
    ...mapGetters(['allUsers', 'currentPage', 'totalPages']),
    filteredUsers() {
      if (!this.searchQuery.trim()) return this.allUsers || [];

      const query = this.searchQuery.trim().toLowerCase();
      const users = this.allUsers || [];

      if (!users.length) return [];

      return users.filter((user) => {
        if (!user) return false;

        const searchFields = [user.name, user.email].filter(Boolean); 

        return searchFields.some((field) =>
          String(field).toLowerCase().includes(query)
        );
      });
    },
  },
};
</script>

<style scoped>
/* Base styles */
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

h1 {
  margin: 0;
  color: #111827;
  font-size: 1.5rem;
  font-weight: 600;
}

.search-input {
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  width: 250px;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

.add-user-btn {
  background-color: #3b82f6;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s ease;
  white-space: nowrap;
}

.add-user-btn:hover {
  background-color: #2563eb;
}

.user-cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.no-users {
  text-align: center;
  color: #6b7280;
  margin-top: 2rem;
  font-size: 1.125rem;
  padding: 2rem;
  background-color: #f9fafb;
  border-radius: 8px;
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: white;
  border-radius: 8px;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  animation: modalFadeIn 0.2s ease-out;
}

@keyframes modalFadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.modal-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0.25rem;
  border-radius: 4px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

.close-btn:hover {
  background-color: #f3f4f6;
  color: #111827;
}

.modal-body {
  padding: 1.5rem;
}

.file-upload-area {
  border: 2px dashed #d1d5db;
  border-radius: 6px;
  padding: 2.5rem 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 1rem;
  background-color: #f9fafb;
}

.file-upload-area:hover {
  border-color: #3b82f6;
  background-color: #f0f7ff;
}

.file-input {
  display: none;
}

.upload-prompt p {
  margin: 0 0 0.5rem;
  color: #4b5563;
  font-size: 0.9375rem;
}

.file-types {
  font-size: 0.8125rem;
  color: #6b7280;
  margin: 0;
}

.file-selected {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: white;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  font-size: 0.9375rem;
}

.remove-file-btn {
  background: none;
  border: 1px solid #dc2626;
  color: #dc2626;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.8125rem;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
}

.remove-file-btn:hover {
  background-color: #fef2f2;
}

.error-message {
  color: #dc2626;
  font-size: 0.875rem;
  margin-top: 0.5rem;
  text-align: center;
}

.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  background-color: #f9fafb;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
}

.cancel-btn, .upload-btn {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9375rem;
}

.cancel-btn {
  background-color: white;
  border: 1px solid #d1d5db;
  color: #374151;
}

.cancel-btn:hover {
  background-color: #f9fafb;
  border-color: #9ca3af;
}

.upload-btn {
  background-color: #3b82f6;
  border: 1px solid #3b82f6;
  color: white;
  min-width: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-btn:hover:not(:disabled) {
  background-color: #2563eb;
  border-color: #2563eb;
}

.upload-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  background-color: #93c5fd;
  border-color: #93c5fd;
}

/* Loading spinner */
@keyframes spin {
  to { transform: rotate(360deg); }
}

.uploading-spinner {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s ease-in-out infinite;
  margin-right: 0.5rem;
}

/* Responsive styles */
@media (max-width: 640px) {
  header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-input {
    width: 100%;
  }
  
  .add-user-btn {
    width: 100%;
  }
  
  .modal-content {
    width: 100%;
    margin: 1rem;
  }
  
  .user-cards-container {
    grid-template-columns: 1fr;
  }
}
</style>
