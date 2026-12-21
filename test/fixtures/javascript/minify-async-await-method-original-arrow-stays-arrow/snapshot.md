## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] name[13,18] ([19,20] )[20,21] =>[22,24] name[25,30] name[31,32] ([32,33] )[33,34] )[34,35] ([35,36] )[36,37] )[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[0,38]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,37]
        callee: ArrowFunctionExpression[13,34] expression async
          body: AwaitExpression[25,34]
            argument: CallExpression[31,34]
              callee: Identifier[31,32] name="x"
```

## prints {"mode":"beautify"}: code

```
console.log((async () => await x())());
```

## prints {"mode":"minify"}: code

```
console.log((async()=>await x())());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
console.log((async()=>await x())());
```

## prints {"mode":"copy"}: code

```
console.log((async () => await x())());

```
