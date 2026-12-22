## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] name[25,34] ;[34,35] }[40,41] ([41,42] )[42,43] )[43,44] ;[44,45] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[5,45]
    expression: CallExpression[6,43]
      callee: FunctionExpression[6,41]
        body: BlockStatement[18,41]
          body: ExpressionStatement[25,35]
            expression: Identifier[25,34] name="arguments"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    arguments;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){arguments})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					arguments;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments <- 25#2
```
