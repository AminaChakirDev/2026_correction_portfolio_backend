import * as ProjectModel from "../models/project.model.js";
import AppError from "../errors/AppError.js";

export const getAllProjects = async () => {
  return await ProjectModel.findAll();
};

export const getProjectById = async (id) => {
  const project = await ProjectModel.findById(id);

  if (!project) {
    throw new AppError("Le projet est introuvable", 404);
  }

  return project;
};

export const createProject = async (data) => {
  const id = await ProjectModel.create(data);

  return await ProjectModel.findById(id);
};

export const updateProject = async (id, data) => {
  const existingProject = await ProjectModel.findById(id);

  if (!existingProject) {
    throw new AppError("Le projet est introuvable", 404);
  }

  const isUpdated = await ProjectModel.update(id, data);

  if (!isUpdated) {
    throw new AppError("La requête n'a pas abouti", 400);
  }

  return await ProjectModel.findById(id);
};

export const remove = async (id) => {
  const existingProject = await ProjectModel.findById(id);

  if (!existingProject) {
    throw new AppError("Le projet est introuvable", 404);
  }

  const isDeleted = await ProjectModel.remove(id);

  if (!isDeleted) {
    throw new AppError("La requête n'a pas abouti", 400);
  }

  return;
};
