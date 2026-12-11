## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] name[3,4] +/-[4,5] num[5,6] )[6,7] +/-[7,8] num[8,9] )[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: CallExpression[0,10]
      callee: Identifier[0,1] name="f"
      arguments: BinaryExpression[2,9] operator="+"
        left: BinaryExpression[3,6] operator="-"
          left: Identifier[3,4] name="x"
          right: Literal[5,6] value=4 raw="4"
        right: Literal[8,9] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f(x - 4 + 1);
```

## prints {"mode":"minify"}: code

```
f(x-4+1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(x-4+1);
```

## prints {"mode":"copy"}: code

```
f((x-4)+1);

```
