## tokenizes: tokens

```
name[0,7] comment[7,14|9,12|7,9]/* ([14,15] string[15,20|16,19]="./a" )[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: Identifier[0,7] name="require"
      arguments: Literal[15,20] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
```

## prints {"mode":"copy"}: code

```
require/* c */("./a");
```
