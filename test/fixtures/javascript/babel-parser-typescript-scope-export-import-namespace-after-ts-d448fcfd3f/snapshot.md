## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] import[14,20] *[21,22] name[23,25] name[26,27] name[28,32] string[33,36|34,35]="x" ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
  body[1]: ImportDeclaration[14,37]
    specifiers: ImportNamespaceSpecifier[21,27]
      local: Identifier[26,27] name="a"
    source: Literal[33,36] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export { a };
import * as a from "x";
```

## prints {"mode":"minify"}: code

```
export{a};import*as a from"x";
```

## prints {"mode":"copy"}: code

```
export { a };
import * as a from "x";

```
