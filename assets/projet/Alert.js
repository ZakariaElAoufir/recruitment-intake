/**
 * One email per run with the new Journal lines, to the ALERT_EMAIL script property.
 * Without that property nothing is sent (for example when Zapier watches the Journal).
 */
function sendAlert(messages){
  const recipient = PropertiesService.getScriptProperties().getProperty("ALERT_EMAIL");
  if(!recipient || messages.length === 0){
    return;
  }
  try{
    MailApp.sendEmail(recipient, `[Candidatures] ${messages.length} à vérifier`, messages.join("\n"));
  }catch(error){
    // The Journal already holds these lines: a refused email must not fail the run.
    console.error(`Alert not sent: ${error.message}`);
  }
}
