## tokenizes: tokens

```
name[0,7] ([7,8] string[8,13|9,12]="./a" )[13,14] ;[14,15] const[16,21] name[22,23] =[24,25] string[26,32|27,31]="b\tc" ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,7] name="require"
      arguments: Literal[8,13] value="./a" raw="\"./a\""
  body[1]: VariableDeclaration[16,33] kind="const"
    declarations: VariableDeclarator[22,32]
      id: Identifier[22,23] name="s"
      init: Literal[26,32] value="b\tc" raw="\"b\\tc\""
```

## prints {"mode":"beautify"}: code

```
require("./a");
const s = "b\tc";
```

## prints {"mode":"minify"}: code

```
require("./a");const s="b\tc";
```

## prints {"mode":"copy"}: code

```
require("./a"); const s = "b\tc";
```
