## tokenizes: tokens

```
regexp[0,23|1,22]=/require\("\.\/nope"\)/ ;[23,24] name[25,32] ([32,33] string[33,38|34,37]="./a" )[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: Literal[0,23] raw="/require\\(\"\\.\\/nope\"\\)/"
  body[1]: ExpressionStatement[25,40]
    expression: CallExpression[25,39]
      callee: Identifier[25,32] name="require"
      arguments: Literal[33,38] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
/require\("\.\/nope"\)/;
require("./a");
```

## prints {"mode":"minify"}: code

```
/require\("\.\/nope"\)/;require("./a");
```
