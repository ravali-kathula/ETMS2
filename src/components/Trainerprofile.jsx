import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Briefcase,
  Award,
  Code,
  Link2 as Link,
  Calendar,
  Edit,
  X,
  Plus,
  Check,
  ChevronRight,
  BarChart2 as TrendingUp
} from "lucide-react";

const TrainerProfile = () => {
  const [profile, setProfile] = useState({
    name: "Sumanth Reddy",
    email: "sumanth@example.com",
    phone: "+91 98765 43210",
    specialization: "Full Stack Development",
    experience: "5 Years",
    bio: "Experienced Full Stack Developer with expertise in React, Node.js, and cloud technologies. Passionate about teaching and mentoring students.",
    certifications: ["AWS Certified Solutions Architect", "ReactJS Advanced", "Node.js Certification"],
    skills: ["JavaScript", "React", "Node.js", "AWS", "MongoDB"],
    stats: {
      totalBatches: 12,
      ongoingBatches: 3,
      completedSessions: 350,
      studentsTrained: 240
    },
    socialLinks: {
      linkedin: "https://linkedin.com/in/sumanth",
      github: "https://github.com/sumanth",
      twitter: "https://twitter.com/sumanth"
    },
    availability: ["Monday", "Wednesday", "Friday"]
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({...profile});
  const [newCertification, setNewCertification] = useState("");
  const [newSkill, setNewSkill] = useState("");
  const [newSocial, setNewSocial] = useState({ platform: "", url: "" });
  const [selectedAvailability, setSelectedAvailability] = useState("");

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleStatsChange = (e) => {
    setEditForm({
      ...editForm,
      stats: {
        ...editForm.stats,
        [e.target.name]: parseInt(e.target.value) || 0
      }
    });
  };

  const handleNestedChange = (parent, e) => {
    setEditForm({
      ...editForm,
      [parent]: { ...editForm[parent], [e.target.name]: e.target.value }
    });
  };

  const handleSave = () => {
    setProfile(editForm);
    setIsEditing(false);
  };

  const addCertification = () => {
    if (newCertification.trim()) {
      setEditForm({
        ...editForm,
        certifications: [...editForm.certifications, newCertification]
      });
      setNewCertification("");
    }
  };

  const removeCertification = (index) => {
    const updatedCerts = [...editForm.certifications];
    updatedCerts.splice(index, 1);
    setEditForm({ ...editForm, certifications: updatedCerts });
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setEditForm({
        ...editForm,
        skills: [...editForm.skills, newSkill]
      });
      setNewSkill("");
    }
  };

  const removeSkill = (index) => {
    const updatedSkills = [...editForm.skills];
    updatedSkills.splice(index, 1);
    setEditForm({ ...editForm, skills: updatedSkills });
  };

  const addSocialLink = () => {
    if (newSocial.platform && newSocial.url) {
      setEditForm({
        ...editForm,
        socialLinks: {
          ...editForm.socialLinks,
          [newSocial.platform.toLowerCase()]: newSocial.url
        }
      });
      setNewSocial({ platform: "", url: "" });
    }
  };

  const removeSocialLink = (platform) => {
    const updatedLinks = { ...editForm.socialLinks };
    delete updatedLinks[platform];
    setEditForm({ ...editForm, socialLinks: updatedLinks });
  };

  const addAvailability = () => {
    if (selectedAvailability && !editForm.availability.includes(selectedAvailability)) {
      setEditForm({
        ...editForm,
        availability: [...editForm.availability, selectedAvailability]
      });
      setSelectedAvailability("");
    }
  };

  const removeAvailability = (day) => {
    setEditForm({
      ...editForm,
      availability: editForm.availability.filter(d => d !== day)
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Profile Header - Neutral Design */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 border border-gray-200">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="relative group">
              <img
                src="/placeholder-trainer.jpg"
                alt="Trainer"
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-gray-100 shadow-sm"
              />
              {isEditing && (
                <button className="absolute bottom-0 right-0 bg-gray-600 text-white p-2 rounded-full shadow-md hover:bg-gray-700 transition">
                  <Edit className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {isEditing ? editForm.name : profile.name}
                  </h1>
                  <p className="text-lg text-gray-700 flex items-center gap-2 mt-1">
                    {isEditing ? editForm.specialization : profile.specialization}
                  </p>
                  <p className="text-gray-500 mt-1">
                    {isEditing ? editForm.experience : profile.experience} Experience
                  </p>
                </div>
                
                <button
                  onClick={() => {
                    if (isEditing) {
                      setEditForm({...profile});
                    }
                    setIsEditing(!isEditing);
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-gray-700 transition self-start md:self-auto"
                >
                  {isEditing ? (
                    <>
                      <X className="h-5 w-5" />
                      Cancel Editing
                    </>
                  ) : (
                    <>
                      {/* <Edit className="h-5 w-5" /> */}
                      Edit Profile
                    </>
                  )}
                </button>
              </div>
              
              <p className="text-gray-700 mt-4">
                {isEditing ? editForm.bio : profile.bio}
              </p>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {isEditing ? (
          <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">Edit Profile</h2>
            
            {/* Basic Information */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                {/* <User className="h-5 w-5 text-gray-600" /> */}
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    value={editForm.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Specialization</label>
                  <input
                    type="text"
                    name="specialization"
                    value={editForm.specialization}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                  <input
                    type="text"
                    name="experience"
                    value={editForm.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={editForm.bio}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                />
              </div>
            </div>
            
            {/* Certifications */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                {/* <Award className="h-5 w-5 text-gray-600" /> */}
                Certifications
              </h3>
              <div className="space-y-3">
                {editForm.certifications.map((cert, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center gap-3">
                      {/* <Award className="h-5 w-5 text-gray-600" /> */}
                      <span>{cert}</span>
                    </div>
                    <button
                      onClick={() => removeCertification(index)}
                      className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newCertification}
                  onChange={(e) => setNewCertification(e.target.value)}
                  placeholder="Add new certification"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                />
                <button
                  onClick={addCertification}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2"
                >
                  {/* <Plus className="h-5 w-5" /> */}
                  Add
                </button>
              </div>
            </div>
            
            {/* Skills */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <Code className="h-5 w-5 text-gray-600" />
                Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {editForm.skills.map((skill, index) => (
                  <div key={index} className="flex items-center bg-gray-100 text-gray-800 px-4 py-2 rounded-full">
                    <span>{skill}</span>
                    <button
                      onClick={() => removeSkill(index)}
                      className="ml-2 text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add new skill"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                />
                <button
                  onClick={addSkill}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Add
                </button>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <Link className="h-5 w-5 text-gray-600" />
                Social Links
              </h3>
              <div className="space-y-4">
                {Object.entries(editForm.socialLinks).map(([platform, url]) => (
                  <div key={platform} className="flex items-center gap-3">
                    <div className="w-24">
                      <span className="capitalize bg-gray-100 text-gray-800 px-3 py-2 rounded-lg">
                        {platform}
                      </span>
                    </div>
                    <input
                      type="text"
                      name={platform}
                      value={url}
                      onChange={(e) => handleNestedChange("socialLinks", e)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                    />
                    <button
                      onClick={() => removeSocialLink(platform)}
                      className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={newSocial.platform}
                  onChange={(e) => setNewSocial({...newSocial, platform: e.target.value})}
                  placeholder="Platform (e.g., LinkedIn)"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                />
                <input
                  type="text"
                  value={newSocial.url}
                  onChange={(e) => setNewSocial({...newSocial, url: e.target.value})}
                  placeholder="URL"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                />
                <button
                  onClick={addSocialLink}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 flex items-center justify-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Add Link
                </button>
              </div>
            </div>
            
            {/* Availability */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                {/* <Calendar className="h-5 w-5 text-gray-600" /> */}
                Availability
              </h3>
              <div className="flex flex-wrap gap-3">
                {editForm.availability.map((day) => (
                  <div key={day} className="flex items-center bg-gray-100 text-gray-800 px-4 py-2 rounded-full">
                    <span>{day}</span>
                    <button
                      onClick={() => removeAvailability(day)}
                      className="ml-2 text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <select
                  value={selectedAvailability}
                  onChange={(e) => setSelectedAvailability(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                >
                  <option value="">Select a day</option>
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
                    .filter(day => !editForm.availability.includes(day))
                    .map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                </select>
                <button
                  onClick={addAvailability}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Add Day
                </button>
              </div>
            </div>
            
            {/* Stats */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-gray-600" />
                Training Statistics
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total Batches</label>
                  <input
                    type="number"
                    name="totalBatches"
                    value={editForm.stats.totalBatches}
                    onChange={handleStatsChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ongoing Batches</label>
                  <input
                    type="number"
                    name="ongoingBatches"
                    value={editForm.stats.ongoingBatches}
                    onChange={handleStatsChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Completed Sessions</label>
                  <input
                    type="number"
                    name="completedSessions"
                    value={editForm.stats.completedSessions}
                    onChange={handleStatsChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Students Trained</label>
                  <input
                    type="number"
                    name="studentsTrained"
                    value={editForm.stats.studentsTrained}
                    onChange={handleStatsChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  />
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex justify-end gap-4 pt-6 border-t">
              <button
                onClick={() => {
                  setEditForm({...profile});
                  setIsEditing(false);
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
              >
                <X className="h-5 w-5" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition flex items-center gap-2"
              >
                <Check className="h-5 w-5" />
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          /* View Mode */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {/* <User className="h-5 w-5 text-gray-600" /> */}
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    {/* <Mail className="h-5 w-5 text-gray-500" /> */}
                    <span className="text-gray-700">{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    {/* <Phone className="h-5 w-5 text-gray-500" /> */}
                    <span className="text-gray-700">{profile.phone}</span>
                  </div>
                  
                  <div className="pt-4">
                    <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                      {/* <Link className="h-5 w-5 text-gray-600" /> */}
                      Social Links
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(profile.socialLinks).map(([platform, url]) => (
                        <a 
                          key={platform} 
                          href={url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 text-gray-700 hover:text-gray-900 hover:underline p-2 rounded-lg hover:bg-gray-50 transition"
                        >
                          {/* <ChevronRight className="h-4 w-4" /> */}
                          <span className="capitalize">{platform}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Skills Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {/* <Code className="h-5 w-5 text-gray-600" /> */}
                  Skills
                </h2>
                <div className="flex flex-wrap gap-3">
                  {profile.skills.map((skill, index) => (
                    <span key={index} className="bg-gray-100 text-gray-800 px-4 py-2 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Middle Column */}
            <div className="space-y-6">
              {/* Certifications Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {/* <Award className="h-5 w-5 text-gray-600" /> */}
                  Certifications
                </h2>
                <div className="space-y-4">
                  {profile.certifications.map((cert, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      {/* <Award className="h-5 w-5 text-gray-600 mt-0.5 flex-shrink-0" /> */}
                      <span className="text-gray-700">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Availability Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {/* <Calendar className="h-5 w-5 text-gray-600" /> */}
                  Availability
                </h2>
                <div className="flex flex-wrap gap-3">
                  {profile.availability.map((day) => (
                    <span key={day} className="bg-gray-100 text-gray-800 px-4 py-2 rounded-full text-sm font-medium">
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-6">
              {/* Stats Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {/* <TrendingUp className="h-5 w-5 text-gray-600" /> */}
                  Training Statistics
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{profile.stats.totalBatches}</p>
                    <p className="text-gray-600">Total Batches</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{profile.stats.ongoingBatches}</p>
                    <p className="text-gray-600">Ongoing Batches</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{profile.stats.completedSessions}</p>
                    <p className="text-gray-600">Completed Sessions</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{profile.stats.studentsTrained}</p>
                    <p className="text-gray-600">Students Trained</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainerProfile;