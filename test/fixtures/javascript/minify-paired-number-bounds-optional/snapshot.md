## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ?.[11,13] ([13,14] name[14,20] .[20,21] name[21,30] )[30,31] ;[31,32] name[32,39] .[39,40] name[40,43] ?.[43,45] ([45,46] name[46,52] .[52,53] name[53,62] )[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ExpressionStatement[0,32]
    expression: ChainExpression[0,31]
      expression: CallExpression[0,31] optional
        callee: MemberExpression[0,11]
          object: Identifier[0,7] name="console"
          property: Identifier[8,11] name="log"
        arguments: MemberExpression[14,30]
          object: Identifier[14,20] name="Number"
          property: Identifier[21,30] name="MAX_VALUE"
  body[1]: ExpressionStatement[32,64]
    expression: ChainExpression[32,63]
      expression: CallExpression[32,63] optional
        callee: MemberExpression[32,43]
          object: Identifier[32,39] name="console"
          property: Identifier[40,43] name="log"
        arguments: MemberExpression[46,62]
          object: Identifier[46,52] name="Number"
          property: Identifier[53,62] name="MIN_VALUE"
```

## prints {"mode":"beautify"}: code

```
console.log?.(Number.MAX_VALUE);
console.log?.(Number.MIN_VALUE);
```

## prints {"mode":"minify"}: code

```
console.log?.(Number.MAX_VALUE);console.log?.(Number.MIN_VALUE);
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"ecma":2020}: code

```
console.log?.(Number.MAX_VALUE),console.log?.(5e-324);
```

## prints {"mode":"copy"}: code

```
console.log?.(Number.MAX_VALUE);console.log?.(Number.MIN_VALUE);

```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"ecma":2020,"format":{"comments":"all","ecma":2020}}: code

```
console.log?.(Number.MAX_VALUE),console.log?.(5e-324);
```
