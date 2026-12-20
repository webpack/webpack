## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] }[14,15] name[16,20] string[21,29|22,28]="./next" ;[29,30] export[31,37] {[38,39] name[40,44] }[45,46] ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers: ImportSpecifier[9,13]
      imported: Identifier[9,13] name="next"
      local: Identifier[9,13] name="next"
    source: Literal[21,29] value="./next" raw="'./next'"
  body[1]: ExportNamedDeclaration[31,47]
    specifiers: ExportSpecifier[40,44]
      local: Identifier[40,44] name="next"
      exported: Identifier[40,44] name="next"
```

## prints {"mode":"beautify"}: code

```
import { next } from "./next";
export { next };
```

## prints {"mode":"minify"}: code

```
import{next}from"./next";export{next};
```

## prints {"mode":"copy"}: code

```
import { next } from './next'; export { next };
```
