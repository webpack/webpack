## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,21] ;[21,22] name[23,26] ([26,27] name[27,30] )[30,31] ,[31,32] name[33,36] ([36,37] name[37,40] )[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,9] name="foo"
      init: Identifier[12,21] name="undefined"
  body[1]: ExpressionStatement[23,41]
    expression: SequenceExpression[23,41]
      expressions[0]: CallExpression[23,31]
        callee: Identifier[23,26] name="log"
        arguments: Identifier[27,30] name="foo"
      expressions[1]: CallExpression[33,41]
        callee: Identifier[33,36] name="log"
        arguments: Identifier[37,40] name="foo"
```

## prints {"mode":"beautify"}: code

```
const foo = undefined;
log(foo), log(foo);
```

## prints {"mode":"minify"}: code

```
const foo=undefined;log(foo),log(foo);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
const foo=void 0;log(void 0),log(void 0);
```

## prints {"mode":"copy"}: code

```
const foo = undefined; log(foo), log(foo)

```
