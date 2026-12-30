## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,35] sourceType="module"
  body: ExportNamedDeclaration[0,34] exportKind="value"
    declaration: TSImportEqualsDeclaration[7,34] importKind="value"
      id: Identifier[14,18] name="type"
      moduleReference: TSExternalModuleReference[21,33]
        expression: Literal[29,32] value="a" raw="\"a\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export import type = require("a");
```

## prints {"typescript":true,"mode":"minify"}: code

```
export import type=require("a");
```
