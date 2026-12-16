## tokenizes: tokens

```
name[0,1] ([1,2] new[2,5] ([6,7] new[7,10] name[11,16] ([16,17] )[17,18] )[18,19] ([19,20] num[20,21] )[21,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: Identifier[0,1] name="f"
      arguments: NewExpression[2,22]
        callee: NewExpression[7,18]
          callee: Identifier[11,16] name="Error"
        arguments: Literal[20,21] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f(new (new Error())(1));
```

## prints {"mode":"minify"}: code

```
f(new(new Error)(1));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
f(new(Error())(1));
```

## prints {"mode":"copy"}: code

```
f(new (new Error())(1));
```
