## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,11] ${[11,13] name[13,14] /[15,16] num[17,18] }[18,19] template[19,20] `[20,21] ;[21,22] import[23,29] string[30,35|31,34]="./a" ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,7] name="s"
      init: TemplateLiteral[10,21]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[19,20] value={"raw":"\"","cooked":"\""} tail
        expressions: BinaryExpression[13,18] operator="/"
          left: Identifier[13,14] name="a"
          right: Literal[17,18] value=2 raw="2"
  body[1]: ImportDeclaration[23,36]
    source: Literal[30,35] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = `${a / 2}"`;
import "./a";
```

## prints {"mode":"minify"}: code

```
const s=`${a/2}"`;import"./a";
```

## prints {"mode":"copy"}: code

```
const s = `${a / 2}"`; import "./a";
```
