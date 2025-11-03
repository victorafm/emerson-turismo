import { Box, Flex, HStack, Link, Heading } from '@chakra-ui/react';

export default function Header() {
  return (
    <Box bg="teal.500" color="white" px={6} py={4} position="fixed" width="100%" zIndex={10}>
      <Flex alignItems="center" justifyContent="space-between">
        <Heading size="md">Minha Empresa</Heading>
        <HStack spacing={8}>
          <Link href="#hero">Home</Link>
          <Link href="#sobre">Sobre</Link>
          <Link href="#contato">Contato</Link>
        </HStack>
      </Flex>
    </Box>
  );
}
