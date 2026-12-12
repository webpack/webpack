## tokenizes: tokens

```
comment[0,20|2,20|0,2]// name[21,28] ([28,29] string[29,34|30,33]="./a" )[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[21,36]
    expression: CallExpression[21,35]
      callee: Identifier[21,28] name="require"
      arguments: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
```

## prints {"mode":"copy"}: code

```
// require("./nope")
require("./a");
```
