## tokenizes: tokens

```
([5,6] class[6,11] name[12,19] extends[20,27] name[28,32] {[33,34] name[40,51] ([51,52] )[52,53] {[54,55] }[61,62] }[67,68] )[68,69] ;[69,70] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[5,70]
    expression: ClassExpression[6,68]
      id: Identifier[12,19] name="Derived"
      superClass: Identifier[28,32] name="Base"
      body: ClassBody[33,68]
        body: MethodDefinition[40,62] kind="constructor"
          key: Identifier[40,51] name="constructor"
          value: FunctionExpression[51,62]
            body: BlockStatement[54,62]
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

				(class Derived extends Base {
					constructor() {
					}
				});
			
```
