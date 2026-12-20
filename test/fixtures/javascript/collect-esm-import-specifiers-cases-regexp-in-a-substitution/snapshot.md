## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] regexp[13,16|14,15]=/"/ .[16,17] name[17,23] }[23,24] template[24,24] `[24,25] ;[25,26] import[27,33] string[34,39|35,38]="./a" ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,25]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[24,24] value={"raw":"","cooked":""} tail
        expressions: MemberExpression[13,23]
          object: Literal[13,16] raw="/\"/"
          property: Identifier[17,23] name="source"
  body[1]: ImportDeclaration[27,40]
    source: Literal[34,39] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `${/"/.source}`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`${/"/.source}`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `${/"/.source}`; import "./a";
```
