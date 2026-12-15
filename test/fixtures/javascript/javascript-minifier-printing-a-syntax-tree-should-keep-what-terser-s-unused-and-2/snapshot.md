## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,11] )[11,12] {[12,13] name[13,14] ([14,15] name[15,16] )[16,17] }[17,18] )[18,19] ([19,20] num[20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,22]
      callee: FunctionExpression[1,18]
        params: Identifier[10,11] name="a"
        body: BlockStatement[12,18]
          body: ExpressionStatement[13,17]
            expression: CallExpression[13,17]
              callee: Identifier[13,14] name="g"
              arguments: Identifier[15,16] name="a"
      arguments: Literal[20,21] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function(a) {
    g(a);
  }
)(1);
```

## prints {"mode":"minify"}: code

```
(function(a){g(a)})(1);
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false}: code

```
(function(a){g(a)})(1);
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
g(1);
```

## prints {"mode":"copy"}: code

```
(function(a){g(a)})(1)
```
