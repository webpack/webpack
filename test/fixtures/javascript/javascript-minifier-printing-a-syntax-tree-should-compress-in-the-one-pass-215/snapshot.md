## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] +/-[3,4] string[4,7|5,6]="a" +/-[7,8] string[8,11|9,10]="b" +/-[11,12] num[12,13] )[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: CallExpression[0,14]
      callee: Identifier[0,1] name="f"
      arguments: BinaryExpression[2,13] operator="+"
        left: BinaryExpression[2,11] operator="+"
          left: BinaryExpression[2,7] operator="+"
            left: Identifier[2,3] name="x"
            right: Literal[4,7] value="a" raw="\"a\""
          right: Literal[8,11] value="b" raw="\"b\""
        right: Literal[12,13] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f(x + "a" + "b" + 1);
```

## prints {"mode":"minify"}: code

```
f(x+"a"+"b"+1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(x+"ab1");
```

## prints {"mode":"copy"}: code

```
f(x+"a"+"b"+1)
```
