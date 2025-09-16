<template>
  <div v-if="isVisible" class="modal">
    <div class="modal-content">
      <h3>Upload CSV File</h3>
      <div class="file-input-container">
        <input
          type="file"
          ref="fileInput"
          accept=".csv"
          @change="handleFileSelect"
        />
        <p v-if="!selectedFile">Select a CSV file to upload</p>
        <div v-else class="selected-file">
          <span>{{ selectedFile.name }}</span>
          <button @click.stop="removeFile">Remove</button>
        </div>
      </div>
      <div v-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div class="modal-actions">
        <button @click="$emit('close')">Cancel</button>
        <button @click="handleUpload" :disabled="!selectedFile || isLoading">
          {{ isLoading ? 'Uploading...' : 'Upload' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CsvUploadModal',
  props: {
    isVisible: {
      type: Boolean,
      default: false
    }
  },
  emits: ['close', 'upload'],
  data() {
    return {
      selectedFile: null,
      errorMessage: '',
      isLoading: false
    };
  },
  methods: {
    triggerFileInput() {
      this.$refs.fileInput?.click();
    },
    handleFileSelect(event) {
      const file = event.target.files[0];
      this.validateAndSetFile(file);
    },
    handleDrop(event) {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      this.validateAndSetFile(file);
    },
    validateAndSetFile(file) {
      if (file && file.type === 'text/csv') {
        this.selectedFile = file;
        this.errorMessage = '';
      } else {
        this.errorMessage = 'Please select a valid CSV file';
      }
    },
    removeFile() {
      this.selectedFile = null;
      if (this.$refs.fileInput) {
        this.$refs.fileInput.value = '';
      }
      this.errorMessage = '';
    },
    async handleUpload() {
      if (!this.selectedFile) return;
      
      this.isLoading = true;
      this.errorMessage = '';
      
      try {
        // Emit the file to the parent component
        this.$emit('upload', this.selectedFile);
        
        // Reset the form
        this.removeFile();
      } catch (error) {
        console.error('Error uploading file:', error);
        this.errorMessage = 'Failed to upload file. Please try again.';
      } finally {
        this.isLoading = false;
      }
    }
  },
  watch: {
    isVisible(newVal) {
      if (!newVal) {
        // Reset the form when modal is closed
        this.removeFile();
        this.errorMessage = '';
      }
    }
  }
};
</script>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 4px;
  width: 90%;
  max-width: 400px;
}

h3 {
  margin-top: 0;
  margin-bottom: 15px;
}

.file-input-container {
  margin-bottom: 15px;
}

.selected-file {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.error {
  color: red;
  font-size: 14px;
  margin-bottom: 15px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

button {
  padding: 8px 16px;
  cursor: pointer;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: #f5f5f5;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

button:not(:disabled):hover {
  background: #e0e0e0;
}

.modal-actions button:last-child {
  background: #4CAF50;
  color: white;
  border-color: #45a049;
}

.modal-actions button:last-child:hover:not(:disabled) {
  background: #45a049;
}
</style>
