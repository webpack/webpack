## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,12] `[12,13] +/-[14,15] `[16,17] template[17,18] `[18,19] ;[19,20] import[21,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,7] name="s"
      init: BinaryExpression[10,19] operator="+"
        left: TemplateLiteral[10,13]
          quasis: TemplateElement[11,12] value={"raw":"a","cooked":"a"} tail
        right: TemplateLiteral[16,19]
          quasis: TemplateElement[17,18] value={"raw":"b","cooked":"b"} tail
  body[1]: ImportDeclaration[21,34]
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `a` + `b`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`a`+`b`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `a` + `b`; import "./a";
```
