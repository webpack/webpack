## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] import[14,20] name[21,22] name[23,27] string[28,31|29,30]="x" ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
  body[1]: ImportDeclaration[14,32]
    specifiers: ImportDefaultSpecifier[21,22]
      local: Identifier[21,22] name="a"
    source: Literal[28,31] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export { a };
import a from "x";
```

## prints {"mode":"minify"}: code

```
export{a};import a from"x";
```

## prints {"mode":"copy"}: code

```
export { a };
import a from "x";

```
