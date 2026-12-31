## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,34] sourceType="module"
  body: ExportNamedDeclaration[0,33] exportKind="value"
    declaration: TSImportEqualsDeclaration[7,33] importKind="value"
      id: Identifier[14,19] name="Alias"
      moduleReference: TSQualifiedName[22,32]
        left: Identifier[22,27] name="Other"
        right: Identifier[28,32] name="Name"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export import Alias = Other.Name;
```

## prints {"typescript":true,"mode":"minify"}: code

```
export import Alias=Other.Name;
```
