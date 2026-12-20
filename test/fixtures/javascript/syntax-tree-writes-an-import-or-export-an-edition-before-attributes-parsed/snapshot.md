## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" ;[17,18] export[19,25] *[26,27] name[28,32] string[33,36|34,35]="y" ;[36,37] export[38,44] {[45,46] name[47,48] }[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="x" raw="\"x\""
  body[1]: ExportAllDeclaration[19,37]
    source: Literal[33,36] value="y" raw="\"y\""
  body[2]: ExportNamedDeclaration[38,51]
    specifiers: ExportSpecifier[47,48]
      local: Identifier[47,48] name="a"
      exported: Identifier[47,48] name="a"
```

## prints {"mode":"beautify"}: code

```
import a from "x";
export * from "y";
export { a };
```

## prints {"mode":"minify"}: code

```
import a from"x";export*from"y";export{a};
```

## prints {"mode":"copy"}: code

```
import a from "x"; export * from "y"; export { a };
```
