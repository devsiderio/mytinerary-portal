import axios from "axios";
import apiUrl from "../../apiUrl";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Activity, ApiResponse } from "../../types/api";

const read_activities = createAsyncThunk<
  { activities: Activity[] },
  { itinerary_id: string }
>("read_activities", async (obj) => {
  try {
    const data = await axios.get<ApiResponse<Activity[]>>(
      apiUrl + "activities?itinerary_id=" + encodeURIComponent(obj.itinerary_id)
    );
    return {
      activities: data.data.response ?? [],
    };
  } catch {
    return {
      activities: [],
    };
  }
});

const activity_actions = { read_activities };
export default activity_actions;
