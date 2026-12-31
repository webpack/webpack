## parses: tree

```
Program[0,53] sourceType="module"
  body: VariableDeclaration[0,52] kind="const"
    declarations: VariableDeclarator[6,51]
      id: Identifier[6,7] name="a"
      init: JSXElement[10,51]
        openingElement: JSXOpeningElement[10,26]
          name: JSXIdentifier[11,12] name="b"
          attributes[0]: JSXAttribute[13,18]
            name: JSXIdentifier[13,14] name="c"
            value: Literal[15,18] value="d" raw="\"d\""
          attributes[1]: JSXSpreadAttribute[19,25]
            argument: Identifier[23,24] name="e"
        children[0]: JSXText[26,31] value="text " raw="text "
        children[1]: JSXExpressionContainer[31,34]
          expression: Identifier[32,33] name="f"
        children[2]: JSXExpressionContainer[34,36]
          expression: JSXEmptyExpression[35,35]
        children[3]: JSXSpreadChild[36,42]
          expression: Identifier[40,41] name="g"
        children[4]: JSXElement[42,47]
          openingElement: JSXOpeningElement[42,47] selfClosing
            name: JSXIdentifier[43,44] name="h"
        closingElement: JSXClosingElement[47,51]
          name: JSXIdentifier[49,50] name="b"
```

## prints {"mode":"beautify"}: code

```
const a = (
  <b c="d" {...e}>
    text {f}
    {}
    {...g}
    <h />
  </b>
);
```

## prints {"mode":"minify"}: code

```
const a=<b c="d"{...e}>text {f}{}{...g}<h/></b>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: React has no spread children (1:36)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: React has no spread children (1:36)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: React has no spread children (1:36)
```
