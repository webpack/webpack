## tokenizes: tokens

```
name[0,7] ([7,8] string[8,13|9,12]="./a" )[13,14] ;[14,15] comment[16,27|18,27|16,18]// end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,13] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
```

## prints {"mode":"copy"}: code

```
require("./a"); // trailing
```
