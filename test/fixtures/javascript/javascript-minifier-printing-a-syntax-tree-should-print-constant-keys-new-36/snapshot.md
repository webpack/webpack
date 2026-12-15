## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,13] ([13,14] name[14,23] )[23,24] }[24,25] )[25,26] ([26,27] )[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: CallExpression[0,28]
      callee: FunctionExpression[1,25]
        body: BlockStatement[11,25]
          body: ExpressionStatement[12,24]
            expression: CallExpression[12,24]
              callee: Identifier[12,13] name="g"
              arguments: Identifier[14,23] name="arguments"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    g(arguments);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){g(arguments)})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
(function(){g(arguments)})();
```

## prints {"mode":"copy"}: code

```
(function(){g(arguments)})()
```
