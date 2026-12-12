## tokenizes: tokens

```
([0,1] function[1,9] name[10,13] ([13,14] )[14,15] {[16,17] var[18,21] name[22,25] ;[25,26] return[27,33] name[34,37] ;[37,38] }[39,40] )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: FunctionExpression[1,40]
      id: Identifier[10,13] name="foo"
      body: BlockStatement[16,40]
        body[0]: VariableDeclaration[18,26] kind="var"
          declarations: VariableDeclarator[22,25]
            id: Identifier[22,25] name="foo"
        body[1]: ReturnStatement[27,38]
          argument: Identifier[34,37] name="foo"
```

## prints {"mode":"beautify"}: code

```
(
  function foo() {
    var foo;
    return foo;
  }
);
```

## prints {"mode":"minify"}: code

```
(function foo(){var foo;return foo});
```

## prints {"mode":"copy"}: code

```
(function foo() { var foo; return foo; });
```
