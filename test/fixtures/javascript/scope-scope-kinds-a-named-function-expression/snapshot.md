## tokenizes: tokens

```
([0,1] function[1,9] name[10,13] ([13,14] )[14,15] {[16,17] return[18,24] name[25,28] ;[28,29] }[30,31] )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: FunctionExpression[1,31]
      id: Identifier[10,13] name="foo"
      body: BlockStatement[16,31]
        body: ReturnStatement[18,29]
          argument: Identifier[25,28] name="foo"
```

## prints {"mode":"beautify"}: code

```
(
  function foo() {
    return foo;
  }
);
```

## prints {"mode":"minify"}: code

```
(function foo(){return foo});
```

## prints {"mode":"copy"}: code

```
(function foo() { return foo; });
```
