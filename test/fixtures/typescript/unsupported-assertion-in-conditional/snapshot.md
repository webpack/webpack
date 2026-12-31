## blanks: errors

```
error[17,18]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,10] name="call"
      init: ConditionalExpression[13,32]
        test: Identifier[13,14] name="a"
        consequent: TSTypeAssertion[17,23]
          typeAnnotation: TSTypeReference[18,19]
            typeName: Identifier[18,19] name="T"
          expression: Identifier[21,22] name="b"
        alternate: ArrowFunctionExpression[26,32] expression
          params: Identifier[26,27] name="c"
          body: Identifier[31,32] name="d"
  body[1]: VariableDeclaration[34,82] kind="const"
    declarations: VariableDeclarator[40,81]
      id: Identifier[40,46] name="nested"
      init: ConditionalExpression[49,81]
        test: Identifier[49,50] name="a"
        consequent: ConditionalExpression[53,72]
          test: Identifier[53,54] name="b"
          consequent: TSTypeAssertion[57,63]
            typeAnnotation: TSTypeReference[58,59]
              typeName: Identifier[58,59] name="T"
            expression: Identifier[61,62] name="c"
          alternate: TSTypeAssertion[66,72]
            typeAnnotation: TSTypeReference[67,68]
              typeName: Identifier[67,68] name="U"
            expression: Identifier[70,71] name="d"
        alternate: ArrowFunctionExpression[75,81] expression
          params: Identifier[75,76] name="e"
          body: Identifier[80,81] name="f"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const call = a ? <T>b : (c) => d;
const nested = a ? b ? <T>c : <U>d : (e) => f;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const call=a?<T>b:(c)=>d;const nested=a?b?<T>c:<U>d:(e)=>f;
```
