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
      body: VariableDeclaration[20,43] declare kind="const"
        declarations: VariableDeclarator[34,42]
          id: Identifier[34,42] name="value"
            typeAnnotation: TSTypeAnnotation[39,42]
              typeAnnotation: TSLiteralType[41,42]
                literal: Literal[41,42] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace Values {
  declare const value: 1;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace Values{declare const value:1}
```
