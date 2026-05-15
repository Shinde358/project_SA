class CheckboxesPage {
  get elements() {
    return {
      header: () => $("h3"),
      checkbox: (num) => $(`#checkboxes input[type="checkbox"]:nth-of-type(${num})`),
    };
  }

  async select(num) {
    const checkbox = await this.elements.checkbox(num);
    if (!(await checkbox.isSelected())) {
      await checkbox.click();
    }
  }
}

export default new CheckboxesPage();
