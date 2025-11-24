export default {
  // Initialize nominees on page load
  initializeNominees: async () => {
    try {
      // Wait for the query to complete
      const result = FetchActiveNominees.data;
      
      console.log("Fetched nominees:", result);
      
      // Check if we have existing data
      if (result && result.length > 0) {
        // Transform database data to form format
        const nominees = result.map((row, index) => ({
          id: index + 1,
          empName: row.dependant_name || "",
          relation: row.relation || "",
          percentage: row.nominee_percentage || 0,
          dob: row.date_of_birth || "",
          age: row.age || "",
          sex: row.gender || "",
          mobile: row.mobile_no || "",
          email: row.email_id || ""
        }));
        
        console.log("Transformed nominees:", nominees);
        
        // Store in Appsmith store
        await storeValue('nominees', nominees, false);
        
      } else {
        // No existing data - initialize with 3 empty rows
        console.log("No existing nominees found, initializing empty rows");
        
        await storeValue('nominees', [
          {id: 1, empName: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: ""},
          {id: 2, empName: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: ""},
          {id: 3, empName: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: ""}
        ], false);
      }
      
    } catch (error) {
      console.error("Error initializing nominees:", error);
      
      // On error, initialize with empty rows
      await storeValue('nominees', [
        {id: 1, empName: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: ""},
        {id: 2, empName: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: ""},
        {id: 3, empName: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: ""}
      ], false);
    }
  }
}
