## tokenizes: tokens

```
name[0,7] [[7,8] name[8,9] ][9,10] ([10,11] num[11,12] )[12,13] ;[13,14] name[14,15] .[15,16] name[16,23] .[23,24] name[24,27] ([27,28] num[28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: MemberExpression[0,10] computed
        object: Identifier[0,7] name="console"
        property: Identifier[8,9] name="m"
      arguments: Literal[11,12] value=1 raw="1"
  body[1]: ExpressionStatement[14,31]
    expression: CallExpression[14,30]
      callee: MemberExpression[14,27]
        object: MemberExpression[14,23]
          object: Identifier[14,15] name="c"
          property: Identifier[16,23] name="console"
        property: Identifier[24,27] name="log"
      arguments: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console[m](1);
c.console.log(1);
```

## prints {"mode":"minify"}: code

```
console[m](1);c.console.log(1);
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
console[m](1),c.console.log(1);
```

## prints {"mode":"copy"}: code

```
console[m](1);c.console.log(1);
```
