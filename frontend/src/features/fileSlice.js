import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { uploadFileAPI, fetchFileAPI } from '../services/fileService'

// ─── Async Thunks ─────────────────────────────────────────────────────────────

export const uploadFile = createAsyncThunk(
  'file/upload',
  async ({ formData, onProgress }, { rejectWithValue }) => {
    try {
      const response = await uploadFileAPI(formData, onProgress)
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Upload failed. Please try again.'
      )
    }
  }
)

export const fetchFile = createAsyncThunk(
  'file/fetch',
  async (token, { rejectWithValue }) => {
    try {
      const response = await fetchFileAPI(token)
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'File not found or link has expired.'
      )
    }
  }
)

// ─── Slice ────────────────────────────────────────────────────────────────────

const fileSlice = createSlice({
  name: 'file',
  initialState: {
    // Upload state
    uploading: false,
    uploadProgress: 0,
    uploadSuccess: false,
    uploadError: null,
    uploadResult: null,

    // Fetch state
    fetchLoading: false,
    fetchError: null,
    currentFile: null,
  },
  reducers: {
    resetUpload: (state) => {
      state.uploading = false
      state.uploadProgress = 0
      state.uploadSuccess = false
      state.uploadError = null
      state.uploadResult = null
    },
    setUploadProgress: (state, action) => {
      state.uploadProgress = action.payload
    },
    resetFetch: (state) => {
      state.fetchLoading = false
      state.fetchError = null
      state.currentFile = null
    },
  },
  extraReducers: (builder) => {
    // Upload
    builder
      .addCase(uploadFile.pending, (state) => {
        state.uploading = true
        state.uploadSuccess = false
        state.uploadError = null
        state.uploadResult = null
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.uploading = false
        state.uploadSuccess = true
        state.uploadProgress = 100
        state.uploadResult = action.payload.data
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.uploading = false
        state.uploadError = action.payload
        state.uploadProgress = 0
      })

    // Fetch
    builder
      .addCase(fetchFile.pending, (state) => {
        state.fetchLoading = true
        state.fetchError = null
        state.currentFile = null
      })
      .addCase(fetchFile.fulfilled, (state, action) => {
        state.fetchLoading = false
        state.currentFile = action.payload.data
      })
      .addCase(fetchFile.rejected, (state, action) => {
        state.fetchLoading = false
        state.fetchError = action.payload
      })
  },
})

export const { resetUpload, setUploadProgress, resetFetch } = fileSlice.actions
export default fileSlice.reducer
