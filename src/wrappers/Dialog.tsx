import type { ModalProps } from "@mantine/core";
import { Modal, Text, Title } from "@mantine/core";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  DialogContent                                                      */
/* ------------------------------------------------------------------ */

export interface DialogContentProps
  extends Omit<ModalProps, "title" | "children"> {
  children: ReactNode;
}

/**
 * Root shell of the dialog — wraps Mantine Modal with semantic token styles.
 * Use `DialogHeader`, `DialogFooter`, etc. as children.
 */
export function DialogContent({ children, ...modalProps }: DialogContentProps) {
  return (
    <Modal
      centered
      title={null}
      {...modalProps}
      styles={{
        content: {
          backgroundColor: "var(--app-popover)",
          color: "var(--app-popover-foreground)",
        },
        header: {
          display: "none",
        },
        body: {
          padding: "var(--mantine-spacing-lg)",
        },
      }}
    >
      {children}
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/*  DialogHeader                                                       */
/* ------------------------------------------------------------------ */

export interface DialogHeaderProps {
  children: ReactNode;
}

export function DialogHeader({ children }: DialogHeaderProps) {
  return <div style={{ marginBottom: "0.75rem" }}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/*  DialogTitle                                                        */
/* ------------------------------------------------------------------ */

export interface DialogTitleProps {
  children: ReactNode;
}

export function DialogTitle({ children }: DialogTitleProps) {
  return (
    <Title order={3} size="lg" fw={600}>
      {children}
    </Title>
  );
}

/* ------------------------------------------------------------------ */
/*  DialogDescription                                                  */
/* ------------------------------------------------------------------ */

export interface DialogDescriptionProps {
  children: ReactNode;
}

export function DialogDescription({ children }: DialogDescriptionProps) {
  return (
    <Text size="sm" c="var(--app-muted-foreground)">
      {children}
    </Text>
  );
}

/* ------------------------------------------------------------------ */
/*  DialogFooter                                                       */
/* ------------------------------------------------------------------ */

export interface DialogFooterProps {
  children: ReactNode;
}

export function DialogFooter({ children }: DialogFooterProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        gap: "0.5rem",
        marginTop: "1.5rem",
      }}
    >
      {children}
    </div>
  );
}
