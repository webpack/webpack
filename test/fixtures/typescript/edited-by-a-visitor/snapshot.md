## blanks: errors

```
error[28,29]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,35] sourceType="module"
  body: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,15] name="a"
        typeAnnotation: TSTypeAnnotation[7,15]
          typeAnnotation: TSStringKeyword[9,15]
      init: CallExpression[18,33]
        callee: Identifier[18,19] name="f"
        arguments[0]: TSAsExpression[20,26]
          expression: Identifier[20,21] name="b"
          typeAnnotation: TSTypeReference[25,26]
            typeName: Identifier[25,26] name="c"
        arguments[1]: TSTypeAssertion[28,32]
          typeAnnotation: TSTypeReference[29,30]
            typeName: Identifier[29,30] name="d"
          expression: Identifier[31,32] name="e"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const a: string = f(b as c, <d>e);
```

## prints {"typescript":true,"mode":"minify"}: code

```
const a:string=f(b as c,<d>e);
```
