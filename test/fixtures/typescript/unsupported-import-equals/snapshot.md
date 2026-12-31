## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,27] sourceType="module"
  body: TSImportEqualsDeclaration[0,26] importKind="value"
    id: Identifier[7,9] name="fs"
    moduleReference: TSExternalModuleReference[12,25]
      expression: Literal[20,24] value="fs" raw="\"fs\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import fs = require("fs");
```

## prints {"typescript":true,"mode":"minify"}: code

```
import fs=require("fs");
```
