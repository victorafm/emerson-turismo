import { Box, Heading, Text, Button, VStack } from '@chakra-ui/react';

export default function Hero() {
  return (
    <Box id="hero" textAlign="center" py={40} bg="gray.50">
      <VStack spacing={6}>
        <Heading size="2xl">Bem-vindo à Nossa Empresa</Heading>
        <Text fontSize="lg" color="gray.600">
          Construindo soluções incríveis para você
        </Text>
        <Button colorScheme="teal" size="lg">
          Saiba Mais
        </Button>
      </VStack>
    </Box>
  );
}
