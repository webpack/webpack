## tokenizes: tokens

```
name[0,7] ([7,8] `[8,9] template[9,11] ${[11,13] name[13,14] }[14,15] template[15,15] `[15,16] )[16,17] ;[17,18] name[19,26] ([26,27] string[27,32|28,31]="./b" )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,7] name="require"
      arguments: TemplateLiteral[8,16]
        quasis[0]: TemplateElement[9,11] value={"raw":"./","cooked":"./"}
        quasis[1]: TemplateElement[15,15] value={"raw":"","cooked":""} tail
        expressions: Identifier[13,14] name="x"
  body[1]: ExpressionStatement[19,34]
    expression: CallExpression[19,33]
      callee: Identifier[19,26] name="require"
      arguments: Literal[27,32] value="./b" raw="'./b'"
```

## prints {"mode":"beautify"}: code

```
require(`./${x}`);
require("./b");
```

## prints {"mode":"minify"}: code

```
require(`./${x}`);require("./b");
```

## prints {"mode":"copy"}: code

```
require(`./${x}`); require('./b');
```
