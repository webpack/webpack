## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] `[13,14] template[14,14] ${[14,16] import[16,22] ([22,23] string[23,28|24,27]="./a" )[28,29] }[29,30] template[30,30] `[30,31] }[31,32] template[32,48] `[48,49] ;[49,50] import[51,57] string[58,63|59,62]="./b" ;[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: VariableDeclaration[0,50] kind="const"
    declarations: VariableDeclarator[6,49]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,49]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[32,48] value={"raw":"import(\"./nope\")","cooked":"import(\"./nope\")"} tail
        expressions: TemplateLiteral[13,31]
          quasis[0]: TemplateElement[14,14] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[30,30] value={"raw":"","cooked":""} tail
          expressions: ImportExpression[16,29]
            source: Literal[23,28] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[51,64]
    source: Literal[58,63] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
const s = `${`${import("./a")}`}import("./nope")`;
import "./b";
```

## prints {"mode":"minify"}: code

```
const s=`${`${import("./a")}`}import("./nope")`;import"./b";
```

## prints {"mode":"copy"}: code

```
const s = `${`${import("./a")}`}import("./nope")`; import "./b";
```
