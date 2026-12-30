## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] ([18,19] name[19,24] )[24,25] =>[26,28] name[29,34] ;[34,35] name[36,45] ([45,46] string[46,51|47,50]="./a" )[51,52] ;[52,53] name[54,61] ([61,62] string[62,67|63,66]="./b" )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,15] name="𠮷require"
      init: ArrowFunctionExpression[18,34] expression
        params: Identifier[19,24] name="value"
        body: Identifier[29,34] name="value"
  body[1]: ExpressionStatement[36,53]
    expression: CallExpression[36,52]
      callee: Identifier[36,45] name="𠮷require"
      arguments: Literal[46,51] value="./a" raw="\"./a\""
  body[2]: ExpressionStatement[54,69]
    expression: CallExpression[54,68]
      callee: Identifier[54,61] name="require"
      arguments: Literal[62,67] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
const 𠮷require = (value) => value;
𠮷require("./a");
require("./b");
```

## prints {"mode":"minify"}: code

```
const 𠮷require=value=>value;𠮷require("./a");require("./b");
```

## prints {"mode":"copy"}: code

```
const 𠮷require = (value) => value;
𠮷require("./a");
require("./b");

```
