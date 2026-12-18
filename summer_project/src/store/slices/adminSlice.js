import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient } from "../../utils/api";

// The backend has no "me" endpoint, so pick the signed-in admin out of /admins.
// This works whether /admins lists every admin or only the caller.
export const findOwnAdmin = (admins, AID) => {
  if (!Array.isArray(admins)) return null;
  return admins.find((admin) => String(admin.AID) === String(AID)) || null;
};

export const fetchProfile = createAsyncThunk(
  "admin/fetchProfile",
  async (_, { getState, rejectWithValue }) => {
    const AID = getState().auth.user?.AID;
    if (AID === undefined || AID === null) {
      return rejectWithValue("Please log in again.");
    }
    try {
      const response = await apiClient.get(`/admins`);
      const profile = findOwnAdmin(response.data?.admin, AID);
      if (!profile) {
        return rejectWithValue("Could not find your account.");
      }
      return profile;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load your profile"
      );
    }
  }
);

// The backend writes AEmail even when it is missing, so always send it.
export const buildProfileUpdate = ({ AEmail, APassword }) => {
  const body = { AEmail: AEmail.trim() };
  if (APassword) body.APassword = APassword;
  return body;
};

export const updateProfile = createAsyncThunk(
  "admin/updateProfile",
  async ({ AEmail, APassword }, { getState, rejectWithValue }) => {
    const AID = getState().auth.user?.AID;
    if (AID === undefined || AID === null) {
      return rejectWithValue("Please log in again.");
    }
    try {
      const body = buildProfileUpdate({ AEmail, APassword });
      await apiClient.put(`/admin/${AID}`, body);
      return { AEmail: body.AEmail };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to save your profile"
      );
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    profile: null,
    loading: false,
    saving: false,
    error: null,
    saved: false,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSaved: (state) => {
      state.saved = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateProfile.pending, (state) => {
        state.saving = true;
        state.error = null;
        state.saved = false;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.saving = false;
        state.saved = true;
        if (state.profile) state.profile.AEmail = action.payload.AEmail;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearSaved } = adminSlice.actions;
export default adminSlice.reducer;

// Selectors
export const selectProfile = (state) => state.admin.profile;
export const selectProfileLoading = (state) => state.admin.loading;
export const selectProfileSaving = (state) => state.admin.saving;
export const selectProfileError = (state) => state.admin.error;
export const selectProfileSaved = (state) => state.admin.saved;
