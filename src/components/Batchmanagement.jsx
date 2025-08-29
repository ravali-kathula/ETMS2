import { useState, useEffect } from "react";
import {
  MdGroup,
  MdCalendarToday,
  MdAccessTime,
  MdLocationOn,
  MdAdd,
  MdVisibility,
  MdEdit,
  MdCheckCircle,
  MdPlayCircleFilled,
  MdPauseCircleFilled,
  MdPersonAdd,
  MdClose,
  MdDelete,
} from "react-icons/md";

const BatchManagement = () => {
  const [selectedTab, setSelectedTab] = useState("active");
  const [batches, setBatches] = useState([
    {
      id: 1,
      name: "Frontend Development Batch #23",
      course: "React.js Bootcamp",
      status: "active",
      students: [
        { id: "EMP001", name: "John Doe", email: "john@company.com", joinedDate: "2024-01-08" },
        { id: "EMP002", name: "Jane Smith", email: "jane@company.com", joinedDate: "2024-01-08" },
      ],
      maxStudents: 30,
      startDate: "2024-01-08",
      endDate: "2024-03-08",
      schedule: "Mon, Wed, Fri 2:00-4:00 PM",
      location: "Room A-101",
      progress: 35,
    },
    {
      id: 2,
      name: "Mobile Development Batch #24",
      course: "React Native",
      status: "active",
      students: [
        { id: "EMP003", name: "Alex Johnson", email: "alex@company.com", joinedDate: "2024-01-10" },
      ],
      maxStudents: 30,
      startDate: "2024-01-08",
      endDate: "2024-03-08",
      schedule: "Mon, Wed, Fri 2:00-4:00 PM",
      location: "Room A-102",
      progress: 25,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newBatch, setNewBatch] = useState({
    name: "",
    course: "",
    schedule: "",
    location: "",
    startDate: "",
    endDate: "",
    maxStudents: "30",
  });

  const [showStudentModal, setShowStudentModal] = useState(false);
  const [currentBatchId, setCurrentBatchId] = useState(null);
  const [newStudents, setNewStudents] = useState([
    { id: "", name: "", email: "", joinedDate: new Date().toISOString().split('T')[0] }
  ]);

  const [errors, setErrors] = useState({});
  const [viewedBatch, setViewedBatch] = useState(null);
  const [editBatch, setEditBatch] = useState(null);
  const [companyDomain, setCompanyDomain] = useState("company.com"); // Set your company domain here

  const validateForm = (batchData) => {
    const newErrors = {};
    const today = new Date().toISOString().split('T')[0];

    if (!batchData.name.trim()) newErrors.name = "Batch name is required";
    if (!batchData.course.trim()) newErrors.course = "Course is required";
    if (!batchData.schedule.trim()) newErrors.schedule = "Schedule is required";
    if (!batchData.location.trim()) newErrors.location = "Location is required";
    if (!batchData.startDate) newErrors.startDate = "Start date is required";
    if (!batchData.endDate) newErrors.endDate = "End date is required";
    
    if (batchData.startDate && batchData.endDate && batchData.startDate > batchData.endDate) {
      newErrors.endDate = "End date must be after start date";
    }

    if (batchData.startDate && batchData.startDate < today) {
      newErrors.startDate = "Start date cannot be in the past";
    }

    if (!batchData.maxStudents || isNaN(batchData.maxStudents)) {
      newErrors.maxStudents = "Invalid number of students";
    } else if (batchData.maxStudents < 1) {
      newErrors.maxStudents = "Must have at least 1 student";
    }

    return newErrors;
  };

  // Validate employee fields
  const validateEmployeeFields = (employee, index) => {
    const newErrors = {};
    
    if (!employee.id.trim()) {
      newErrors[`id-${index}`] = "Employee ID is required";
    } else if (!/^[A-Za-z0-9_-]+$/.test(employee.id)) {
      newErrors[`id-${index}`] = "Employee ID can only contain letters, numbers, hyphens, and underscores";
    }
    
    if (!employee.name.trim()) {
      newErrors[`name-${index}`] = "Employee name is required";
    }
    
    if (!employee.email.trim()) {
      newErrors[`email-${index}`] = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) {
      newErrors[`email-${index}`] = "Please enter a valid email";
    } else if (!employee.email.endsWith(`@${companyDomain}`)) {
      newErrors[`email-${index}`] = `Only ${companyDomain} emails are allowed`;
    }
    
    if (!employee.joinedDate) {
      newErrors[`joinedDate-${index}`] = "Join date is required";
    }
    
    return newErrors;
  };

  const determineStatus = (startDate, endDate) => {
    const today = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (today < start) return "upcoming";
    if (today >= start && today <= end) return "active";
    return "completed";
  };

  const handleAddBatch = () => {
    const formErrors = validateForm(newBatch);
    setErrors(formErrors);
    
    if (Object.keys(formErrors).length > 0) return;

    const status = determineStatus(newBatch.startDate, newBatch.endDate);
    const progress = status === "active" ? 0 : status === "completed" ? 100 : 0;

    const newEntry = {
      ...newBatch,
      id: batches.length + 1,
      status,
      students: [],
      maxStudents: Number(newBatch.maxStudents),
      progress,
    };

    setBatches((prev) => [...prev, newEntry]);
    setShowModal(false);
    setNewBatch({
      name: "",
      course: "",
      schedule: "",
      location: "",
      startDate: "",
      endDate: "",
      maxStudents: "30",
    });
    setErrors({});
  };

  const handleAddStudent = (index, field, value) => {
    const updatedStudents = [...newStudents];
    updatedStudents[index][field] = value;
    setNewStudents(updatedStudents);
  };

  const addNewStudentField = () => {
    setNewStudents([...newStudents, { id: "", name: "", email: "", joinedDate: new Date().toISOString().split('T')[0] }]);
  };

  const removeStudentField = (index) => {
    if (newStudents.length > 1) {
      const updatedStudents = [...newStudents];
      updatedStudents.splice(index, 1);
      setNewStudents(updatedStudents);
    }
  };

  const handleAddStudents = () => {
    const studentErrors = {};
    let hasErrors = false;
    
    newStudents.forEach((student, index) => {
      const fieldErrors = validateEmployeeFields(student, index);
      Object.keys(fieldErrors).forEach(key => {
        studentErrors[key] = fieldErrors[key];
        hasErrors = true;
      });
    });

    setErrors(studentErrors);
    if (hasErrors) return;

    setBatches(prevBatches =>
      prevBatches.map(batch =>
        batch.id === currentBatchId
          ? {
              ...batch,
              students: [
                ...batch.students,
                ...newStudents.map((student) => ({
                  ...student,
                  id: student.id.toUpperCase(), // Convert to uppercase for consistency
                })),
              ],
            }
          : batch
      )
    );

    setNewStudents([{ id: "", name: "", email: "", joinedDate: new Date().toISOString().split('T')[0] }]);
    setShowStudentModal(false);
  };

  const handleRemoveStudent = (batchId, studentId) => {
    if (window.confirm("Are you sure you want to remove this employee?")) {
      setBatches(prevBatches => {
        const updatedBatches = JSON.parse(JSON.stringify(prevBatches));
        const batchIndex = updatedBatches.findIndex(b => b.id === batchId);
        if (batchIndex !== -1) {
          updatedBatches[batchIndex].students = updatedBatches[batchIndex].students
            .filter(student => student.id !== studentId);
        }
        return updatedBatches;
      });
    }
  };

  const handleDeleteBatch = (batchId) => {
    if (window.confirm("Are you sure you want to delete this batch? All employee data will be lost.")) {
      setBatches(prevBatches => prevBatches.filter(batch => batch.id !== batchId));
      if (viewedBatch && viewedBatch.id === batchId) {
        setViewedBatch(null);
      }
      if (editBatch && editBatch.id === batchId) {
        setEditBatch(null);
      }
    }
  };

  const handleUpdateBatch = () => {
    const formErrors = validateForm(editBatch);
    setErrors(formErrors);
    
    if (Object.keys(formErrors).length > 0) return;

    const status = determineStatus(editBatch.startDate, editBatch.endDate);
    const updatedBatch = {
      ...editBatch,
      status,
      maxStudents: Number(editBatch.maxStudents),
    };

    setBatches((prev) =>
      prev.map((b) => (b.id === updatedBatch.id ? updatedBatch : b))
    );
    setEditBatch(null);
    setErrors({});
  };

  const activeBatches = batches.filter((batch) => batch.status === "active");
  const upcomingBatches = batches.filter((batch) => batch.status === "upcoming");
  const completedBatches = batches.filter((batch) => batch.status === "completed");

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return <MdPlayCircleFilled className="text-green-500" />;
      case "upcoming":
        return <MdPauseCircleFilled className="text-yellow-500" />;
      case "completed":
        return <MdCheckCircle className="text-gray-400" />;
      default:
        return null;
    }
  };

  const Badge = ({ status }) => {
    let style = "border px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1";
    if (status === "active") style += " bg-green-50 text-green-700 border-green-200";
    else if (status === "upcoming") style += " bg-yellow-50 text-yellow-700 border-yellow-200";
    else style += " bg-gray-50 text-gray-700 border-gray-200";

    return (
      <span className={style}>
        {getStatusIcon(status)}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const BatchCard = ({ batch }) => (
    <div className="border border-gray-200 rounded-xl p-6 mb-4 shadow-sm bg-white hover:shadow-md transition-all">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{batch.name}</h3>
            <Badge status={batch.status} />
          </div>
          <p className="text-gray-600">{batch.course}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="border border-gray-300 px-3 py-1 rounded-lg text-sm flex items-center gap-1 hover:bg-gray-50 transition-colors"
            onClick={() => setViewedBatch(batch)}
          >
            {/* <MdVisibility className="text-gray-600" />  */}
            View
          </button>
          <button
            className="border border-gray-300 px-3 py-1 rounded-lg text-sm flex items-center gap-1 hover:bg-gray-50 transition-colors"
            onClick={() => setEditBatch({...batch})}
          >
            {/* <MdEdit className="text-gray-600" /> */}

             Edit
          </button>
          <button
            className={`border px-3 py-1 rounded-lg text-sm flex items-center gap-1 transition-colors ${
              batch.status === "completed" 
                ? "border-gray-200 text-gray-400 cursor-not-allowed" 
                : "border-gray-300 hover:bg-gray-50"
            }`}
            onClick={() => {
              setCurrentBatchId(batch.id);
              setShowStudentModal(true);
            }}
            disabled={batch.status === "completed"}
            title={batch.status === "completed" ? "Cannot add employees to completed batches" : ""}
          >
            {/* <MdPersonAdd className={batch.status === "completed" ? "text-gray-400" : "text-gray-600"} />  */}
            Add
          </button>
          <button
            className="border border-red-100 px-3 py-1 rounded-lg text-sm flex items-center gap-1 hover:bg-red-50 text-red-500 transition-colors"
            onClick={() => handleDeleteBatch(batch.id)}
            title="Delete batch"
          >
            {/* <MdDelete />  */}
            Delete
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          {/* <MdGroup className="text-gray-500" /> */}
           {batch.students.length}/{batch.maxStudents} employees
        </div>
        <div className="flex items-center gap-2">
          {/* <MdAccessTime className="text-gray-500" />  */}
          {batch.schedule}
        </div>
        <div className="flex items-center gap-2">
          {/* <MdLocationOn className="text-gray-500" /> */}
           {batch.location}
        </div>
        <div className="flex items-center gap-2">
          {/* <MdCalendarToday className="text-gray-500" />  */}
          {batch.startDate} - {batch.endDate}
        </div>
      </div>
      {batch.status !== "completed" && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Progress</span>
            <span className="font-medium">{batch.progress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${batch.progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );

  const renderTabContent = () => {
    const tabMap = {
      active: activeBatches,
      upcoming: upcomingBatches,
      completed: completedBatches,
    };

    const currentBatches = tabMap[selectedTab];
    if (currentBatches.length === 0) {
      return (
        <div className="border border-gray-200 rounded-xl p-8 text-center bg-white">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No {selectedTab} batches</h3>
          <p className="text-gray-500">No data available yet.</p>
          {selectedTab === "active" && (
            <button
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors mx-auto"
              onClick={() => setShowModal(true)}
            >
              <MdAdd /> Create New Batch
            </button>
          )}
        </div>
      );
    }

    return currentBatches.map((batch) => <BatchCard key={batch.id} batch={batch} />);
  };

  const ViewBatchModal = ({ batch }) => (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-30 flex justify-center items-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-gray-900">{batch.name}</h2>
            <Badge status={batch.status} />
          </div>
          <button
            className="text-gray-400 hover:text-gray-600 p-1"
            onClick={() => setViewedBatch(null)}
          >
            <MdClose size={24} />
          </button>
        </div>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-gray-500 mb-1">Course</p>
              <p className="text-gray-900">{batch.course}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-gray-500 mb-1">Employees</p>
              <p className="text-gray-900">{batch.students.length}/{batch.maxStudents}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-gray-500 mb-1">Schedule</p>
              <p className="text-gray-900">{batch.schedule}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-gray-500 mb-1">Location</p>
              <p className="text-gray-900">{batch.location}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-gray-500 mb-1">Dates</p>
              <p className="text-gray-900">{batch.startDate} to {batch.endDate}</p>
            </div>
            {batch.status !== "completed" && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm font-medium text-gray-500 mb-1">Progress</p>
                <p className="text-gray-900">{batch.progress}%</p>
              </div>
            )}
          </div>

          <div className="mt-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-gray-900">Employees List</h3>
              <button
                className={`text-sm flex items-center gap-1 ${
                  batch.status === "completed" 
                    ? "text-gray-400 cursor-not-allowed" 
                    : "text-blue-600 hover:text-blue-800"
                }`}
                onClick={() => {
                  setCurrentBatchId(batch.id);
                  setShowStudentModal(true);
                }}
                disabled={batch.status === "completed"}
              >
                <MdPersonAdd /> Add Employee
              </button>
            </div>
            {batch.students.length === 0 ? (
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <p className="text-gray-500">No employees enrolled yet</p>
              </div>
            ) : (
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {batch.students.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{student.id}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{student.email}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{student.joinedDate}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          <button
                            onClick={() => handleRemoveStudent(batch.id, student.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title="Remove employee"
                          >
                            <MdDelete />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => setViewedBatch(null)}
            >
              Close
            </button>
            <button
              className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
              onClick={() => {
                if (window.confirm(`Are you sure you want to delete "${batch.name}"? All employee data will be lost.`)) {
                  handleDeleteBatch(batch.id);
                  setViewedBatch(null);
                }
              }}
            >
              Delete Batch
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const AddStudentModal = () => (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-30 flex justify-center items-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Add Employees</h2>
          <button
            className="text-gray-400 hover:text-gray-600"
            onClick={() => {
              setShowStudentModal(false);
              setErrors({});
              setNewStudents([{ id: "", name: "", email: "", joinedDate: new Date().toISOString().split('T')[0] }]);
            }}
          >
            <MdClose size={24} />
          </button>
        </div>
        <div className="space-y-4">
          {newStudents.map((student, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 relative">
              {index > 0 && (
                <button
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  onClick={() => removeStudentField(index)}
                >
                  <MdClose size={20} />
                </button>
              )}
              <h3 className="font-medium text-gray-700 mb-3">Employee #{index + 1}</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Employee ID*
                  </label>
                  <input
                    type="text"
                    value={student.id}
                    onChange={(e) => handleAddStudent(index, "id", e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors[`id-${index}`] ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="EMP001"
                  />
                  {errors[`id-${index}`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`id-${index}`]}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Employee Name*
                  </label>
                  <input
                    type="text"
                    value={student.name}
                    onChange={(e) => handleAddStudent(index, "name", e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors[`name-${index}`] ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Enter employee name"
                  />
                  {errors[`name-${index}`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`name-${index}`]}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email*
                  </label>
                  <input
                    type="email"
                    value={student.email}
                    onChange={(e) => handleAddStudent(index, "email", e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors[`email-${index}`] ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder={`user@${companyDomain}`}
                  />
                  {errors[`email-${index}`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`email-${index}`]}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Join Date*
                  </label>
                  <input
                    type="date"
                    value={student.joinedDate}
                    onChange={(e) => handleAddStudent(index, "joinedDate", e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors[`joinedDate-${index}`] ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors[`joinedDate-${index}`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`joinedDate-${index}`]}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          <button
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            onClick={addNewStudentField}
          >
            <MdAdd /> Add Another Employee
          </button>
          
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => {
                setShowStudentModal(false);
                setErrors({});
                setNewStudents([{ id: "", name: "", email: "", joinedDate: new Date().toISOString().split('T')[0] }]);
              }}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              onClick={handleAddStudents}
            >
              Add Employees
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Batch Management</h1>
          <p className="text-gray-600 mt-1">
            Manage your training batches and track employee progress
          </p>
        </div>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
          onClick={() => setShowModal(true)}
        >
          <MdAdd /> Create New Batch
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="grid grid-cols-3">
          {["active", "upcoming", "completed"].map((tab) => (
            <button
              key={tab}
              className={`py-3 text-center font-medium transition-colors relative ${
                selectedTab === tab
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setSelectedTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Batches
              <span className="ml-1 text-gray-400">
                ({tab === "active"
                  ? activeBatches.length
                  : tab === "upcoming"
                  ? upcomingBatches.length
                  : completedBatches.length})
              </span>
              {selectedTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Batch Cards */}
      <div className="space-y-4">{renderTabContent()}</div>

      {/* Create Batch Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-30 flex justify-center items-center p-4">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Create New Batch</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => {
                  setShowModal(false);
                  setErrors({});
                }}
              >
                <MdClose size={24} />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { name: "name", type: "text", placeholder: "Batch Name", required: true },
                { name: "course", type: "text", placeholder: "Course", required: true },
                { name: "schedule", type: "text", placeholder: "Schedule (e.g., Mon, Wed 2-4 PM)", required: true },
                { name: "location", type: "text", placeholder: "Location", required: true },
                { name: "startDate", type: "date", placeholder: "Start Date", required: true },
                { name: "endDate", type: "date", placeholder: "End Date", required: true },
                { name: "maxStudents", type: "number", placeholder: "Max Employees", required: true, min: 1 },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.placeholder}
                    {field.required && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type={field.type}
                    value={newBatch[field.name]}
                    onChange={(e) =>
                      setNewBatch((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors[field.name] ? "border-red-500" : "border-gray-300"
                    }`}
                    min={field.min}
                  />
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>
                  )}
                </div>
              ))}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => {
                    setShowModal(false);
                    setErrors({});
                  }}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={handleAddBatch}
                >
                  Save Batch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Batch Modal */}
      {viewedBatch && <ViewBatchModal key={viewedBatch.id} batch={viewedBatch} />}

      {/* Add Student Modal */}
      {showStudentModal && <AddStudentModal />}

      {/* Edit Batch Modal */}
      {editBatch && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-30 flex justify-center items-center p-4">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Edit Batch</h2>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={() => {
                  setEditBatch(null);
                  setErrors({});
                }}
              >
                <MdClose size={24} />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { name: "name", type: "text", placeholder: "Batch Name", required: true },
                { name: "course", type: "text", placeholder: "Course", required: true },
                { name: "schedule", type: "text", placeholder: "Schedule", required: true },
                { name: "location", type: "text", placeholder: "Location", required: true },
                { name: "startDate", type: "date", placeholder: "Start Date", required: true },
                { name: "endDate", type: "date", placeholder: "End Date", required: true },
                { name: "maxStudents", type: "number", placeholder: "Max Employees", required: true, min: 1 },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.placeholder}
                    {field.required && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type={field.type}
                    value={editBatch[field.name]}
                    onChange={(e) =>
                      setEditBatch((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      errors[field.name] ? "border-red-500" : "border-gray-300"
                    }`}
                    min={field.min}
                  />
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>
                  )}
                </div>
              ))}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => {
                    setEditBatch(null);
                    setErrors({});
                  }}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={handleUpdateBatch}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchManagement;