(() => {
  const companies = [
    {
      id: 1,
      name: 'Acme Metals Pvt. Ltd.',
      cin: 'U27100MH2010PTC123456',
      email: 'accounts@acmemetals.in',
      phone: '+91 22 4567 8900',
      addressLine1: 'Plot 18, MIDC Industrial Area',
      addressLine2: 'Andheri East',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      postalCode: '400093',
    },
    {
      id: 2,
      name: 'Northstar Industries',
      cin: 'U28999KA2014PTC076543',
      email: 'office@northstar.in',
      phone: '+91 80 4123 6789',
      addressLine1: '42 Peenya Industrial Estate',
      addressLine2: '',
      city: 'Bengaluru',
      state: 'Karnataka',
      country: 'India',
      postalCode: '560058',
    },
    {
      id: 3,
      name: 'Vertex Trading Co.',
      cin: '',
      email: 'hello@vertextrading.in',
      phone: '+91 44 2678 9012',
      addressLine1: '7 Harbour View Road',
      addressLine2: 'Royapuram',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      postalCode: '600013',
    },
    {
      id: 4,
      name: 'Eastern Build Supplies',
      cin: 'U51432WB2012PTC183920',
      email: 'contact@easternbuild.in',
      phone: '+91 33 2289 4410',
      addressLine1: '16 Strand Road',
      addressLine2: '',
      city: 'Kolkata',
      state: 'West Bengal',
      country: 'India',
      postalCode: '700001',
    },
    {
      id: 5,
      name: 'Summit Infrastructure Ltd.',
      cin: 'L45201DL2008PLC177821',
      email: 'admin@summitinfrastructure.in',
      phone: '+91 11 4102 5577',
      addressLine1: 'B-204, Okhla Industrial Area',
      addressLine2: 'Phase I',
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      postalCode: '110020',
    },
    {
      id: 6,
      name: 'Bluepeak Materials',
      cin: '',
      email: '',
      phone: '+91 20 6754 3210',
      addressLine1: '88 Baner Road',
      addressLine2: '',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      postalCode: '411045',
    },
  ];

  const pageSize = 5;
  let currentPage = 1;
  let editingCompanyId = null;
  let pendingDeleteId = null;
  let viewedCompanyId = null;
  let nextId = Math.max(0, ...companies.map((company) => company.id)) + 1;
  let toastTimer;
  let returnFocusElement = null;

  const tableBody = document.getElementById('company-table-body');
  const formPanel = document.getElementById('company-form-panel');
  const companyForm = document.getElementById('company-form');
  const searchInput = document.getElementById('company-search');
  const detailsDialog = document.getElementById('company-details-dialog');
  const deleteDialog = document.getElementById('delete-company-dialog');
  const formFields = {
    name: document.getElementById('company-name'),
    cin: document.getElementById('company-cin'),
    email: document.getElementById('company-email'),
    phone: document.getElementById('company-phone'),
    addressLine1: document.getElementById('address-line-1'),
    addressLine2: document.getElementById('address-line-2'),
    city: document.getElementById('company-city'),
    state: document.getElementById('company-state'),
    country: document.getElementById('company-country'),
    postalCode: document.getElementById('company-postal-code'),
  };
  const fieldErrors = {
    name: document.getElementById('company-name-error'),
    email: document.getElementById('company-email-error'),
  };
  const actionIcons = {
    view: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5Z"/><circle cx="10" cy="10" r="2"/></svg>',
    edit: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.8 4.2 3 3M4 16l3.2-.7L16 6.5 13.5 4 4.7 12.8 4 16Z"/></svg>',
    delete: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 5.5h13m-11.5 0 .7 11h8.6l.7-11M8 5.5V3.8h4v1.7m-3 3v5m2-5v5"/></svg>',
  };

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function addressParts(company) {
    return [
      company.addressLine1,
      company.addressLine2,
      company.city,
      company.state,
      company.country,
      company.postalCode,
    ].filter(Boolean);
  }

  function companyAddress(company) {
    return addressParts(company).join(', ');
  }

  function getFilteredCompanies() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    if (!query) return companies;

    return companies.filter((company) =>
      [company.name, company.cin, company.phone]
        .some((value) => value.toLocaleLowerCase().includes(query)),
    );
  }

  function createActionButton(action, company) {
    const labels = {
      view: `View ${company.name}`,
      edit: `Edit ${company.name}`,
      delete: `Delete ${company.name}`,
    };
    const button = makeElement('button', `company-action-button${action === 'delete' ? ' action-delete' : ''}`);
    button.type = 'button';
    button.dataset.action = action;
    button.dataset.companyId = String(company.id);
    button.setAttribute('aria-label', labels[action]);
    button.title = labels[action];
    button.innerHTML = actionIcons[action];
    return button;
  }

  function createCompanyRow(company, serialNumber) {
    const row = document.createElement('tr');
    const serial = makeElement('td', 'company-serial', String(serialNumber));
    const nameCell = document.createElement('td');
    const nameContent = makeElement('div', 'company-name-cell');
    const initials = company.name
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join('')
      .toUpperCase();
    nameContent.append(makeElement('span', 'company-avatar', initials));
    const nameText = makeElement('span', 'company-name-text');
    nameText.append(makeElement('strong', '', company.name));
    nameText.append(makeElement('small', '', 'Registered company'));
    nameContent.append(nameText);
    nameCell.append(nameContent);

    const cinCell = makeElement('td', company.cin ? '' : 'company-secondary-value', company.cin || 'Not provided');
    const emailCell = makeElement('td', company.email ? '' : 'company-secondary-value', company.email || 'Not provided');
    const phoneCell = makeElement('td', company.phone ? '' : 'company-secondary-value', company.phone || 'Not provided');
    const addressCell = makeElement('td');
    addressCell.append(makeElement('span', 'company-address-cell', companyAddress(company) || 'Not provided'));
    const actionsCell = document.createElement('td');
    const actions = makeElement('div', 'company-row-actions');
    actions.append(createActionButton('view', company));
    actions.append(createActionButton('edit', company));
    actions.append(createActionButton('delete', company));
    actionsCell.append(actions);
    row.append(serial, nameCell, cinCell, emailCell, phoneCell, addressCell, actionsCell);
    return row;
  }

  function renderCompanies() {
    const filteredCompanies = getFilteredCompanies();
    const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / pageSize));
    currentPage = Math.min(currentPage, totalPages);
    const start = (currentPage - 1) * pageSize;
    const pageCompanies = filteredCompanies.slice(start, start + pageSize);

    tableBody.replaceChildren(...pageCompanies.map((company, index) =>
      createCompanyRow(company, start + index + 1)));

    const hasCompanies = companies.length > 0;
    const hasResults = filteredCompanies.length > 0;
    const emptyState = document.getElementById('company-empty-state');
    emptyState.hidden = hasResults;
    document.getElementById('company-pagination').hidden = !hasResults;
    document.querySelector('.company-table-scroll').hidden = !hasResults;
    document.getElementById('company-toolbar').hidden = !hasCompanies;
    document.getElementById('empty-state-title').textContent = hasCompanies
      ? 'No matching companies'
      : 'No companies yet';
    document.getElementById('empty-state-message').textContent = hasCompanies
      ? 'Try another company name, CIN, or contact number.'
      : 'Add your first company to keep business details in one place.';
    document.getElementById('company-record-count').textContent =
      `${filteredCompanies.length} ${filteredCompanies.length === 1 ? 'company' : 'companies'}`;
    document.getElementById('pagination-summary').textContent = hasResults
      ? `Showing ${start + 1}–${start + pageCompanies.length} of ${filteredCompanies.length} companies`
      : 'Showing 0 companies';
    document.getElementById('pagination-current').textContent = String(currentPage);
    document.getElementById('previous-page-button').disabled = currentPage <= 1;
    document.getElementById('next-page-button').disabled = currentPage >= totalPages;
    document.getElementById('total-companies').textContent = String(companies.length);
    document.getElementById('companies-with-contact').textContent = String(
      companies.filter((company) => company.email || company.phone).length,
    );
    document.getElementById('companies-with-cin').textContent = String(
      companies.filter((company) => company.cin).length,
    );
  }

  function clearValidation() {
    Object.entries(formFields).forEach(([name, field]) => {
      field.removeAttribute('aria-invalid');
      if (fieldErrors[name]) fieldErrors[name].hidden = true;
    });
  }

  function validateForm() {
    clearValidation();
    let firstInvalidField = null;

    if (!formFields.name.value.trim()) {
      formFields.name.setAttribute('aria-invalid', 'true');
      fieldErrors.name.hidden = false;
      firstInvalidField = formFields.name;
    }

    if (formFields.email.value.trim() && !formFields.email.validity.valid) {
      formFields.email.setAttribute('aria-invalid', 'true');
      fieldErrors.email.hidden = false;
      firstInvalidField = firstInvalidField || formFields.email;
    }

    if (firstInvalidField) {
      firstInvalidField.focus();
      return false;
    }
    return true;
  }

  function showForm(company) {
    editingCompanyId = company ? company.id : null;
    companyForm.reset();
    clearValidation();

    if (company) {
      Object.entries(formFields).forEach(([key, field]) => {
        field.value = company[key] || '';
      });
    }

    const editing = Boolean(company);
    document.getElementById('company-form-eyebrow').textContent = editing ? 'EDIT RECORD' : 'NEW RECORD';
    document.getElementById('company-form-title').textContent = editing ? 'Edit company' : 'Add a company';
    document.getElementById('save-company-button').textContent = editing ? 'Update company' : 'Save company';
    formPanel.hidden = false;
    formPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    formFields.name.focus({ preventScroll: true });
  }

  function hideForm() {
    formPanel.hidden = true;
    editingCompanyId = null;
    companyForm.reset();
    clearValidation();
  }

  function showToast(message) {
    const toast = document.getElementById('company-toast');
    document.getElementById('company-toast-message').textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 3500);
  }

  function openDetails(company) {
    viewedCompanyId = company.id;
    document.getElementById('company-details-title').textContent = company.name;
    const content = document.getElementById('company-detail-content');
    content.replaceChildren();

    const details = [
      ['Company name', company.name, false],
      ['CIN', company.cin || 'Not provided', false],
      ['Email address', company.email || 'Not provided', false],
      ['Contact number', company.phone || 'Not provided', false],
      ['Registered address', companyAddress(company) || 'Not provided', true],
    ];
    details.forEach(([label, value, wide]) => {
      const item = makeElement('dl', `detail-item${wide ? ' detail-item-wide' : ''}`);
      item.append(makeElement('dt', '', label));
      item.append(makeElement('dd', '', value));
      content.append(item);
    });

    detailsDialog.showModal();
  }

  function closeDialog(dialog) {
    if (dialog.open) dialog.close();
    if (returnFocusElement && returnFocusElement.isConnected) returnFocusElement.focus();
    returnFocusElement = null;
  }

  renderCompanies();

  document.getElementById('add-company-button').addEventListener('click', (event) => {
    returnFocusElement = event.currentTarget;
    showForm();
  });
  document.getElementById('empty-state-add-button').addEventListener('click', (event) => {
    returnFocusElement = event.currentTarget;
    showForm();
  });
  document.getElementById('close-company-form-button').addEventListener('click', hideForm);
  document.getElementById('cancel-company-form-button').addEventListener('click', hideForm);

  searchInput.addEventListener('input', () => {
    currentPage = 1;
    renderCompanies();
  });
  document.getElementById('clear-search-button').addEventListener('click', () => {
    searchInput.value = '';
    currentPage = 1;
    renderCompanies();
    searchInput.focus();
  });

  document.getElementById('previous-page-button').addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderCompanies();
    }
  });
  document.getElementById('next-page-button').addEventListener('click', () => {
    if (currentPage < Math.ceil(getFilteredCompanies().length / pageSize)) {
      currentPage += 1;
      renderCompanies();
    }
  });

  tableBody.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const company = companies.find((record) => record.id === Number(button.dataset.companyId));
    if (!company) return;

    if (button.dataset.action === 'view') {
      returnFocusElement = button;
      openDetails(company);
    } else if (button.dataset.action === 'edit') {
      returnFocusElement = button;
      showForm(company);
    } else if (button.dataset.action === 'delete') {
      pendingDeleteId = company.id;
      returnFocusElement = button;
      deleteDialog.showModal();
    }
  });

  document.getElementById('edit-from-details-button').addEventListener('click', () => {
    const company = companies.find((record) => record.id === viewedCompanyId);
    closeDialog(detailsDialog);
    if (company) showForm(company);
  });

  document.getElementById('confirm-delete-button').addEventListener('click', () => {
    if (pendingDeleteId === null) return;
    const index = companies.findIndex((company) => company.id === pendingDeleteId);
    if (index < 0) return;
    const [deletedCompany] = companies.splice(index, 1);
    pendingDeleteId = null;
    closeDialog(deleteDialog);
    renderCompanies();
    showToast(`${deletedCompany.name} was deleted.`);
  });

  document.querySelectorAll('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = button.closest('dialog');
      if (dialog === deleteDialog) pendingDeleteId = null;
      closeDialog(dialog);
    });
  });

  [detailsDialog, deleteDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        if (dialog === deleteDialog) pendingDeleteId = null;
        closeDialog(dialog);
      }
    });
    dialog.addEventListener('close', () => {
      if (dialog === deleteDialog) pendingDeleteId = null;
    });
  });

  Object.entries(formFields).forEach(([name, field]) => {
    field.addEventListener('input', () => {
      if (fieldErrors[name]) {
        field.removeAttribute('aria-invalid');
        fieldErrors[name].hidden = true;
      }
    });
  });

  companyForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const values = Object.fromEntries(
      Object.entries(formFields).map(([key, field]) => [key, field.value.trim()]),
    );

    if (editingCompanyId !== null) {
      const company = companies.find((record) => record.id === editingCompanyId);
      if (!company) return;
      Object.assign(company, values);
      showToast(`${company.name} was updated.`);
    } else {
      companies.unshift({ id: nextId++, ...values });
      showToast(`${values.name} was added.`);
    }

    hideForm();
    currentPage = 1;
    searchInput.value = '';
    renderCompanies();
  });
})();
