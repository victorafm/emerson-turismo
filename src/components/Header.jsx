import { Box, Flex, Image } from '@chakra-ui/react';
import logo from '../assets/logo.png';

export default function Header() {
  return (
    <Box
      bg="white"
      color="white"
      px={{ base: 4, md: 16 }}
      py={4}
      position="fixed"
      width="100%"
      zIndex={20}
      boxShadow="md"
    >
      <Flex justify="center" align="center">
        <Image src={logo} alt="Logo" h={'16'} objectFit="contain" />
      </Flex>
    </Box>
  );
}
