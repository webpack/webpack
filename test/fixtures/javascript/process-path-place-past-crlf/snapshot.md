## tokenizes: tokens

```
name[0,1] ;[1,2] name[4,5] ([5,6] )[6,7] ;[7,8] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="x"
  body[1]: ExpressionStatement[4,8]
    expression: CallExpression[4,7]
      callee: Identifier[4,5] name="y"
```

## prints {"mode":"beautify"}: code

```
x;
y();
```

## prints {"mode":"minify"}: code

```
x;y();
```

## prints {"mode":"minify","visit":{"fixture":"callPlace"}}: visits

```
2,0,2,3
```

## prints {"mode":"minify","visit":{"fixture":"callPlace"}}: code

```
x;y();
```

## prints {"mode":"copy"}: code

```
"x;\r\ny();\r\n"
```
