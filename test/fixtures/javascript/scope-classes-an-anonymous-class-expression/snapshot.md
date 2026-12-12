## tokenizes: tokens

```
([0,1] class[1,6] extends[7,14] name[15,19] {[20,21] name[22,33] ([33,34] )[34,35] {[36,37] }[37,38] }[39,40] )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: ClassExpression[1,40]
      superClass: Identifier[15,19] name="Base"
      body: ClassBody[20,40]
        body: MethodDefinition[22,38] kind="constructor"
          key: Identifier[22,33] name="constructor"
          value: FunctionExpression[33,38]
            body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
(
  class extends Base {
    constructor() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class extends Base{constructor(){}});
```

## prints {"mode":"copy"}: code

```
(class extends Base { constructor() {} });
```
