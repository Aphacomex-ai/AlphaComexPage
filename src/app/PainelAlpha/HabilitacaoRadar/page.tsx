

export default function HabilitacaoRadar() {
    return (
        <div className="container">
            <h1>Coletor de Habilitação RADAR (semi-automatizado)</h1>
            <p className="subtitle">
                • Campo de CNPJ acima: consulta <strong>unitária</strong> (você consulta
                na Receita, copia o resultado e cola ao lado).<br />
                • Botão <strong>“🌐 Abrir Receita (consulta RADAR)”</strong>: abrir o
                site oficial da Receita para consulta manual (CAPTCHA).<br />
                • Campo de <strong>importar planilha</strong> abaixo: consulta em
                <strong>lote</strong> via API (Infosimples) a partir de um Excel com
                apenas a coluna de CNPJ.
            </p>

            <div className="grid">

                {/*Lado esquerdo: CNPJ + botões*/}
                <div>
                    <label htmlFor="cnpj">CNPJ (apenas números ou formatado)</label>
                    <input
                        id="cnpj"
                        placeholder="Ex: 48.136.358/0001-72 ou 48136358000172"
                    />
                </div>

                <div className="btn-row mt-10">
                    {/*ABRE O SITE DA RECEITA */}
                    <button type="button" className="btn-secondary" id="openReceita">
                        🌐 Abrir Receita (consulta RADAR)
                    </button>
                </div>

                {/* Campo para importar planilha (lote) */}
                <label className="mt-16">Importar planilha de CNPJs (lote)</label>
                <div className="btn-row">
                    <button type="button" className="btn-secondary" id="importExcelBtn">
                        📂 Importar planilha de CNPJs (via API)
                    </button>
                    <input
                        type="file"
                        id="fileInput"
                        accept=".xlsx,.xls,.csv"
                        className="none"
                    />
                </div>

                {/* Progresso das consultas em lote */}
                <div id="loteContainer">
                    <div id="loteStatus" className="progress-text">
                        Nenhuma consulta em lote em andamento.
                    </div>
                    <div className="progress-bar-wrapper">
                        <div
                            id="loteProgressBar"
                            className="progress-bar-inner w-0"
                        ></div>
                    </div>
                </div>

                {/*Lado direito: textarea para colar o resultado */}
                <div>
                    <label htmlFor="rawText"
                    >Cole aqui o texto da página de resultado da Receita (consulta
                        unitária)</label>
                    <textarea
                        id="rawText"
                        placeholder="Depois de consultar o CNPJ na Receita, selecione tudo (Ctrl+A), copie (Ctrl+C) e cole aqui (Ctrl+V)."
                    ></textarea>
                </div>
            </div>{/*Div da grid*/}


            <div className="btn-row">
                <button type="button" className="btn-primary" id="extractAdd">
                    ➕ Extrair e adicionar linha
                </button>
                <button type="button" className="btn-secondary" id="clearTable">
                    🧹 Limpar tabela
                </button>
                <button type="button" className="btn-secondary" id="exportExcel">
                    📊 Exportar para Excel
                </button>
                <button type="button" className="btn-secondary" id="retryErrors">
                    🔁 Reconsultar erros
                </button>
            </div>

            {/*MODAL: Confirmar importação da planilha*/}
      <div id="confirmImportOverlay" className="modal-overlay hidden">
        <div className="modal-card">
          <h2 className="modal-title">Importar planilha?</h2>
          <p id="confirmImportText" className="modal-text">
            Foram encontrados X CNPJs. Deseja iniciar a consulta em lote (via
            API)?
          </p>

          <div className="modal-actions">
            <button id="cancelImport" className="btn-secondary modal-btn">
              Cancelar
            </button>
            <button id="confirmImport" className="btn-primary modal-btn">
              Sim, iniciar
            </button>
          </div>
        </div>
      </div>

      {/* MODAL: Confirmar limpeza da tabela */}
      <div id="confirmClearOverlay" className="modal-overlay hidden">
        <div className="modal-card">
          <h2 className="modal-title">Limpar tabela?</h2>
          <p className="modal-text">
            Ao limpar a tabela,
            <strong>todos os registros exibidos aqui serão apagados</strong>,
            incluindo os dados salvos no navegador (localStorage). Isso
            <strong>não afeta a Receita Federal</strong>, apenas o histórico
            desta tela. Essa ação não pode ser desfeita.
          </p>

          <div className="modal-actions">
            <button id="cancelClear" className="btn-secondary modal-btn">
              Cancelar
            </button>
            <button id="confirmClear" className="btn-primary modal-btn">
              Sim, limpar tudo
            </button>
          </div>
        </div>
      </div>

      {/* MODAL: Reconsultar erros */}
      <div id="confirmRetryOverlay" className="modal-overlay hidden">
        <div className="modal-card">
          <h2 className="modal-title">Reconsultar erros?</h2>

          <p className="modal-text">
            Os registros com problemas serão consultados novamente, usando as
            APIs RADAR e ReceitaWS conforme o tipo de falha:
          </p>

          <ul className="modal-list">
            <li>
              <strong>Sem habilitação e sem cadastro:</strong> RADAR + ReceitaWS
            </li>
            <li>
              <strong>Com cadastro, mas sem habilitação:</strong> apenas RADAR
            </li>
            <li>
              <strong>Com habilitação, mas sem cadastro:</strong> apenas
              ReceitaWS
            </li>
          </ul>

          <p className="modal-text">
            Este processo pode levar alguns minutos dependendo da quantidade de
            CNPJs.
          </p>

          <div className="modal-actions">
            <button id="cancelRetry" className="btn-secondary modal-btn">
              Cancelar
            </button>
            <button id="confirmRetry" className="btn-primary modal-btn">
              Sim, reconsultar
            </button>
          </div>
        </div>
      </div>

        {/*MODAL GENÉRICO: avisos / erros / mensagens */}
      <div id="infoModal" className="modal-overlay hidden">
        <div className="modal-card">
          <h2 id="infoModalTitle" className="modal-title">Aviso</h2>
          <p id="infoModalMessage" className="modal-text">Mensagem genérica.</p>

          <div className="modal-actions justify-center">
            <button id="infoModalClose" className="btn-primary modal-btn">
              OK, entendi
            </button>
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table id="resultTable">
          <thead>
            <tr>
              <th>N°</th>
              <th>Data</th>
              <th>CNPJ</th>
              <th>Contribuinte</th>
              <th>Situação da Habilitação</th>
              <th>Data da Situação</th>
              <th>Submodalidade</th>
              <th>Razão Social</th>
              <th>Nome Fantasia</th>
              <th>Município</th>
              <th>UF</th>
              <th>Data de Constituição</th>
              <th>Regime Tributário</th>
              <th>Capital Social</th>
            </tr>
          </thead>
          <tbody>
            <tr className="no-data-row">
              <td className="no-data">
                Nenhum registro adicionado ainda
              </td>
            </tr>
          </tbody>
        </table>
      </div>

        </div >//Div do container


    )
}