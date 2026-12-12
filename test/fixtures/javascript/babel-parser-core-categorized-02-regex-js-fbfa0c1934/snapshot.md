## tokenizes: tokens

```
([0,1] function[1,9] name[10,13] ([13,14] )[14,15] {[16,17] }[17,18] /[19,20] num[20,22] /[22,23] name[23,24] )[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: BinaryExpression[1,24] operator="/"
      left: BinaryExpression[1,22] operator="/"
        left: FunctionExpression[1,18]
          id: Identifier[10,13] name="foo"
          body: BlockStatement[16,18]
        right: Literal[20,22] value=42 raw="42"
      right: Identifier[23,24] name="i"
```

## prints {"mode":"beautify"}: code

```
(function foo() {}) / 42 / i;
```

## prints {"mode":"minify"}: code

```
(function foo(){})/42/i;
```

## prints {"mode":"copy"}: code

```
(function foo() {} /42/i)

```
