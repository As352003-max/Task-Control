import React, { useState } from "react";

/**
 * Reusable mission form.  Pass an `initial` object if you're editing,
 * and an `onSuccess` callback that receives the created/updated mission.
 */
const MissionForm = ({ initial = {}, onSuccess }) => {
  const [name, setName] = useState(initial.name || "");
  const [description, setDescription] = useState(initial.description || "");
  const [launchDate, setLaunchDate] = useState(
    initial.launchDate ? initial.launchDate.slice(0, 10) : ""
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEdit = Boolean(initial._id);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const url = isEdit
      ? `/api/missions/${initial._id}`
      : `/api/missions`;
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.token ? `Bearer ${localStorage.token}` : "",
        },
        body: JSON.stringify({ name, description, launchDate }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Request failed");

      onSuccess && onSuccess(data);
      if (!isEdit) {          // reset only on create
        setName("");
        setDescription("");
        setLaunchDate("");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
