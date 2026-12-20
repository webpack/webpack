## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] import[14,20] {[21,22] name[23,24] }[25,26] name[27,31] string[32,35|33,34]="x" ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
  body[1]: ImportDeclaration[14,36]
    specifiers: ImportSpecifier[23,24]
      imported: Identifier[23,24] name="a"
      local: Identifier[23,24] name="a"
    source: Literal[32,35] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export { a };
import { a } from "x";
```

## prints {"mode":"minify"}: code

```
export{a};import{a}from"x";
```

## prints {"mode":"copy"}: code

```
export { a };
import { a } from "x";

```
