## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,12] ${[12,14] name[14,21] ([21,22] string[22,27|23,26]="./a" )[27,28] }[28,29] template[29,30] `[30,31] ;[31,32] name[33,40] ([40,41] string[41,46|42,45]="./b" )[46,47] ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="const"
    declarations: VariableDeclarator[6,31]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,31]
        quasis[0]: TemplateElement[11,12] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[29,30] value={"raw":"y","cooked":"y"} tail
        expressions: CallExpression[14,28]
          callee: Identifier[14,21] name="require"
          arguments: Literal[22,27] value="./a" raw="'./a'"
  body[1]: ExpressionStatement[33,48]
    expression: CallExpression[33,47]
      callee: Identifier[33,40] name="require"
      arguments: Literal[41,46] value="./b" raw="'./b'"
```

## prints {"mode":"beautify"}: code

```
const s = `x${require("./a")}y`;
require("./b");
```

## prints {"mode":"minify"}: code

```
const s=`x${require("./a")}y`;require("./b");
```

## prints {"mode":"copy"}: code

```
const s = `x${require('./a')}y`; require('./b');
```
