## parses: tree

```
Program[0,44] sourceType="module"
  body: VariableDeclaration[0,43] kind="const"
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
```
