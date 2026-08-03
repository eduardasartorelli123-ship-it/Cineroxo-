import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const FILMES = [
  {
    id: "1",
    titulo: "Horizonte Sombrio",
    genero: "Ficção",
    ano: "2026",
    nota: "8.7",
    imagem:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=900",
    descricao:
      "Uma equipe de astronautas encontra um misterioso sinal vindo de uma região desconhecida do universo.",
  },
  {
    id: "2",
    titulo: "A Última Cidade",
    genero: "Ação",
    ano: "2025",
    nota: "8.3",
    imagem:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
    descricao:
      "Uma agente precisa impedir que uma organização criminosa assuma o controle da última cidade livre.",
  },
  {
    id: "3",
    titulo: "Mistério na Floresta",
    genero: "Suspense",
    ano: "2024",
    nota: "7.9",
    imagem:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
    descricao:
      "Um grupo de amigos encontra uma vila abandonada e percebe que não está sozinho na floresta.",
  },
  {
    id: "4",
    titulo: "Além dos Sonhos",
    genero: "Fantasia",
    ano: "2026",
    nota: "9.1",
    imagem:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    descricao:
      "Uma jovem descobre que consegue visitar mundos fantásticos enquanto dorme.",
  },
  {
    id: "5",
    titulo: "Férias em Dobro",
    genero: "Comédia",
    ano: "2025",
    nota: "7.8",
    imagem:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    descricao:
      "Duas famílias alugam a mesma casa de férias e precisam passar uma semana juntas.",
  },
  {
    id: "6",
    titulo: "Noite Sem Fim",
    genero: "Terror",
    ano: "2024",
    nota: "7.6",
    imagem:
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=900",
    descricao:
      "Depois de uma tempestade, uma pequena cidade enfrenta uma noite que parece nunca terminar.",
  },
];

const GENEROS = [
  "Todos",
  "Ação",
  "Comédia",
  "Fantasia",
  "Ficção",
  "Suspense",
  "Terror",
];

function BotaoGenero({
  genero,
  generoSelecionado,
  aoPressionar,
}) {
  const selecionado = genero === generoSelecionado;

  return (
    <Pressable
      onPress={aoPressionar}
      style={[
        styles.botaoGenero,
        selecionado && styles.botaoGeneroSelecionado,
      ]}
    >
      <Text
        style={[
          styles.textoGenero,
          selecionado && styles.textoGeneroSelecionado,
        ]}
      >
        {genero}
      </Text>
    </Pressable>
  );
}

function CartaoFilme({ filme }) {
  return (
    <View style={styles.cartao}>
      <Image
        source={{ uri: filme.imagem }}
        style={styles.imagem}
      />

      <View style={styles.conteudoCartao}>
        <View style={styles.linhaTitulo}>
          <View style={styles.areaTitulo}>
            <Text style={styles.tituloFilme}>
              {filme.titulo}
            </Text>

            <Text style={styles.generoFilme}>
              {filme.genero}
            </Text>
          </View>

          <View style={styles.caixaNota}>
            <Text style={styles.estrela}>★</Text>
            <Text style={styles.nota}>{filme.nota}</Text>
          </View>
        </View>

        <Text style={styles.ano}>{filme.ano}</Text>

        <Text style={styles.descricao}>
          {filme.descricao}
        </Text>
      </View>
    </View>
  );
}

