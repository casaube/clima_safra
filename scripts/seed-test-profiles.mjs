/**
 * Clima Safra — Seed de Teste via API REST (2 perfis: PRODUTOR e TECNICO)
 *
 * Uso:
 *   node scripts/seed-test-profiles.mjs
 *   node scripts/seed-test-profiles.mjs https://clima-safra.vercel.app
 *   node scripts/seed-test-profiles.mjs http://localhost:3333
 */

const BASE_URL = (process.argv[2] || process.env.CLIMA_SAFRA_URL || 'https://clima-safra.vercel.app').replace(/\/+$/, '');
const API = `${BASE_URL}/v1`;

const PROFILES = [
  {
    user: {
      nome: 'João Marcos Oliveira',
      email: 'produtor@climasafra.test',
      senha: 'Safra@2026',
      telefone: '(66) 99911-2026',
      tipo: 'PRODUTOR',
    },
    properties: [
      {
        nome: 'Fazenda Horizonte Verde',
        cidade: 'Sorriso',
        estado: 'MT',
        latitude: -12.5428,
        longitude: -55.7214,
        areaHectares: 480,
        fields: [
          {
            ref: 'T01',
            nome: 'Talhão 01 - Sede Norte',
            areaHectares: 120,
            texturaSolo: 'ARGILOSO',
            cadPadrao: 90,
            geometriaJson: JSON.stringify({
              type: 'Polygon',
              coordinates: [[
                [-55.7260, -12.5390],
                [-55.7160, -12.5390],
                [-55.7160, -12.5465],
                [-55.7260, -12.5465],
                [-55.7260, -12.5390],
              ]],
            }),
          },
          {
            ref: 'T02',
            nome: 'Talhão 02 - Pivô Sul',
            areaHectares: 85,
            texturaSolo: 'ARENOSO',
            cadPadrao: 35,
            geometriaJson: JSON.stringify({
              type: 'Polygon',
              coordinates: [[
                [-55.7260, -12.5480],
                [-55.7175, -12.5480],
                [-55.7175, -12.5540],
                [-55.7260, -12.5540],
                [-55.7260, -12.5480],
              ]],
            }),
          },
        ],
        crops: [
          {
            tipo: 'SOJA',
            estadioAtual: 'R1',
            dataPlantio: '2026-10-08',
            produtividadeEsperada: 68,
            fieldRef: 'T01',
          },
          {
            tipo: 'MILHO',
            estadioAtual: 'V4',
            dataPlantio: '2026-11-01',
            produtividadeEsperada: 145,
            fieldRef: 'T02',
          },
        ],
        station: {
          identificador: 'climasafra-01',
          nome: 'Estação Digital Twin (Wokwi)',
          modelo: 'ESP32-DevKit-v4-DigitalTwin',
        },
      },
    ],
  },
  {
    user: {
      nome: 'Dra. Camila Ferreira Mendes',
      email: 'tecnico@climasafra.test',
      senha: 'Safra@2026',
      telefone: '(64) 99822-2026',
      tipo: 'TECNICO',
    },
    properties: [
      {
        nome: 'Fazenda Cerrado Alto',
        cidade: 'Rio Verde',
        estado: 'GO',
        latitude: -17.7923,
        longitude: -50.9192,
        areaHectares: 950,
        fields: [
          {
            ref: 'A1',
            nome: 'Talhão A1 - Chapada',
            areaHectares: 180,
            texturaSolo: 'MEDIO',
            cadPadrao: 60,
            geometriaJson: JSON.stringify({
              type: 'Polygon',
              coordinates: [[
                [-50.9250, -17.7880],
                [-50.9130, -17.7880],
                [-50.9130, -17.7970],
                [-50.9250, -17.7970],
                [-50.9250, -17.7880],
              ]],
            }),
          },
          {
            ref: 'A2',
            nome: 'Talhão A2 - Baixada',
            areaHectares: 140,
            texturaSolo: 'ARGILOSO',
            cadPadrao: 90,
            geometriaJson: JSON.stringify({
              type: 'Polygon',
              coordinates: [[
                [-50.9250, -17.7985],
                [-50.9145, -17.7985],
                [-50.9145, -17.8065],
                [-50.9250, -17.8065],
                [-50.9250, -17.7985],
              ]],
            }),
          },
        ],
        crops: [
          {
            tipo: 'SOJA',
            estadioAtual: 'R5',
            dataPlantio: '2026-09-10',
            produtividadeEsperada: 72,
            fieldRef: 'A1',
          },
          {
            tipo: 'MILHO',
            estadioAtual: 'VT',
            dataPlantio: '2026-10-05',
            produtividadeEsperada: 165,
            fieldRef: 'A2',
          },
        ],
        station: {
          identificador: 'climasafra-02',
          nome: 'Estação Cerrado Alto (Digital Twin)',
          modelo: 'ESP32-DevKit-v4-DigitalTwin',
        },
      },
      {
        nome: 'Estância Chapadão Oeste',
        cidade: 'Luís Eduardo Magalhães',
        estado: 'BA',
        latitude: -12.0956,
        longitude: -45.7972,
        areaHectares: 1200,
        fields: [
          {
            ref: 'B1',
            nome: 'Talhão B1 - Espigão',
            areaHectares: 260,
            texturaSolo: 'ARENOSO',
            cadPadrao: 35,
            geometriaJson: JSON.stringify({
              type: 'Polygon',
              coordinates: [[
                [-45.8040, -12.0900],
                [-45.7900, -12.0900],
                [-45.7900, -12.1010],
                [-45.8040, -12.1010],
                [-45.8040, -12.0900],
              ]],
            }),
          },
        ],
        crops: [
          {
            tipo: 'SOJA',
            estadioAtual: 'V6',
            dataPlantio: '2026-10-28',
            produtividadeEsperada: 64,
            fieldRef: 'B1',
          },
        ],
      },
    ],
  },
];

