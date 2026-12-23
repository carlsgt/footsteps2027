// St. Paul at each stop. Every line is [text, source].
// source: a New Testament reference, or 'Historians' (reconstruction) or 'Tradition' (local belief).
// New Testament references are the ones to trust as "the text says so"; keep the other two honest.
window.PAUL = {
  thessaloniki: { name: 'Thessaloniki', ancient: 'Thessalonica', journey: 'Second missionary journey, about AD 49 to 50',
    did: [
      ['Preached in the synagogue on three Sabbaths, showing from the Scriptures that Jesus is the Christ.', 'Acts 17:1-3'],
      ['Some of the Jews believed, along with many devout Greeks and a number of leading women.', 'Acts 17:4'],
      ['A mob attacked Jason’s house looking for Paul and Silas. Jason had to post security.', 'Acts 17:5-9'],
      ['Worked night and day so he would not be a burden to anyone.', '1 Thessalonians 2:9']],
    came: [
      ['Came from Philippi by way of Amphipolis and Apollonia.', 'Acts 17:1'],
      ['Those towns were on the Via Egnatia, the main Roman road, so he very likely followed it: about 100 miles, or some five days on foot.', 'Historians']],
    know: [
      ['He probably stayed longer than three weeks, since the Philippians sent him help here more than once (Philippians 4:16).', 'Historians'],
      ['He probably came through again on his third journey. Acts says only that he traveled through Macedonia (Acts 20:1-3).', 'Historians']] },
  berea: { name: 'Berea', ancient: 'Beroea, modern Veria', journey: 'Second missionary journey, about AD 50',
    did: [
      ['Taught in the synagogue, where people received the word eagerly and examined the Scriptures daily to test it.', 'Acts 17:10-11'],
      ['Many believed, including prominent Greek women and men.', 'Acts 17:12'],
      ['Opponents came from Thessalonica and stirred up the crowds. Paul left at once, while Silas and Timothy stayed.', 'Acts 17:13-14'],
      ['Sopater of Berea later traveled with him.', 'Acts 20:4']],
    came: [
      ['The believers sent him and Silas away from Thessalonica by night.', 'Acts 17:10'],
      ['Berea lay south of the Via Egnatia, so here he left the main road. The trip was roughly 45 miles.', 'Historians']] },
  kavala: { name: 'Kavala', ancient: 'Neapolis', journey: 'Second missionary journey, about AD 49',
    did: [
      ['Landed here after a vision of a man pleading, “Come over into Macedonia and help us.” It is his first recorded landing in mainland Europe.', 'Acts 16:9-11'],
      ['Went on to Philippi. Acts mentions no preaching here.', 'Acts 16:12']],
    came: [['Sailed from Troas, in today’s Turkey, past the island of Samothrace, and arrived the next day.', 'Acts 16:11']],
    know: [
      ['Kavala is identified as ancient Neapolis, the port that served Philippi.', 'Historians'],
      ['He probably used this port again on his third journey, when he “sailed away from Philippi” (Acts 20:6).', 'Historians']] },
  philippi: { name: 'Philippi', ancient: '', journey: 'Second missionary journey, about AD 49, and again on the third',
    did: [
      ['Met women praying at the riverside on the Sabbath. Lydia, a seller of purple cloth, was baptized with her household.', 'Acts 16:13-15'],
      ['Freed a slave girl from a spirit. Her owners had Paul and Silas beaten and jailed.', 'Acts 16:16-24'],
      ['An earthquake opened the prison at midnight. The jailer and his household were baptized.', 'Acts 16:25-34'],
      ['Appealed to his rights as a Roman citizen, visited Lydia’s house, and moved on.', 'Acts 16:35-40'],
      ['Sailed from here after Passover on his third journey.', 'Acts 20:6'],
      ['Later wrote a letter to the church here.', 'Philippians 1:1']],
    came: [
      ['Came up from Neapolis, today’s Kavala.', 'Acts 16:11-12'],
      ['He would have walked the Via Egnatia, about 10 miles inland.', 'Historians']],
    know: [
      ['The “prison of Paul” shown at the ruins was a Roman water cistern later made into a shrine. Its link to Paul is doubtful.', 'Tradition'],
      ['Acts says only “by a riverside” outside the city. The baptism site visited today is the traditional place, not a proven one.', 'Tradition']] },
  athens: { name: 'Athens', ancient: '', journey: 'Second missionary journey, about AD 50',
    did: [
      ['Was troubled by the city’s idols. He debated in the synagogue, and daily in the marketplace with Epicurean and Stoic philosophers.', 'Acts 17:16-18'],
      ['Spoke at the Areopagus about the altar “To an Unknown God.”', 'Acts 17:19-31'],
      ['Some mocked the resurrection. Others believed, among them Dionysius and Damaris.', 'Acts 17:32-34'],
      ['Sent Timothy back to encourage the Thessalonians and waited here alone.', '1 Thessalonians 3:1-2']],
    came: [
      ['Believers from Berea took him to the sea and then brought him as far as Athens.', 'Acts 17:14-15'],
      ['Acts does not say whether he sailed or walked. Many commentators think he took a ship; others argue for the road.', 'Historians']],
    know: [['“Areopagus” can mean Mars Hill or the council named for it. Some scholars think he spoke to the council near the marketplace, not on the hill.', 'Historians']] },
  corinth: { name: 'Corinth', ancient: '', journey: 'Second missionary journey, about AD 50 to 52, and probably again on the third',
    did: [
      ['Lived and worked with Aquila and Priscilla, who were tentmakers like him.', 'Acts 18:1-3'],
      ['Preached in the synagogue, then in the house next door. Crispus, the synagogue ruler, believed.', 'Acts 18:4-8'],
      ['Heard the Lord say in a vision, “Don’t be afraid,” and stayed a year and a half.', 'Acts 18:9-11'],
      ['Was brought before the governor Gallio at the judgment seat, the Bema. Gallio threw the case out.', 'Acts 18:12-17'],
      ['Wrote to the church here.', '1 Corinthians 1:1-2']],
    came: [
      ['Came from Athens.', 'Acts 18:1'],
      ['Acts does not say how. It was about 50 miles by the coast road, or a short sail.', 'Historians']],
    know: [
      ['An inscription found at Delphi names Gallio as governor and dates to about AD 52. It is one of the firmest dates in Paul’s life.', 'Historians'],
      ['The Erastus Stone names an official who paid for the pavement. Paul mentions Erastus, the city treasurer (Romans 16:23). Whether they are the same man is debated.', 'Historians'],
      ['On his third journey he spent three months in Greece (Acts 20:2-3). It was probably here, and probably when he wrote Romans.', 'Historians']] },
  ephesus: { name: 'Ephesus', ancient: '', journey: 'Second missionary journey, briefly, then most of the third, about AD 52 to 55',
    did: [
      ['Stopped briefly on his way home and left Priscilla and Aquila here.', 'Acts 18:19-21'],
      ['Came back and taught: three months in the synagogue, then two years in the school of Tyrannus.', 'Acts 19:8-10'],
      ['New believers burned their books of magic in public.', 'Acts 19:18-19'],
      ['Silversmiths who sold shrines of Artemis started a riot that filled the theater. Friends kept Paul from going in.', 'Acts 19:23-31'],
      ['Wrote to Corinth that he was staying in Ephesus until Pentecost.', '1 Corinthians 16:8-9'],
      ['Later said a tearful farewell to the Ephesian elders, at Miletus.', 'Acts 20:17-38']],
    came: [
      ['First visit: by ship from Cenchreae, the port of Corinth.', 'Acts 18:18-19'],
      ['Second visit: overland through “the upper country.”', 'Acts 19:1'],
      ['Which inland road that was is debated. One recent study favors the Meander River valley.', 'Historians']],
    know: [['Some scholars think he was also jailed here, partly because he wrote of a crushing affliction in Asia (2 Corinthians 1:8). Acts does not mention it.', 'Historians']] },
  rhodes: { name: 'Rhodes', ancient: '', journey: 'End of the third missionary journey, about AD 57',
    did: [['His ship stopped here on the way to Jerusalem. That one verse is all the New Testament says. It records no preaching.', 'Acts 21:1']],
    came: [['Sailed from Miletus by way of the island of Cos, then went on to Patara.', 'Acts 20:38-21:1']],
    know: [
      ['At Lindos, tradition says his ship sheltered from a storm in St. Paul’s Bay. Acts mentions neither Lindos nor a storm.', 'Tradition'],
      ['At least one historian argues that the ship more likely stopped at Rhodes town, closer to the direct route.', 'Historians']] },
  crete: { name: 'Crete', ancient: '', journey: 'Not one of the three missionary journeys: his voyage to Rome as a prisoner, about AD 59 to 60',
    did: [
      ['His ship struggled along the coast to a place called Fair Havens.', 'Acts 27:7-8'],
      ['Paul warned against sailing on. The centurion listened to the ship’s master and owner instead.', 'Acts 27:9-12'],
      ['A violent wind drove the ship away from Crete.', 'Acts 27:13-15'],
      ['The letter to Titus says Paul left Titus in Crete to appoint elders in every city.', 'Titus 1:5']],
    came: [['Under guard, on a ship of Alexandria sailing for Italy, boarded at Myra.', 'Acts 27:5-7']],
    know: [['Acts describes no mission here that fits the letter to Titus. Some place it on a later journey, after Paul was freed in Rome. Others doubt that Paul wrote the letter himself.', 'Historians']] }
};
// Stops where the New Testament has no visit by Paul: a plain line, no button
window.PAUL_NONE = {
  6: 'The New Testament does not mention Paul visiting Mykonos.',
  7: 'The New Testament does not mention Paul visiting Patmos. It is John who writes from here (Revelation 1:9).',
  9: 'The New Testament does not mention Paul visiting Santorini.'
};
