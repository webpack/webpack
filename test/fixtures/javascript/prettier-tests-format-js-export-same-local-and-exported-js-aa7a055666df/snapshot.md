## tokenizes: tokens

```
export[0,6] {[7,8] name[8,9] }[9,10] name[11,15] string[16,19|17,18]="a" ;[19,20] export[21,27] {[28,29] name[29,30] name[31,33] name[34,35] }[35,36] name[37,41] string[42,45|43,44]="b" ;[45,46] export[47,53] {[54,55] name[55,56] name[57,59] comment[60,73|62,71|60,62]/* name[73,74] }[74,75] name[76,80] string[81,84|82,83]="c" ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExportNamedDeclaration[0,20]
    specifiers: ExportSpecifier[8,9]
      local: Identifier[8,9] name="a"
      exported: Identifier[8,9] name="a"
    source: Literal[16,19] value="a" raw="'a'"
  body[1]: ExportNamedDeclaration[21,46]
    specifiers: ExportSpecifier[29,35]
      local: Identifier[29,30] name="b"
      exported: Identifier[34,35] name="b"
    source: Literal[42,45] value="b" raw="'b'"
  body[2]: ExportNamedDeclaration[47,85]
    specifiers: ExportSpecifier[55,74]
      local: Identifier[55,56] name="c"
      exported: Identifier[73,74] name="c"
    source: Literal[81,84] value="c" raw="'c'"
```

## prints {"mode":"beautify"}: code

```
export { a } from "a";
export { b } from "b";
export { c } from "c";
```

## prints {"mode":"minify"}: code

```
export{a}from"a";export{b}from"b";export{c}from"c";
```

## prints {"mode":"copy"}: code

```
export {a} from 'a';
export {b as b} from 'b';
export {c as /* comment */c} from 'c';

```
