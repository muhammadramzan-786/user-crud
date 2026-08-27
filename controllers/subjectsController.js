import Subjects from "../models/Subjects.js";

let subjectsCache = null;
let cacheTimestamp = 0;
let isFetching = false;
const CACHE_TTL = 60 * 1000;

const refreshCache = async () => {
  if (isFetching) return; // pehle se koi refresh kar raha hai
  isFetching = true;
  try {
    const subjects = await Subjects.find();
    subjectsCache = subjects;
    cacheTimestamp = Date.now();
  } finally {
    isFetching = false;
  }
};

export const getSubjects = async (req, res) => {
  try {
    // Cache hai → purana data bhejo, background mein refresh karo
    if (subjectsCache) {
      const isStale = Date.now() - cacheTimestamp > CACHE_TTL;
      if (isStale) refreshCache(); // background mein, await nahi!
      
      return res.status(200).json({
        success: true,
        data: subjectsCache, // purana ya naya jo bhi hai
        cached: true
      });
    }

    // Pehli baar — koi cache nahi, wait karna padega
    await refreshCache();
    res.status(200).json({
      success: true,
      data: subjectsCache,
      cached: false
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create/Update/Delete mein clearCache ki jagah refreshCache
export const createSubjects = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ success: false, message: "Request body is required" });
    }
    const subjects = await Subjects.create(req.body);
    refreshCache(); // background mein refresh, users slow nahi honge
    res.status(200).json({ success: true, data: subjects });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await Subjects.findByIdAndUpdate(id, req.body, { new: true });
    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }
    clearCache(); // data badla, cache invalidate karo
    res.status(200).json({
      success: true,
      data: subject
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await Subjects.findByIdAndDelete(id);
    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }
    clearCache(); // data delete hua, cache invalidate karo
    res.status(200).json({
      success: true,
      message: "Subject deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const findSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await Subjects.findById(id);
    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }
    res.status(200).json(subject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};