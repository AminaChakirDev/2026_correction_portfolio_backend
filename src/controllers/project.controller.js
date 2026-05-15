import { matchedData } from "express-validator";
import * as ProjectService from "../services/project.service.js";

export const getAllProjects = async (req, res) => {
  const projects = await ProjectService.getAllProjects();

  return res.json(projects);
};

export const getProjectById = async (req, res) => {
  const { id } = req.params;

  const project = await ProjectService.getProjectById(id);

  return res.json(project);
};

export const createProject = async (req, res) => {
  const { title, description, tech_stack, github_url, demo_url, image_url } =
    req.body;

  const project = await ProjectService.createProject({
    title,
    description,
    tech_stack,
    github_url,
    demo_url,
    image_url,
  });

  return res.status(201).json(project);
};

export const updateProject = async (req, res) => {
  const { title, description, tech_stack, github_url, demo_url, image_url } =
    req.body;

  const { id } = req.params;

  const project = await ProjectService.updateProject(id, {
    title,
    description,
    tech_stack,
    github_url,
    demo_url,
    image_url,
  });

  return res.json(project);
};

export const deleteProject = async (req, res) => {
  const { id } = req.params;
  await ProjectService.remove(id);
  return res.status(204).send();
};
