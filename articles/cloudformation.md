# Cómo leer un cambio de infraestructura en AWS antes de aplicarlo

2026-12-13 | AWS | cloud

Imagina que cambias una sola línea en una plantilla de CloudFormation y el resultado es una base de datos nueva. El tamaño del diff dice muy poco sobre el impacto de desplegarlo.

## Empieza por la identidad del recurso

En una plantilla, el nombre bajo `Resources` es el identificador lógico. Para CloudFormation, cambiarlo puede equivaler a quitar un recurso y añadir otro. Si solo quieres documentar su propósito, añade un comentario.

## Lee el conjunto de cambios

Desde la consola de CloudFormation, selecciona la pila y crea un conjunto de cambios con la plantilla propuesta. Antes de ejecutarlo, revisa tres columnas.

- **Action**. Si esperabas una modificación y ves un par Add y Remove, revisa los identificadores.
- **Logical ID**. Comprueba cada recurso afectado, incluso los que no editaste directamente.
- **Replacement**. Un valor True indica sustitución. Conditional significa que aún hay condiciones que resolver.

Si aparece una sustitución en un recurso con datos, detente y revisa el plan de migración y recuperación. Conservar una copia del recurso antiguo no transfiere sus datos al nuevo.

## Una prueba sin desplegar

En una pila de pruebas con un bucket de S3, cambia únicamente su identificador lógico y actualiza las referencias. Genera el conjunto de cambios, busca el par de acciones y elimina el conjunto sin ejecutarlo.

Un conjunto de cambios tampoco garantiza que tengas permisos o cuota suficiente. Consulta los [límites de esta vista previa](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html) y el [ejemplo de CloudFormation en GitHub](https://github.com/ymulenll/cloudformation-tutorial).
