## tokenizes: tokens

```
([5,6] {[6,7] name[13,24] ([24,25] )[25,26] {[27,28] }[34,35] }[40,41] )[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[5,42]
    expression: ObjectExpression[6,41]
      properties: Property[13,35] method kind="init"
        key: Identifier[13,24] name="constructor"
        value: FunctionExpression[24,35]
          body: BlockStatement[27,35]
```

## prints {"mode":"beautify"}: code

```
(
  {
    constructor() {}
  }
);
```

## prints {"mode":"minify"}: code

```
({constructor(){}});
```

## prints {"mode":"copy"}: code

```

				({
					constructor() {
					}
				})
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@24
      arguments
```
