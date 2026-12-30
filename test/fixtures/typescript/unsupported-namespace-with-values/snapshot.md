## blanks: errors

```
error[0,9]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,46] sourceType="module"
  body: TSModuleDeclaration[0,45] kind="namespace"
    id: Identifier[10,16] name="Values"
    body: TSModuleBlock[17,45]
      body: ExportNamedDeclaration[20,43] exportKind="value"
        declaration: VariableDeclaration[27,43] kind="const"
          declarations: VariableDeclarator[33,42]
            id: Identifier[33,38] name="value"
            init: Literal[41,42] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace Values {
  export const value = 1;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace Values{export const value=1}
```
