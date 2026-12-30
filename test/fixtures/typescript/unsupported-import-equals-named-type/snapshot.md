## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,28] sourceType="module"
  body: TSImportEqualsDeclaration[0,27] importKind="value"
    id: Identifier[7,11] name="type"
    moduleReference: TSExternalModuleReference[14,26]
      expression: Literal[22,25] value="a" raw="\"a\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import type = require("a");
```

## prints {"typescript":true,"mode":"minify"}: code

```
import type=require("a");
```
