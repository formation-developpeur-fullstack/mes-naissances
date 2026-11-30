let declarationId = "declarations";

function objectToLine({
  firstParent: { firstName, lastName, email, phone },
  secondParent,
  child,
  company,
  status,
  registered,
}) {
  return `
        <div class="row center">
            <div class="col-md-1 border border-primary">${registered}</div>
            <div class="col-md-2 border border-primary">
            <p>${firstName} ${lastName}</p>
            <p>${email}</p>
            <p>${phone}</p>
            </div>
            <div class="col-md-2 border border-primary">
            <p>${secondParent.firstName} ${secondParent.lastName}</p>
            <p>${secondParent.email}</p>
            <p>${secondParent.phone}</p>
            </div>
            <div class="col-md-2 border border-primary">
                <p>${child.firstName} ${child.lastName}</p>
            </div>
             <div class="col-md-2 border border-primary">
            <p>${company.address}</p>
            </div>
            <div class="col-md-1 border border-primary">
            <p> ${child.birthDate}</p>
            </div>
            <div class="col-md-1 border border-primary">
            <p>${status}</p>
            </div>
            <div class="col-md-1 border border-primary">Actions</div>
            </div>
      `;
}

const read = async () => {
  try {
    const URL = "http://localhost:8080/declaration";
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

async function filterDeclarations() {
  const queryInput = document.getElementById("query");
  const query = queryInput.value;
  const DECLARATIONS = await read();
  const DECLARATIONS_AS_HTML = DECLARATIONS.filter((item) => {
    const {
      firstParent: { firstName: fpFirstName, lastName: fpLastName },
      secondParent: { firstName: spFirstName, lastName: spLastName },
    } = item;
    return (
      fpFirstName.toLowerCase().includes(query.toLowerCase()) ||
      fpLastName.toLowerCase().includes(query.toLowerCase()) ||
      spFirstName.toLowerCase().includes(query.toLowerCase()) ||
      spLastName.toLowerCase().includes(query.toLowerCase())
    );
  }).map((item) => {
    const { firstParent, secondParent, child, company, status, registered } =
      item;

    return objectToLine({
      firstParent,
      secondParent,
      child,
      company,
      status,
      registered,
    });
  });
  document.getElementById(declarationId).innerHTML =
    DECLARATIONS_AS_HTML.join("");
}

async function displayDeclarations() {
  const DECLARATIONS = await read();
  const nbItems = DECLARATIONS.length;
  let balise = document.getElementById(declarationId);
  document.getElementById("size").innerHTML = `(${nbItems})`;
  balise.innerHTML = "";

  const DECLARATIONS_AS_HTML = DECLARATIONS.map((item, position) => {
    const { firstParent, secondParent, child, company, status, registered } =
      item;

    return objectToLine({
      firstParent,
      secondParent,
      child,
      company,
      status,
      registered,
    });
  });
  balise.innerHTML = DECLARATIONS_AS_HTML.join("");
}

/**
 * 
 *  <div class="row center">
        <div class="col-md-1 border border-primary">09 Nov</div>
        <div class="col-md-2 border border-primary">
          <p>Jean Martin</p>
          <p>jean@martin.com</p>
          <p>0978563432</p>
        </div>
        <div class="col-md-2 border border-primary">
          <p>Anne MARIE</p>
          <p>ANNE@marie.com</p>
          <p>0978563462</p>
        </div>
        <div class="col-md-2 border border-primary">
          <p>Antione DE MARTIN</p>
        </div>
        <div class="col-md-2 border border-primary">
          <p>Rennes</p>
        </div>
        <div class="col-md-1 border border-primary">
          <p> 06 Nov</p>
        </div>
        <div class="col-md-1 border border-primary">
          <p>VALIDEEE</p>
        </div>
        <div class="col-md-1 border border-primary">Actions</div>
      </div>
 */
