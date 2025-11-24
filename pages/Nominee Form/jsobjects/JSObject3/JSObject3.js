export default {
  // Most reliable age calculation
  calculateAgeAccurate: (dobString) => {
    if (!dobString) return "";
    
    // Create date objects
    const today = new Date();
    const birthDate = new Date(dobString);
    
    // Calculate difference in years
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    // Adjust if birthday hasn't occurred this year
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  },
  
  updateDOBAndAge: async (index, dob) => {
    let nominees = appsmith.store.nominees || [];
    nominees[index].dob = dob;
    nominees[index].age = this.calculateAgeAccurate(dob);
    await storeValue('nominees', nominees, false);
  }
}
