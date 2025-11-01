import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchAllUsers = createAsyncThunk(
  'users/fetchAllUsers',
  async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    if (!response.ok) {
        throw new Error('Failed to fetch users from API');
    }
    
    const data = await response.json();
    return data.map(user => ({...user, localId: user.id}));
  }
);

const initialState = {
    list: [],
    status: 'loading',
    error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.list.unshift(action.payload);
    },
    
    deleteUser: (state, action) => {
      state.list = state.list.filter(user => user.localId !== action.payload);
    },
    
    updateUser: (state, action) => {
      const index = state.list.findIndex(user => user.localId === action.payload.localId);
      
      if (index !== -1) {
    
        state.list[index] = {
            ...state.list[index],
            ...action.payload.updates,
            company: {
                ...state.list[index].company,
                ...action.payload.updates.company,
            },
            address: {
                ...state.list[index].address,
                ...action.payload.updates.address,
            }
        };
      }
    },
  },
  
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.status = 'succeess';
        state.list = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.status = 'fail';
        state.error = action.error.message || 'error during fetching.';
      });
  },
});

export const { addUser, deleteUser, updateUser } = userSlice.actions;
export default userSlice.reducer;