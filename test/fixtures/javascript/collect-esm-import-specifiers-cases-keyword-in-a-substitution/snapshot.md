## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,12] ${[12,14] import[14,20] ([20,21] string[21,26|22,25]="./a" )[26,27] }[27,28] template[28,29] `[29,30] ;[30,31] import[32,38] string[39,44|40,43]="./b" ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="const"
    declarations: VariableDeclarator[6,30]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,30]
        quasis[0]: TemplateElement[11,12] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[28,29] value={"raw":"y","cooked":"y"} tail
        expressions: ImportExpression[14,27]
          source: Literal[21,26] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[32,45]
    source: Literal[39,44] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
const s = `x${import("./a")}y`;
import "./b";
```

## prints {"mode":"minify"}: code

```
const s=`x${import("./a")}y`;import"./b";
```

## prints {"mode":"copy"}: code

```
const s = `x${import("./a")}y`; import "./b";
```
