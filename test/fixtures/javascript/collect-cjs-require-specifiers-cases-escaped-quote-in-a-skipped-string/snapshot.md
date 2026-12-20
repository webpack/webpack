## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] string[10,32|11,31]="a\"require('./nope')" ;[32,33] name[34,41] ([41,42] string[42,47|43,46]="./a" )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,7] name="s"
      init: Literal[10,32] value="a\"require('./nope')" raw="\"a\\\"require('./nope')\""
  body[1]: ExpressionStatement[34,49]
    expression: CallExpression[34,48]
      callee: Identifier[34,41] name="require"
      arguments: Literal[42,47] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = "a\"require('./nope')";
require("./a");
```

## prints {"mode":"minify"}: code

```
const s="a\"require('./nope')";require("./a");
```

## prints {"mode":"copy"}: code

```
const s = "a\"require('./nope')"; require("./a");
```
