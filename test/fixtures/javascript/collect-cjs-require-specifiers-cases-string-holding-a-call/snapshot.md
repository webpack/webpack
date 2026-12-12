## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] string[10,29|11,28]="require('./nope')" ;[29,30] name[31,38] ([38,39] string[39,44|40,43]="./a" )[44,45] ;[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[6,29]
      id: Identifier[6,7] name="s"
      init: Literal[10,29] value="require('./nope')" raw="\"require('./nope')\""
  body[1]: ExpressionStatement[31,46]
    expression: CallExpression[31,45]
      callee: Identifier[31,38] name="require"
      arguments: Literal[39,44] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = "require('./nope')";
require("./a");
```

## prints {"mode":"minify"}: code

```
const s="require('./nope')";require("./a");
```

## prints {"mode":"copy"}: code

```
const s = "require('./nope')"; require("./a");
```
