## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,15] )[15,16] {[16,17] name[17,18] ([18,19] name[19,24] )[24,25] }[25,26] )[26,27] ([27,28] name[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: CallExpression[0,30]
      callee: FunctionExpression[1,26]
        params: Identifier[10,15] name="DEBUG"
        body: BlockStatement[16,26]
          body: ExpressionStatement[17,25]
            expression: CallExpression[17,25]
              callee: Identifier[17,18] name="g"
              arguments: Identifier[19,24] name="DEBUG"
      arguments: Identifier[28,29] name="h"
```

## prints {"mode":"beautify"}: code

```
(
  function (DEBUG) {
    g(DEBUG);
  }
)(h);
```

## prints {"mode":"minify"}: code

```
(function(DEBUG){g(DEBUG)})(h);
```

## prints {"mode":"minify","compress":{"global_defs":{"DEBUG":false,"VERSION":"1.2","@code":"x","O":{}}},"mangle":false}: code

```
!function(DEBUG){g(DEBUG)}(h);
```

## prints {"mode":"copy"}: code

```
(function(DEBUG){g(DEBUG)})(h)
```
