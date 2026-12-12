## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" ;[19,20] export[21,27] *[28,29] name[30,34] string[35,40|36,39]="./b" ;[40,41] export[42,48] {[49,50] name[51,52] }[53,54] ;[54,55] export[56,62] default[63,70] num[71,72] ;[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ImportDeclaration[0,20]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="'./a'"
  body[1]: ExportAllDeclaration[21,41]
    source: Literal[35,40] value="./b" raw="'./b'"
  body[2]: ExportNamedDeclaration[42,55]
    specifiers: ExportSpecifier[51,52]
      local: Identifier[51,52] name="a"
      exported: Identifier[51,52] name="a"
  body[3]: ExportDefaultDeclaration[56,73]
    declaration: Literal[71,72] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
export * from "./b";
export { a };
export default 1;
```

## prints {"mode":"minify"}: code

```
import a from"./a";export*from"./b";export{a};export default 1;
```

## prints {"mode":"copy"}: code

```
import a from './a';
export * from './b';
export { a };
export default 1;
```
