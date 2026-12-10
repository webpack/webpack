## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] `[13,14] template[14,14] ${[14,16] import[16,22] ([22,23] string[23,28|24,27]="./a" )[28,29] }[29,30] template[30,30] `[30,31] }[31,32] template[32,32] `[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,33]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[32,32] value={"raw":"","cooked":""} tail
        expressions: TemplateLiteral[13,31]
          quasis[0]: TemplateElement[14,14] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[30,30] value={"raw":"","cooked":""} tail
          expressions: ImportExpression[16,29]
            source: Literal[23,28] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `${`${import("./a")}`}`;
```

## prints {"mode":"minify"}: code

```
const s=`${`${import("./a")}`}`;
```
