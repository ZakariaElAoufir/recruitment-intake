/**
 * 1. Creates the missing tabs with their headers. Run once from the editor.
 * Never changes an existing tab, except to add Statut and Traité le after the form columns.
 * The Candidatures tab comes from the form: see createForm.
 */
function setupSheets(){
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const tabs = {
    [SHEET_POSITIONS]: Object.values(POSITION_HEADERS),
    [SHEET_LOG]: ["Date", "ID", "Erreur"],
    [SHEET_RUNS]: ["Date", "Durée (s)", "Traitées", "Qualifié", "À examiner", "Poste fermé", "Doublon", "Erreurs"]
  };
  Object.entries(tabs).forEach(([name, headers]) => {
    if(!spreadsheet.getSheetByName(name)){
      spreadsheet.insertSheet(name).appendRow(headers);
    }
  });

  const applications = spreadsheet.getSheetByName(SHEET_APPLICATIONS);
  if(!applications){
    console.log(`Fill in the ${SHEET_POSITIONS} tab, then run createForm`);
    return;
  }
  const headers = applications.getDataRange().getValues()[0];
  const added = [APPLICATION_HEADERS.status, APPLICATION_HEADERS.processedAt];
  const present = added.filter(header => headers.includes(header));
  if(present.length === 0){
    applications.getRange(1, headers.length + 1, 1, 2).setValues([added]);
  }else if(present.length === 1 || headers.indexOf(added[1]) !== headers.indexOf(added[0]) + 1){
    throw new Error(`Les colonnes ${added.join(" et ")} doivent exister et être côte à côte`);
  }
  // Stops here with the missing column's name if a form question has another title.
  getColumns(applications.getDataRange().getValues()[0], APPLICATION_HEADERS);
}

/**
 * 2. Creates the form with the titles and choices the script and Make expect,
 * and links it to this spreadsheet. Run once, after filling in the Postes tab.
 */
function createForm(){
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if(spreadsheet.getSheetByName(SHEET_APPLICATIONS)){
    throw new Error(`L'onglet ${SHEET_APPLICATIONS} existe déjà`);
  }
  if(spreadsheet.getSheets().some(sheet => sheet.getFormUrl())){
    throw new Error(`Un formulaire est déjà relié : renommez son onglet en ${SHEET_APPLICATIONS}, puis exécutez setupSheets`);
  }
  const openPositions = readPositions().filter(({name, status}) => name && status.toLowerCase().trim() !== "fermé");
  if(openPositions.length === 0){
    throw new Error(`Ajoutez au moins un poste ouvert dans l'onglet ${SHEET_POSITIONS}`);
  }

  const form = FormApp.create("Candidature / Application");
  form.addTextItem().setTitle(APPLICATION_HEADERS.name).setRequired(true);
  form.addTextItem().setTitle(APPLICATION_HEADERS.email).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  form.addListItem().setTitle(APPLICATION_HEADERS.position).setRequired(true)
    .setChoiceValues(openPositions.map(({name}) => name));
  form.addMultipleChoiceItem().setTitle(APPLICATION_HEADERS.language).setRequired(true)
    .setChoiceValues(["FR", "EN"]);
  form.addTextItem().setTitle(APPLICATION_HEADERS.experience).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireNumberGreaterThanOrEqualTo(0).build());
  form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());
  console.log(`Form: ${form.getPublishedUrl()}`);
  console.log(`Edit: ${form.getEditUrl()}`);

  SpreadsheetApp.flush();
  const responses = spreadsheet.getSheets().find(sheet => sheet.getFormUrl());
  if(!responses){
    throw new Error(`Formulaire créé, mais son onglet n'est pas encore visible : renommez-le en ${SHEET_APPLICATIONS}, puis exécutez setupSheets`);
  }
  responses.setName(SHEET_APPLICATIONS);
  setupSheets();
}
