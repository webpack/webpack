## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] num[9,11]=2n ,[11,12] num[13,15]=3n )[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="pow"
      arguments[0]: Literal[9,11] value=2n raw="2n"
      arguments[1]: Literal[13,15] value=3n raw="3n"
```

## prints {"mode":"beautify"}: code

```
Math.pow(2n, 3n);
```

## prints {"mode":"minify"}: code

```
Math.pow(2n,3n);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
+2n;
```

## prints {"mode":"copy"}: code

```
Math.pow(2n, 3n);

```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
Math.pow(2n,3n);
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false,"ecma":2020}: code

```
Math.pow(2n,3n);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false,"ecma":2020}: code

```
Math.pow(2n,3n);
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"ecma":2020}: code

```
Math.pow(2n,3n);
```
