export default {
  nominees: [
    { id : 1 , name: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: "" },
    { id : 2 , name: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: "" },
    { id : 3 , name: "", relation: "", percentage: 0, dob: "", age: "", sex: "", mobile: "", email: "" }
  ],

	  updateField(index, field, value) {
    this.nominees[index][field] = value;
  },
	
  addNominee() {
    this.nominees.push({
      name: "",
      relation: "",
      percentage: 0,
      dob: "",
      age: "",
      sex: "",
      mobile: "",
      email: ""
    });
  },

  removeNominee(index) {
    if (index > 2) {        // First 3 are protected
      this.nominees.splice(index, 1);
    }
  },

  calculateAge(dob) {
    if(!dob) return "";
    const birth = new Date(dob);
    const now = new Date();
    let age = now.getFullYear() - birth.getFullYear();
    return age;
  },

  totalPercentage() {
    return this.nominees.reduce((s, n) => s + Number(n.percentage || 0), 0);
  }
};
