## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,21|19,20]="m" ;[21,22] name[23,26] name[27,28] ;[28,29] export[30,36] {[37,38] name[39,40] }[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ImportDeclaration[0,22]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="x"
      local: Identifier[9,10] name="x"
    source: Literal[18,21] value="m" raw="\"m\""
  body[1]: VariableDeclaration[23,29] kind="let"
    declarations: VariableDeclarator[27,28]
      id: Identifier[27,28] name="y"
  body[2]: ExportNamedDeclaration[30,43]
    specifiers: ExportSpecifier[39,40]
      local: Identifier[39,40] name="y"
      exported: Identifier[39,40] name="y"
```

## prints {"mode":"beautify"}: code

```
import { x } from "m";
let y;
export { y };
```

## prints {"mode":"minify"}: code

```
import{x}from"m";let y;export{y};
```

## prints {"mode":"copy"}: code

```
import { x } from "m"; let y; export { y };
```
