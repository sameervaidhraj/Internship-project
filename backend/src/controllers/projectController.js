import Project from '../models/Project.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const listProjects = asyncHandler(async (req, res) => {
  const {
    search = '',
    category = '',
    tech = '',
    sort = '-createdAt',
    page = 1,
    limit = 6,
    featured
  } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  if (category) query.category = category;
  if (tech) query.technologies = { $in: [tech] };
  if (featured !== undefined) query.featured = featured === 'true';

  const pageNumber = Number(page);
  const pageSize = Number(limit);
  const total = await Project.countDocuments(query);
  const projects = await Project.find(query)
    .sort(sort)
    .skip((pageNumber - 1) * pageSize)
    .limit(pageSize);

  res.json({ projects, total, page: pageNumber, pages: Math.ceil(total / pageSize) || 1 });
});

export const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json(project);
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json({ message: 'Project deleted' });
});
