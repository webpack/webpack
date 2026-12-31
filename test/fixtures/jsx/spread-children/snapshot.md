## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="const"
    declarations: VariableDeclarator[6,42]
      id: Identifier[6,12] name="spread"
      init: JSXElement[15,42]
        openingElement: JSXOpeningElement[15,18]
          name: JSXIdentifier[16,17] name="a"
        children[0]: JSXSpreadChild[18,24]
          expression: Identifier[22,23] name="b"
        children[1]: JSXSpreadChild[24,38]
          expression: ArrayExpression[29,36]
            elements: JSXElement[30,35]
              openingElement: JSXOpeningElement[30,35] selfClosing
                name: JSXIdentifier[31,32] name="c"
        closingElement: JSXClosingElement[38,42]
          name: JSXIdentifier[40,41] name="a"
  body[1]: VariableDeclaration[44,80] kind="const"
    declarations: VariableDeclarator[50,79]
      id: Identifier[50,58] name="sequence"
      init: JSXElement[61,79]
        openingElement: JSXOpeningElement[61,64]
          name: JSXIdentifier[62,63] name="a"
        children: JSXSpreadChild[64,75]
          expression: SequenceExpression[69,73]
            expressions[0]: Identifier[69,70] name="b"
            expressions[1]: Identifier[72,73] name="c"
        closingElement: JSXClosingElement[75,79]
          name: JSXIdentifier[77,78] name="a"
```

## prints {"mode":"beautify"}: code

```
const spread = (
  <a>
    {...b}
    {...[<c />]}
  </a>
);
const sequence = <a>{...(b, c)}</a>;
```

## prints {"mode":"minify"}: code

```
const spread=<a>{...b}{...[<c/>]}</a>;const sequence=<a>{...(b,c)}</a>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: React has no spread children (1:18)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: React has no spread children (1:18)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: React has no spread children (1:18)
```
