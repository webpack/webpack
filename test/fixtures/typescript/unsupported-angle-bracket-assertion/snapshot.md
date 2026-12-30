## blanks: errors

```
error[14,15]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,24]
      id: Identifier[6,11] name="value"
      init: TSTypeAssertion[14,24]
        typeAnnotation: TSAnyKeyword[15,18]
        expression: Identifier[19,24] name="other"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const value = <any>other;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const value=<any>other;
```
