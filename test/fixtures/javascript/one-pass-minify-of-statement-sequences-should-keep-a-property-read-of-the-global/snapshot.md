## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] num[12,13] )[13,14] ;[14,15] name[15,24] .[24,25] name[25,26] ;[26,27] name[27,34] .[34,35] name[35,38] ([38,39] num[39,40] )[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: Literal[12,13] value=1 raw="1"
  body[1]: ExpressionStatement[15,27]
    expression: MemberExpression[15,26]
      object: Identifier[15,24] name="undefined"
      property: Identifier[25,26] name="a"
  body[2]: ExpressionStatement[27,41]
    expression: CallExpression[27,41]
      callee: MemberExpression[27,38]
        object: Identifier[27,34] name="console"
        property: Identifier[35,38] name="log"
      arguments: Literal[39,40] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
console.log(1);
undefined.a;
console.log(2);
```

## prints {"mode":"minify"}: code

```
console.log(1);undefined.a;console.log(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1),(void 0).a,console.log(2);
```

## prints {"mode":"copy"}: code

```
console.log(1);undefined.a;console.log(2)
```
