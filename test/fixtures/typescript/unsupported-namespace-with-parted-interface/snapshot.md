## blanks: errors

```
error[0,9]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,43] sourceType="module"
  body: TSModuleDeclaration[0,42] kind="namespace"
    id: Identifier[10,16] name="Values"
    body: TSModuleBlock[17,42]
      body[0]: ExpressionStatement[20,29]
        expression: Identifier[20,29] name="interface"
      body[1]: ExpressionStatement[31,36]
        expression: Identifier[31,36] name="Shape"
      body[2]: BlockStatement[38,40]
```

## writes TypeScript's nodes: errors

```
warning[20,29]:unexpected-reserved-word
```
