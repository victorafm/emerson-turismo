import { Box, Heading, Input, Textarea, Button, VStack } from '@chakra-ui/react';
import { useState } from 'react';

export default function Contato() {
  const [formData, setFormData] = useState({ nome: '', email: '', mensagem: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Mensagem enviada!\nNome: ${formData.nome}\nEmail: ${formData.email}\nMensagem: ${formData.mensagem}`
    );
    setFormData({ nome: '', email: '', mensagem: '' });
  };

  return (
    <Box id="contato" py={20} px={6} bg="gray.50" textAlign="center">
      <Heading mb={6}>Contato</Heading>
      <Box maxW="600px" mx="auto">
        <form onSubmit={handleSubmit}>
          <VStack spacing={4}>
            <Input
              placeholder="Nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
            />
            <Input
              type="email"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Textarea
              placeholder="Mensagem"
              name="mensagem"
              value={formData.mensagem}
              onChange={handleChange}
              required
            />
            <Button type="submit" colorScheme="teal" size="lg">
              Enviar
            </Button>
          </VStack>
        </form>
      </Box>
    </Box>
  );
}
