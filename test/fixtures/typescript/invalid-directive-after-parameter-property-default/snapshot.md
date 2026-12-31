## blanks: errors

```
error[23,29]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,60] sourceType="module"
  body: ClassDeclaration[0,59]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,59]
      body: MethodDefinition[11,57] kind="constructor"
        key: Identifier[11,22] name="constructor"
        value: FunctionExpression[22,57]
          params: TSParameterProperty[23,35] accessibility="public"
            parameter: AssignmentPattern[30,35]
              left: Identifier[30,31] name="a"
              right: Literal[34,35] value=1 raw="1"
          body: BlockStatement[37,57]
            body: ExpressionStatement[41,54] directive="use strict"
              expression: Literal[41,53] value="use strict" raw="\"use strict\""
```

## writes TypeScript's nodes: errors

```
warning[22,23]:illegal-language-mode-directive
```
