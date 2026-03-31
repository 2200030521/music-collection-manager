import * as trackModel from "./track.model";

export const createTrackService = async (data: any, userId: number) => {
  return await trackModel.createTrack(data, userId);
};

export const getTracksService = async (filters: any) => {
  return await trackModel.getTracks(filters);
};

export const getTrackByIdService = async (id: number) => {
  const track = await trackModel.getTrackById(id);

  if (!track) {
    throw new Error("Track not found");
  }

  return track;
};

export const updateTrackService = async (id: number, data: any) => {
  await trackModel.updateTrack(id, data);
};

export const deleteTrackService = async (id: number) => {
  await trackModel.deleteTrack(id);
};

export const toggleFavouriteService = async (id: number) => {
  await trackModel.toggleFavourite(id);
};