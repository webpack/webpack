## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,31]="${import(\"./nope\")}" `[31,32] ;[32,33] import[34,40] string[41,46|42,45]="./a" ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,32]
        quasis: TemplateElement[11,31] value={"raw":"\\${import(\"./nope\")}","cooked":"${import(\"./nope\")}"} tail
  body[1]: ImportDeclaration[34,47]
    source: Literal[41,46] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `\${import("./nope")}`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`\${import("./nope")}`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `\${import("./nope")}`; import "./a";
```
