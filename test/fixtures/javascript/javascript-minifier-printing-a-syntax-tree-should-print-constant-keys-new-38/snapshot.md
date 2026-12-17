## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,11] )[11,12] {[12,13] name[13,14] ([14,15] name[15,16] ,[16,17] name[17,18] ,[18,19] name[19,20] )[20,21] }[21,22] )[22,23] ([23,24] string[24,39|25,38]="a long string" )[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: CallExpression[0,40]
      callee: FunctionExpression[1,22]
        params: Identifier[10,11] name="a"
        body: BlockStatement[12,22]
          body: ExpressionStatement[13,21]
            expression: CallExpression[13,21]
              callee: Identifier[13,14] name="g"
              arguments[0]: Identifier[15,16] name="a"
              arguments[1]: Identifier[17,18] name="a"
              arguments[2]: Identifier[19,20] name="a"
      arguments: Literal[24,39] value="a long string" raw="\"a long string\""
```

## prints {"mode":"beautify"}: code

```
(
  function (a) {
    g(a, a, a);
  }
)("a long string");
```

## prints {"mode":"minify"}: code

```
(function(a){g(a,a,a)})("a long string");
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
!function(a){g(a,a,a)}("a long string");
```

## prints {"mode":"copy"}: code

```
(function(a){g(a,a,a)})("a long string")
```
