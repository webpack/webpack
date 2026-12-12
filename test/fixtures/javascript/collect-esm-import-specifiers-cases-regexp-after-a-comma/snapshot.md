## tokenizes: tokens

```
name[0,1] ([1,2] num[2,3] ,[3,4] regexp[5,8|6,7]=/"/ )[8,9] ;[9,10] import[11,17] string[18,23|19,22]="./a" ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,1] name="f"
      arguments[0]: Literal[2,3] value=1 raw="1"
      arguments[1]: Literal[5,8] raw="/\"/"
  body[1]: ImportDeclaration[11,24]
    source: Literal[18,23] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
f(1, /"/);
import "./a";
```

## prints {"mode":"minify"}: code

```
f(1,/"/);import"./a";
```

## prints {"mode":"copy"}: code

```
f(1, /"/); import "./a";
```