export default function App() {
  const [generoSelecionado, setGeneroSelecionado] =
    useState("Todos");

  const [pesquisa, setPesquisa] = useState("");

  const filmesFiltrados = useMemo(() => {
    const texto = pesquisa.trim().toLowerCase();

    return FILMES.filter((filme) => {
      const pertenceAoGenero =
        generoSelecionado === "Todos" ||
        filme.genero === generoSelecionado;

      const apareceNaPesquisa =
        filme.titulo.toLowerCase().includes(texto) ||
        filme.genero.toLowerCase().includes(texto) ||
        filme.descricao.toLowerCase().includes(texto);

      return pertenceAoGenero && apareceNaPesquisa;
    });
  }, [generoSelecionado, pesquisa]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#090909"
      />

      <FlatList
        data={filmesFiltrados}
        keyExtractor={(filme) => filme.id}
        renderItem={({ item }) => (
          <CartaoFilme filme={item} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View>
            <Text style={styles.logo}>
              CINE<Text style={styles.logoRoxo}>ROXO</Text>
            </Text>

            <Text style={styles.subtitulo}>
              Encontre sua próxima história
            </Text>

            <View style={styles.destaque}>
              <Text style={styles.textoPequeno}>
                FILME EM DESTAQUE
              </Text>

              <Text style={styles.tituloDestaque}>
                Além dos Sonhos
              </Text>

              <Text style={styles.descricaoDestaque}>
                Uma aventura fantástica através de mundos onde
                sonhos e realidade se encontram.
              </Text>
            </View>

            <TextInput
              value={pesquisa}
              onChangeText={setPesquisa}
              placeholder="Pesquisar filmes..."
              placeholderTextColor="#777777"
              selectionColor="#A855F7"
              style={styles.campoPesquisa}
            />

            <Text style={styles.tituloSecao}>
              Escolha um gênero
            </Text>

            <FlatList
              data={GENEROS}
              keyExtractor={(genero) => genero}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.listaGeneros}
              renderItem={({ item }) => (
                <BotaoGenero
                  genero={item}
                  generoSelecionado={generoSelecionado}
                  aoPressionar={() =>
                    setGeneroSelecionado(item)
                  }
                />
              )}
            />

            <View style={styles.cabecalhoResultados}>
              <Text style={styles.tituloSecao}>Filmes</Text>

              <Text style={styles.resultados}>
                {filmesFiltrados.length} resultados
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.iconeVazio}>🎬</Text>

            <Text style={styles.tituloVazio}>
              Nenhum filme encontrado
            </Text>

            <Text style={styles.textoVazio}>
              Tente escolher outro gênero ou pesquisar outro
              título.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#090909",
  },

  lista: {
    padding: 20,
    paddingBottom: 50,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 10,
  },

  logoRoxo: {
    color: "#A855F7",
  },

  subtitulo: {
    color: "#A3A3A3",
    fontSize: 14,
    marginTop: 4,
    marginBottom: 25,
  },

  destaque: {
    minHeight: 180,
    backgroundColor: "#2E1065",
    borderColor: "#7C3AED",
    borderWidth: 1,
    borderRadius: 22,
    padding: 22,
    justifyContent: "center",
    marginBottom: 22,
  },

  textoPequeno: {
    color: "#C4B5FD",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.4,
  },

  tituloDestaque: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "900",
    marginTop: 10,
  },

  descricaoDestaque: {
    color: "#DDD6FE",
    lineHeight: 21,
    marginTop: 8,
  },

  campoPesquisa: {
    height: 52,
    backgroundColor: "#171717",
    color: "#FFFFFF",
    borderColor: "#3F3F46",
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 17,
    fontSize: 16,
    marginBottom: 25,
  },

  tituloSecao: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  listaGeneros: {
    paddingVertical: 15,
  },

  botaoGenero: {
    height: 42,
    borderColor: "#7C3AED",
    borderWidth: 1,
    borderRadius: 21,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: "#171717",
  },

  botaoGeneroSelecionado: {
    backgroundColor: "#7C3AED",
  },

  textoGenero: {
    color: "#C4B5FD",
    fontWeight: "600",
  },

  textoGeneroSelecionado: {
    color: "#FFFFFF",
  },

  cabecalhoResultados: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },

  resultados: {
    color: "#A855F7",
    fontWeight: "600",
  },

  cartao: {
    backgroundColor: "#171717",
    borderColor: "#2E1065",
    borderWidth: 1,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
  },

  imagem: {
    width: "100%",
    height: 210,
    backgroundColor: "#262626",
  },

  conteudoCartao: {
    padding: 18,
  },

  linhaTitulo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  areaTitulo: {
    flex: 1,
    paddingRight: 12,
  },

  tituloFilme: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
  },

  generoFilme: {
    color: "#A855F7",
    fontWeight: "600",
    marginTop: 5,
  },

  caixaNota: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2E1065",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  estrela: {
    color: "#FACC15",
    marginRight: 4,
  },

  nota: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  ano: {
    color: "#A3A3A3",
    fontSize: 13,
    marginTop: 12,
  },

  descricao: {
    color: "#D4D4D4",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },

  vazio: {
    alignItems: "center",
    padding: 50,
  },

  iconeVazio: {
    fontSize: 45,
  },

  tituloVazio: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
    textAlign: "center",
  },

  textoVazio: {
    color: "#A3A3A3",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
});