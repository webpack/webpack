## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] const[14,19] name[20,21] =[22,23] num[24,25] ;[25,26] import[27,33] string[34,39|35,38]="./b" ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
  body[1]: VariableDeclaration[14,26] kind="const"
    declarations: VariableDeclarator[20,25]
      id: Identifier[20,21] name="a"
      init: Literal[24,25] value=1 raw="1"
  body[2]: ImportDeclaration[27,40]
    source: Literal[34,39] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
export { a };
const a = 1;
import "./b";
```

## prints {"mode":"minify"}: code

```
export{a};const a=1;import"./b";
```

## prints {"mode":"copy"}: code

```
export { a }; const a = 1; import "./b";
```
