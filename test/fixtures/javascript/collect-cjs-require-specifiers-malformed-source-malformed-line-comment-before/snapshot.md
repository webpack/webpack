## tokenizes: tokens

```
name[0,7] comment[8,12|10,12|8,10]// ([13,14] string[14,19|15,18]="./a" )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: Identifier[0,7] name="require"
      arguments: Literal[14,19] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
```

## prints {"mode":"copy"}: code

```
require // c
("./a");
```
