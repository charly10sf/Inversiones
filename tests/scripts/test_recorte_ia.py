"""30 nov 2026 (recorte del gasto de la IA, fase 4): los bancos de la IA solo con la clave de pruebas (ANTHROPIC_BANCO_KEY),
nunca con la de la app; la revisión no gasta con un push; y el informe de la cartera, cada INFORME_HORAS (2 si no se dice).

Uso: python3 -m unittest discover -s tests/scripts
"""
import re
import sys
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "scripts"))
import informe as I  # noqa: E402

FLUJOS = RAIZ / ".github" / "workflows"
BANCOS = ["banco.yml", "banco-claude.yml", "revision-claude.yml"]


def sin_comentarios(txt):
    return "\n".join(l for l in txt.splitlines() if not l.lstrip().startswith("#"))


class Bancos(unittest.TestCase):
    def test_nunca_con_la_clave_de_la_app(self):
        for f in BANCOS:
            yml = sin_comentarios((FLUJOS / f).read_text(encoding="utf-8"))
            self.assertNotIn("ANTHROPIC_API_KEY", yml, f)
            self.assertIn("secrets.ANTHROPIC_BANCO_KEY", yml, f)

    def test_sin_clave_de_pruebas_no_corren(self):
        for f in BANCOS:
            yml = (FLUJOS / f).read_text(encoding="utf-8")
            self.assertIn("Falta el secreto ANTHROPIC_BANCO_KEY", yml, f)
            self.assertNotIn("(o ANTHROPIC_API_KEY)", yml, f)

    def test_banco_claude_por_defecto_haiku(self):
        yml = (FLUJOS / "banco-claude.yml").read_text(encoding="utf-8")
        self.assertRegex(yml, r"options: \[haiku, sonnet, los dos\]\s*\n\s*default: haiku")

    def test_la_revision_no_gasta_con_un_push(self):
        yml = (FLUJOS / "revision-claude.yml").read_text(encoding="utf-8")
        trabajos = yml.split("\njobs:\n", 1)[1]
        aviso, revision = trabajos.split("\n  revision:\n", 1)
        self.assertIn("if: github.event_name == 'push'", aviso)
        self.assertNotIn("secrets.", aviso)
        self.assertNotIn("playwright", aviso)
        self.assertIn("if: github.event_name == 'workflow_dispatch'", revision)
        # la clave se mira antes de instalar nada
        self.assertLess(revision.index("ANTHROPIC_BANCO_KEY"), revision.index("actions/checkout"))

    def test_la_programada_sin_clave_solo_avisa(self):
        yml = (FLUJOS / "banco.yml").read_text(encoding="utf-8")
        self.assertTrue(re.search(r'github\.event_name \}\}" = "schedule" \]; then echo "::warning::[^"]*"; exit 0', yml))


class HorasInforme(unittest.TestCase):
    def test_por_defecto_dos(self):
        for v in (None, "", "abc", "0", "0.5", "30", "-3"):
            self.assertEqual(I._horas_informe(v), 2, v)

    def test_la_variable(self):
        self.assertEqual(I._horas_informe("4"), 4)
        self.assertEqual(I._horas_informe("3,5"), 3.5)
        self.assertEqual(I._horas_informe(" 1 "), 1)

    def test_la_action_la_pasa(self):
        yml = (FLUJOS / "precios.yml").read_text(encoding="utf-8")
        self.assertIn("INFORME_HORAS: ${{ vars.INFORME_HORAS }}", yml)


class DecidirFinde(unittest.TestCase):
    def test_sabado_y_domingo(self):
        self.assertTrue(I.es_finde_madrid("2026-12-05"))   # sábado
        self.assertTrue(I.es_finde_madrid("2026-12-06"))   # domingo
        self.assertFalse(I.es_finde_madrid("2026-12-07"))  # lunes
        self.assertFalse(I.es_finde_madrid("2026-12-04"))  # viernes
        self.assertFalse(I.es_finde_madrid("raro"))

    def test_por_defecto_no_decide_el_finde(self):
        self.assertFalse(I.DECIDIR_FINDE)

    def test_la_action_la_pasa(self):
        yml = (FLUJOS / "precios.yml").read_text(encoding="utf-8")
        self.assertIn("DECIDIR_FINDE: ${{ vars.DECIDIR_FINDE }}", yml)

    def test_el_finde_se_queda_la_del_viernes(self):
        src = (RAIZ / "scripts" / "informe.py").read_text(encoding="utf-8")
        self.assertIn('if viejo and decision and decision.get("v") == DECISION_V and es_finde_madrid() and not DECIDIR_FINDE:', src)


if __name__ == "__main__":
    unittest.main()
