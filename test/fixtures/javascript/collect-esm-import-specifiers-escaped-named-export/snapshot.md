## tokenizes: tokens

```
export[0,6] {[7,8] name[9,19]="async" name[20,22] name[23,28] }[29,30] name[31,35] string[36,44|37,43]="braced" ;[44,45] export[46,52] {[53,54] name[55,61]="a" name[62,64] name[65,70] }[71,72] name[73,77] string[78,85|79,84]="fixed" ;[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: ExportNamedDeclaration[0,45]
    specifiers: ExportSpecifier[9,28]
      local: Identifier[9,19] name="async"
      exported: Identifier[23,28] name="async"
    source: Literal[36,44] value="braced" raw="\"braced\""
  body[1]: ExportNamedDeclaration[46,86]
    specifiers: ExportSpecifier[55,70]
      local: Identifier[55,61] name="a"
      exported: Identifier[65,70] name="alias"
    source: Literal[78,85] value="fixed" raw="\"fixed\""
```

## prints {"mode":"beautify"}: code

```
export { async } from "braced";
export { a as alias } from "fixed";
```

## prints {"mode":"minify"}: code

```
export{async}from"braced";export{a as alias}from"fixed";
```

## prints {"mode":"copy"}: code

```
export { asyn\u{63} as async } from "braced";
export { \u0061 as alias } from "fixed";

```
