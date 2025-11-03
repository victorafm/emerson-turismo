import { Box, Heading, Text, SimpleGrid } from '@chakra-ui/react';

export default function Sobre() {
  return (
    <Box id="sobre" py={20} px={6} bg="white">
      <Heading mb={6} textAlign="center">
        Sobre Nós
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        <Box bg="gray.100" p={6} borderRadius="md">
          <Heading size="md" mb={2}>
            Missão
          </Heading>
          <Text>Oferecer soluções de alta qualidade.</Text>
        </Box>
        <Box bg="gray.100" p={6} borderRadius="md">
          <Heading size="md" mb={2}>
            Visão
          </Heading>
          <Text>Ser referência em inovação e atendimento.</Text>
        </Box>
        <Box bg="gray.100" p={6} borderRadius="md">
          <Heading size="md" mb={2}>
            Valores
          </Heading>
          <Text>Integridade, qualidade e compromisso.</Text>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
