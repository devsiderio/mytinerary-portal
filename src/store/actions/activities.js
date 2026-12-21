import axios from "axios";
import apiUrl from "../../apiUrl";
import { createAsyncThunk } from "@reduxjs/toolkit";

const read_activities = createAsyncThunk("read_activities", async (obj) => {
  try {
    const data = await axios(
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
