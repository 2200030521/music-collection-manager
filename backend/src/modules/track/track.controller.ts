import { Request, Response, NextFunction } from "express";
import * as trackService from "./track.service";

export const createTrack = async (req: any, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.id;

    const id = await trackService.createTrackService(req.body, userId);

    res.status(201).json({
      success: true,
      message: "Track created",
      id,
    });
  } catch (error) {
    next(error);
  }
};

export const getTracks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tracks = await trackService.getTracksService(req.query);

    res.json({
      success: true,
      data: tracks,
    });
  } catch (error) {
    next(error);
  }
};

export const getTrackById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const track = await trackService.getTrackByIdService(Number(req.params.id));

    res.json({
      success: true,
      data: track,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTrack = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await trackService.updateTrackService(Number(req.params.id), req.body);

    res.json({
      success: true,
      message: "Track updated",
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTrack = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await trackService.deleteTrackService(Number(req.params.id));

    res.json({
      success: true,
      message: "Track deleted",
    });
  } catch (error) {
    next(error);
  }
};

export const toggleFavourite = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await trackService.toggleFavouriteService(Number(req.params.id));

    res.json({
      success: true,
      message: "Favourite toggled",
    });
  } catch (error) {
    next(error);
  }
};