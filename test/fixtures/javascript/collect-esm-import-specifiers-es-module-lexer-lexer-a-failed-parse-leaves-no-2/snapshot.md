## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,21|19,20]="y" ;[21,22] export[23,29] {[30,31] name[32,33] }[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ImportDeclaration[0,22]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[18,21] value="y" raw="'y'"
  body[1]: ExportNamedDeclaration[23,36]
    specifiers: ExportSpecifier[32,33]
      local: Identifier[32,33] name="a"
      exported: Identifier[32,33] name="a"
```

## prints {"mode":"beautify"}: code

```
import { a } from "y";
export { a };
```

## prints {"mode":"minify"}: code

```
import{a}from"y";export{a};
```

## prints {"mode":"copy"}: code

```
import { a } from 'y'; export { a };
```
