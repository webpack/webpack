## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,12] `[12,13] /[14,15] num[16,17] ;[17,18] const[19,24] name[25,26] =[27,28] string[29,32|30,31]="/" ;[32,33] import[34,40] string[41,46|42,45]="./a" ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,17] operator="/"
        left: TemplateLiteral[10,13]
          quasis: TemplateElement[11,12] value={"raw":"1","cooked":"1"} tail
        right: Literal[16,17] value=2 raw="2"
  body[1]: VariableDeclaration[19,33] kind="const"
    declarations: VariableDeclarator[25,32]
      id: Identifier[25,26] name="y"
      init: Literal[29,32] value="/" raw="\"/\""
  body[2]: ImportDeclaration[34,47]
    source: Literal[41,46] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const x = `1` / 2;
const y = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
const x=`1`/2;const y="/";import"./a";
```

## prints {"mode":"copy"}: code

```
const x = `1` / 2; const y = "/"; import "./a";
```
