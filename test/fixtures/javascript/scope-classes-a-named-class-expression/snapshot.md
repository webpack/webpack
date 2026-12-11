## tokenizes: tokens

```
([0,1] class[1,6] name[7,14] extends[15,22] name[23,27] {[28,29] name[30,41] ([41,42] )[42,43] {[44,45] }[45,46] }[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: ClassExpression[1,48]
      id: Identifier[7,14] name="Derived"
      superClass: Identifier[23,27] name="Base"
      body: ClassBody[28,48]
        body: MethodDefinition[30,46] kind="constructor"
          key: Identifier[30,41] name="constructor"
          value: FunctionExpression[41,46]
            body: BlockStatement[44,46]
```

## prints {"mode":"beautify"}: code

```
(
  class Derived extends Base {
    constructor() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class Derived extends Base{constructor(){}});
```

## prints {"mode":"copy"}: code

```
(class Derived extends Base { constructor() {} });
```
