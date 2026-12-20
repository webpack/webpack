## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] name[12,13] name[14,16] name[17,18] }[19,20] name[21,25] string[26,29|27,28]="m" ;[29,30] export[31,37] {[38,39] name[40,41] name[42,44] name[45,46] }[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers[0]: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    specifiers[1]: ImportSpecifier[12,18]
      imported: Identifier[12,13] name="b"
      local: Identifier[17,18] name="c"
    source: Literal[26,29] value="m" raw="'m'"
  body[1]: ExportNamedDeclaration[31,49]
    specifiers: ExportSpecifier[40,46]
      local: Identifier[40,41] name="c"
      exported: Identifier[45,46] name="d"
```

## prints {"mode":"beautify"}: code

```
import { a, b as c } from "m";
export { c as d };
```

## prints {"mode":"minify"}: code

```
import{a,b as c}from"m";export{c as d};
```

## prints {"mode":"copy"}: code

```
import { a, b as c } from 'm'; export { c as d };
```
