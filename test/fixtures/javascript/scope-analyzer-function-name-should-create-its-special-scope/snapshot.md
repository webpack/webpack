## tokenizes: tokens

```
([5,6] function[6,14] name[15,19] ([19,20] )[20,21] {[22,23] }[28,29] ([29,30] )[30,31] )[31,32] ;[32,33] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[5,33]
    expression: CallExpression[6,31]
      callee: FunctionExpression[6,29]
        id: Identifier[15,19] name="name"
        body: BlockStatement[22,29]
```

## prints {"mode":"beautify"}: code

```
(function name() {})();
```

## prints {"mode":"minify"}: code

```
(function name(){})();
```

## prints {"mode":"copy"}: code

```

				(function name() {
				}());
			
```
