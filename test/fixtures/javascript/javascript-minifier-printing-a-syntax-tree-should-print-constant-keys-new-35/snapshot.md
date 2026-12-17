## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,13] ([13,14] this[14,18] )[18,19] }[19,20] )[20,21] ([21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: CallExpression[0,23]
      callee: FunctionExpression[1,20]
        body: BlockStatement[11,20]
          body: ExpressionStatement[12,19]
            expression: CallExpression[12,19]
              callee: Identifier[12,13] name="g"
              arguments: ThisExpression[14,18]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    g(this);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){g(this)})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
!function(){g(this)}();
```

## prints {"mode":"copy"}: code

```
(function(){g(this)})()
```
