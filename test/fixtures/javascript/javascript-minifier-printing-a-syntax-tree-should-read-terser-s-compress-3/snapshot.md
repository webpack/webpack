## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,13] ([13,14] )[14,15] )[15,16] ;[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,15]
        callee: Identifier[12,13] name="f"
  body[1]: ExpressionStatement[17,21]
    expression: CallExpression[17,20]
      callee: Identifier[17,18] name="g"
```

## prints {"mode":"beautify"}: code

```
console.log(f());
g();
```

## prints {"mode":"minify"}: code

```
console.log(f());g();
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
g();
```

## prints {"mode":"copy"}: code

```
console.log(f());g();
```
