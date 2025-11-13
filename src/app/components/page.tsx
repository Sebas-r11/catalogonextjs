"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { AlertGroup } from "@/components/ui/AlertGroup";
import { Card } from "@/components/ui/Card";
import { Navbar } from "@/components/ui/Navbar";
import { Tabs } from "@/components/ui/Tabs";
import { Accordion } from "@/components/ui/Accordion";
import { Toast } from "@/components/ui/Toast";
import { Modal } from "@/components/ui/Modal";
import { Pagination } from "@/components/ui/Pagination";
import { Progress } from "@/components/ui/Progress";
import { Input } from "@/components/ui/Input";
import React, { useState } from "react";

export default function ComponentsCatalogPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [page, setPage] = useState(0);

  return (
    <div className="space-y-8">
      <Navbar brand="UI Catálogo" />
      <h1 className="text-3xl font-bold mb-4">Catálogo de Componentes</h1>

      <section>
        <h2 className="text-xl font-semibold mb-2">Button</h2>
        <div className="space-x-2">
          <Button variant="success">Success</Button>
          <Button variant="danger" size="sm">Danger Small</Button>
          <Button variant="info" size="lg">Info Large</Button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Badge</h2>
        <Badge variant="warning" size="md">Warning</Badge>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">AlertGroup / Alert</h2>
        <AlertGroup variant="danger">
          <Alert>This is a danger alert!</Alert>
          <Alert>Another danger alert!</Alert>
        </AlertGroup>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Card</h2>
        <Card variant="info">Tarjeta informativa</Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Tabs</h2>
        <Tabs
          tabs={[{ label: "Tab 1" }, { label: "Tab 2" }]}
          activeTab={activeTab}
          onChange={setActiveTab}
          variant="neutral"
        />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Accordion</h2>
        <Accordion
          items={[
            { title: "Sección 1", content: "Contenido 1" },
            { title: "Sección 2", content: "Contenido 2" }
          ]}
          variant="info"
        />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Toast</h2>
        <Toast variant="success">Operación exitosa!</Toast>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Modal</h2>
        <Button onClick={() => setOpenModal(true)}>Abrir Modal</Button>
        <Modal open={openModal} onClose={() => setOpenModal(false)} variant="warning">
          Este es un modal de advertencia.
        </Modal>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Pagination</h2>
        <Pagination pages={5} page={page} onChange={setPage} />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Progress</h2>
        <Progress value={60} variant="success" />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Input</h2>
        <Input placeholder="Escribe aquí..." variant="info" size="md" />
      </section>
    </div>
  );
}