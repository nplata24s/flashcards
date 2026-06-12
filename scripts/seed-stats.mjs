export function createStatsSection(card, subsection, section) {
  return section('A-Level Edexcel Mathematics — Statistics (Large Data Set)', [
    subsection('Overview & Locations', [
      card(
        'What is the Edexcel A Level Statistics Large Data Set (LDS)?',
        'Met Office weather data samples from eight locations across two time periods (May–October 1987 and May–October 2015). You need familiarity with the context, not memorisation of every value.'
      ),
      card(
        'Which months are included in the LDS?',
        'May to October only, for both 1987 and 2015. November–April are not in the data set.'
      ),
      card(
        'Name the five UK weather stations in the LDS.',
        'Camborne, Heathrow, Hurn, Leeming, and Leuchars.'
      ),
      card(
        'Name the three international locations in the LDS.',
        'Beijing (China), Jacksonville (Florida, USA), and Perth (Australia).'
      ),
      card(
        'Where is Leuchars and why does geography matter?',
        'A town in Scotland — the northernmost UK station. Geography helps explain temperature and weather patterns when comparing locations north to south or coastal vs inland.'
      ),
      card(
        'Where is Camborne?',
        'A town in Cornwall, South West England — one of the southern UK coastal stations.'
      ),
      card(
        'Why is Perth special among the eight locations?',
        'It is in the Southern Hemisphere (Western Australia), so seasons are reversed: June–August is winter in Perth while it is summer in the UK.'
      ),
      card(
        'Which variables do international locations have?',
        'Only four: daily mean temperature, daily total rainfall, daily mean pressure, and daily mean windspeed (not sunshine, humidity, gust, cloud cover, or visibility).'
      ),
      card(
        'What notable UK weather event occurred in October 1987?',
        'The Great Storm (15–16 October 1987), which brought exceptionally high winds and heavy rain — relevant when interpreting 1987 wind and rainfall data.'
      ),
      card(
        'What data is missing for UK locations in early May 1987?',
        'Daily total sunshine, mean windspeed, and maximum gust are unknown for the first half of May 1987 for UK cities.'
      ),
    ]),

    subsection('Data Cleaning & Missing Values', [
      card(
        'How should missing data (n/a) be handled in the LDS?',
        'Remove n/a entries before calculations — they are not numerical values and should not be treated as zero unless the context requires it.'
      ),
      card(
        'What does "tr" mean in the rainfall column?',
        'Trace of rain — rainfall less than 0.05 mm. Usually treated as 0 for calculations unless the question says otherwise.'
      ),
      card(
        'How should a dash (—) be treated in the LDS?',
        'As unavailable/missing data — exclude from calculations, similar to n/a.'
      ),
      card(
        'Why is data cleaning important before analysis?',
        'Calculating means, medians, or SD with n/a or tr left unprocessed gives invalid results. Always state how you handle traces and missing values.'
      ),
    ]),

    subsection('Temperature, Rainfall & Sunshine', [
      card(
        'How is daily mean temperature recorded in the LDS?',
        'Degrees Celsius (°C) to 1 decimal place. Average of hourly readings between 0900–0900 GMT. Negative values indicate below 0°C.'
      ),
      card(
        'How is daily total rainfall recorded?',
        'Millimetres (mm) to 1 decimal place, for the 24 hours starting at 0900 GMT.'
      ),
      card(
        'How is daily total sunshine recorded?',
        'Hours (hr) to 1 decimal place — e.g. 4.5 means four and a half hours of sunshine that day.'
      ),
      card(
        'Is daily mean temperature discrete or continuous?',
        'Continuous — it can take any value within a range (measured to 1 dp).'
      ),
      card(
        'Is daily total sunshine discrete or continuous?',
        'Continuous (measured to 1 dp in hours).'
      ),
    ]),

    subsection('Humidity, Wind & Pressure', [
      card(
        'How is daily maximum relative humidity recorded?',
        'Percentage to the nearest integer. Values above 95% are associated with mist and fog.'
      ),
      card(
        'How is daily mean windspeed recorded?',
        'Knots (kn) to the nearest integer, averaged over 24 hours from 0000 GMT. Also described using Beaufort scale terms (calm, light breeze, etc.).'
      ),
      card(
        'How is daily maximum gust recorded?',
        'Same units as windspeed (knots) — the maximum instantaneous wind speed over the 24-hour period.'
      ),
      card(
        'How is wind direction recorded?',
        'Degrees rounded to the nearest 10°, also given as a cardinal direction (N, NE, E, etc.).'
      ),
      card(
        'Convert 1 knot to mph.',
        '1 knot ≈ 1.15 mph (often quoted as 1.151 mph in exam contexts).'
      ),
      card(
        'How is daily mean pressure recorded?',
        'Hectopascals (hPa). 1 hPa = 100 Pa = 1 millibar.'
      ),
      card(
        'Is Beaufort wind description discrete or continuous?',
        'Discrete — it uses categories (calm, light, moderate, etc.), not a continuous scale.'
      ),
    ]),

    subsection('Cloud Cover & Visibility', [
      card(
        'How is cloud cover measured in the LDS?',
        'Oktas — eighths of the sky covered by cloud (0 = clear sky, 8 = completely overcast).'
      ),
      card(
        'Is cloud cover discrete or continuous?',
        'Discrete — values are whole oktas from 0 to 8.'
      ),
      card(
        'How is daily mean visibility recorded?',
        'Decametres (Dm), where 1 Dm = 10 metres — horizontal visibility.'
      ),
    ]),

    subsection('Analysis & Exam Skills', [
      card(
        'What type of sampling is the LDS?',
        'The LDS itself is given data — exam questions may ask about taking random samples, stratified samples, or selecting days from within the LDS.'
      ),
      card(
        'Why compare 1987 and 2015 data?',
        'To investigate changes over time (e.g. temperature increases, rainfall patterns) and link to climate context — always reference the location and season.'
      ),
      card(
        'What should you comment on when comparing UK locations?',
        'North–south position, coastal vs inland, and how these affect temperature, rainfall, and wind. Leuchars is furthest north; Heathrow is often warmest.'
      ),
      card(
        'What should you comment on when comparing Perth to UK locations?',
        'Southern Hemisphere — opposite seasons. Compare May–October carefully: Perth’s winter falls within this period (June–August).'
      ),
      card(
        'Can you take the LDS into the exam?',
        'No — you will not need a copy in the exam and are not expected to memorise individual data values, but you must understand variables, locations, and cleaning rules.'
      ),
      card(
        'What correlation might you expect between temperature and sunshine?',
        'Generally positive — sunnier days tend to be warmer, though cloud cover and other factors also matter. Always use LDS context in answers.'
      ),
      card(
        'Why might coastal locations like Camborne have different wind patterns?',
        'Coastal exposure often means higher wind speeds and more variable conditions compared with more sheltered inland sites like Leeming.'
      ),
      card(
        'What limitation applies to generalising from the LDS?',
        'Eight stations cannot represent the whole UK or world — conclusions apply to these locations and time periods only unless carefully justified.'
      ),
    ]),
  ]);
}