async function request(path, { method = 'GET', token, body } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }

  return { ok: res.ok, status: res.status, data };
}

async function ensureLogin(user) {
  const reg = await request('/auth/register', { method: 'POST', body: user });
  if (reg.ok) {
    console.log(`  [+] Usuário criado: ${user.email} (${user.tipo})`);
  } else {
    console.log(`  [=] Usuário já existe (ou reutilizado): ${user.email} (status ${reg.status})`);
  }

  const login = await request('/auth/login', {
    method: 'POST',
    body: { email: user.email, senha: user.senha },
  });
  if (!login.ok || !login.data?.token) {
    throw new Error(`Falha ao autenticar ${user.email}: ${JSON.stringify(login.data)}`);
  }
  return login.data.token;
}

async function main() {
  console.log(`\n🌱 Seed Clima Safra -> ${BASE_URL}`);

  const health = await fetch(`${BASE_URL}/health`);
  if (!health.ok) {
    throw new Error(`Healthcheck falhou em ${BASE_URL}/health (HTTP ${health.status})`);
  }
  console.log(`✅ API online (${BASE_URL}/health -> ${health.status})\n`);

  const stationSnippets = [];

  for (const profile of PROFILES) {
    console.log(`=== Perfil ${profile.user.tipo}: ${profile.user.nome} ===`);
    const token = await ensureLogin(profile.user);

    const existingPropsRes = await request('/properties', { token });
    const existingProps = Array.isArray(existingPropsRes.data) ? existingPropsRes.data : [];

    for (const propSpec of profile.properties) {
      let prop = existingProps.find((p) => p.nome === propSpec.nome);
      if (!prop) {
        const created = await request('/properties', {
          method: 'POST',
          token,
          body: {
            nome: propSpec.nome,
            cidade: propSpec.cidade,
            estado: propSpec.estado,
            latitude: propSpec.latitude,
            longitude: propSpec.longitude,
            areaHectares: propSpec.areaHectares,
          },
        });
        if (!created.ok) {
          throw new Error(`Erro ao criar propriedade ${propSpec.nome}: ${JSON.stringify(created.data)}`);
        }
        prop = created.data;
        console.log(`  [+] Propriedade criada: ${prop.nome} (${prop.cidade}/${prop.estado})`);
      } else {
        console.log(`  [=] Propriedade já existe: ${prop.nome}`);
      }

      // Talhões
      const existingFieldsRes = await request(`/fields/propriedade/${prop.id}`, { token });
      const existingFields = Array.isArray(existingFieldsRes.data) ? existingFieldsRes.data : [];
      const fieldIdByRef = new Map();

      for (const fSpec of propSpec.fields || []) {
        let field = existingFields.find((f) => f.nome === fSpec.nome);
        if (!field) {
          const created = await request(`/fields/propriedade/${prop.id}`, {
            method: 'POST',
            token,
            body: {
              nome: fSpec.nome,
              areaHectares: fSpec.areaHectares,
              texturaSolo: fSpec.texturaSolo,
              cadPadrao: fSpec.cadPadrao,
              geometriaJson: fSpec.geometriaJson,
            },
          });
          if (!created.ok) {
            throw new Error(`Erro ao criar talhão ${fSpec.nome}: ${JSON.stringify(created.data)}`);
          }
          field = created.data;
          console.log(`      [+] Talhão criado: ${field.nome} (${field.texturaSolo}, CAD ${field.cadPadrao} mm)`);
        } else {
          console.log(`      [=] Talhão já existe: ${field.nome}`);
        }
        fieldIdByRef.set(fSpec.ref, field.id);
      }

      // Culturas
      const existingCropsRes = await request(`/crops/propriedade/${prop.id}`, { token });
      const existingCrops = Array.isArray(existingCropsRes.data) ? existingCropsRes.data : [];

      for (const cSpec of propSpec.crops || []) {
        const talhaoId = cSpec.fieldRef ? fieldIdByRef.get(cSpec.fieldRef) ?? null : null;
        const already = existingCrops.find(
          (c) => c.tipo === cSpec.tipo && (c.talhaoId || null) === talhaoId
        );
        if (!already) {
          const created = await request(`/crops/propriedade/${prop.id}`, {
            method: 'POST',
            token,
            body: {
              tipo: cSpec.tipo,
              estadioAtual: cSpec.estadioAtual,
              dataPlantio: cSpec.dataPlantio,
              produtividadeEsperada: cSpec.produtividadeEsperada,
              talhaoId,
            },
          });
          if (!created.ok) {
            throw new Error(`Erro ao criar cultura ${cSpec.tipo}: ${JSON.stringify(created.data)}`);
          }
          console.log(`      [+] Cultura criada: ${cSpec.tipo} (${cSpec.estadioAtual}, plantio ${cSpec.dataPlantio})`);
        } else {
          console.log(`      [=] Cultura já existe: ${cSpec.tipo}`);
        }
      }

      // Estação IoT
      if (propSpec.station) {
        const existingStationsRes = await request(`/stations/property/${prop.id}`, { token });
        const existingStations = Array.isArray(existingStationsRes.data) ? existingStationsRes.data : [];
        const existingSt = existingStations.find((s) => s.identificador === propSpec.station.identificador);

        if (!existingSt) {
          const created = await request('/stations', {
            method: 'POST',
            token,
            body: {
              identificador: propSpec.station.identificador,
              nome: propSpec.station.nome,
              modelo: propSpec.station.modelo,
              propriedadeId: prop.id,
              latitude: prop.latitude,
              longitude: prop.longitude,
            },
          });
          if (!created.ok) {
            console.warn(`      [!] Estação ${propSpec.station.identificador}: ${JSON.stringify(created.data)}`);
          } else {
            console.log(`      [+] Estação IoT criada: ${created.data.estacao.identificador}`);
            stationSnippets.push({
              propNome: prop.nome,
              stationId: created.data.estacao.identificador,
              apiKey: created.data.apiKey,
            });
          }
        } else {
          console.log(`      [=] Estação IoT já existe: ${existingSt.identificador} (use o modal no painel para regenerar chave se precisar)`);
        }
      }
    }
    console.log('');
  }

  if (stationSnippets.length > 0) {
    console.log('======================================================================');
    console.log('📡 CREDENCIAIS GERADAS PARA O WOKWI (cole no topo do sketch.ino):');
    console.log('======================================================================');
    for (const st of stationSnippets) {
      console.log(`\n// ${st.propNome}`);
      console.log(`const char* STATION_ID       = "${st.stationId}";`);
      console.log(`const bool  ENABLE_HTTP_POST = true;`);
      console.log(`const char* API_ENDPOINT     = "${BASE_URL}/v1/telemetry/ingest";`);
      console.log(`const char* API_STATION_KEY  = "${st.apiKey}";`);
    }
    console.log('\n======================================================================\n');
  }

  console.log('✅ Seed concluído com sucesso!');
  console.log('   Login Produtor : produtor@climasafra.test  | Senha: Safra@2026');
  console.log('   Login Técnico  : tecnico@climasafra.test   | Senha: Safra@2026\n');
}

main().catch((err) => {
  console.error('❌ Erro no seed:', err.message);
  process.exit(1);
});
