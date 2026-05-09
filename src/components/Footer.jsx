import { Box, Flex, Text, Link, Image } from '@chakra-ui/react';
import logo from '../assets/viana.png';

export default function Footer() {
  return (
    <Box
      bg="brand.700"
      color="white"
      py={{ base: 1, md: 1 }} // padding vertical menor no mobile
      px={{ base: 2, md: 16 }} // padding horizontal menor no mobile
      width="100%"
      boxShadow="md"
      position="fixed"
      bottom={0}
      left={0}
      zIndex={10}
    >
      <Flex
        direction={{ base: 'column', md: 'row' }}
        align="center"
        justify="center"
        maxW="1200px"
        mx="auto"
        gap={{ base: 1, md: 4 }} // gap menor no mobile
      >
        <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign={{ base: 'center', md: 'left' }}>
          © 2025 Emerson Turismo. Todos os direitos reservados.
        </Text>

        <Text
          fontSize={{ base: 'xs', md: 'sm' }}
          textAlign="center"
          display={{ base: 'none', md: 'inline' }}
        >
          {' '}
          |
        </Text>

        <Text fontSize={{ base: 'xs', md: 'sm' }} textAlign={{ base: 'center', md: 'right' }}>
          Desenvolvido por{' '}
          <Link href="https://vianacore.com.br" isExternal color="brand.400">
            <Flex as="span" align="center" display="inline-flex">
              VianaCore
              <Image
                src={logo}
                alt="VianaCore Logo"
                ml={1} // espaço menor no mobile
                h={{ base: 5, md: 10 }} // altura menor no mobile
                objectFit="contain"
              />
            </Flex>
          </Link>
        </Text>
      </Flex>
    </Box>
  );
}
