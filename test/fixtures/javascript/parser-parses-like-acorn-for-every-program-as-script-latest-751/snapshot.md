## tokenizes: tokens

```
name[0,1] comment[2,9|4,7|2,4]/* name[10,11] ;[11,12] name[13,14] comment[15,22|17,20|15,17]/* name[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="x"
  body[1]: ExpressionStatement[10,12]
    expression: Identifier[10,11] name="y"
  body[2]: ExpressionStatement[13,14]
    expression: Identifier[13,14] name="x"
  body[3]: ExpressionStatement[23,24]
    expression: Identifier[23,24] name="y"
```

## prints {"mode":"beautify"}: code

```
x;
y;
x;
y;
```

## prints {"mode":"minify"}: code

```
x;y;x;y;
```

## prints {"mode":"copy"}: code

```
"x /* a */\ry; x /* a */\ry"
```
