## blanks: errors

```
error[27,36]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,67] sourceType="module"
  body: TSModuleDeclaration[0,66] kind="namespace"
    id: Identifier[10,15] name="Outer"
    body: TSModuleBlock[16,66]
      body: TSModuleDeclaration[19,64] declare kind="namespace"
        id: Identifier[37,43] name="Values"
        body: TSModuleBlock[44,64]
          body: VariableDeclaration[48,61] kind="let"
            declarations: VariableDeclarator[52,60]
              id: Identifier[52,60] name="value"
                typeAnnotation: TSTypeAnnotation[57,60]
                  typeAnnotation: TSLiteralType[59,60]
                    literal: Literal[59,60] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace Outer {
  declare namespace Values {
    let value: 1;
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace Outer{declare namespace Values{let value:1}}
```
