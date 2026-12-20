## tokenizes: tokens

```
export[9,15] {[16,17] name[18,19] }[20,21] name[22,26] string[27,35|28,34]="./asdf" ;[35,36] export[45,51] {[52,53] name[54,56] ,[56,57] name[58,60] }[61,62] name[63,67] string[68,73|69,72]="./g" ;[73,74] export[83,89] {[90,91] name[92,95] ,[95,96] name[97,99] name[100,102] name[103,106] ,[106,107] name[108,111] }[112,113] name[114,118] string[119,125|120,124]="./g2" ;[125,126] export[135,141] {[142,143] comment[144,169|146,167|144,146]/* name[170,182] }[183,184] name[185,189] string[190,213|191,212]="./src/LionCombobox.js" ;[213,214] end=221
```

## parses: tree

```
Program[0,221] sourceType="module"
  body[0]: ExportNamedDeclaration[9,36]
    specifiers: ExportSpecifier[18,19]
      local: Identifier[18,19] name="x"
      exported: Identifier[18,19] name="x"
    source: Literal[27,35] value="./asdf" raw="'./asdf'"
  body[1]: ExportNamedDeclaration[45,74]
    specifiers[0]: ExportSpecifier[54,56]
      local: Identifier[54,56] name="x1"
      exported: Identifier[54,56] name="x1"
    specifiers[1]: ExportSpecifier[58,60]
      local: Identifier[58,60] name="x2"
      exported: Identifier[58,60] name="x2"
    source: Literal[68,73] value="./g" raw="'./g'"
  body[2]: ExportNamedDeclaration[83,126]
    specifiers[0]: ExportSpecifier[92,95]
      local: Identifier[92,95] name="foo"
      exported: Identifier[92,95] name="foo"
    specifiers[1]: ExportSpecifier[97,106]
      local: Identifier[97,99] name="x2"
      exported: Identifier[103,106] name="bar"
    specifiers[2]: ExportSpecifier[108,111]
      local: Identifier[108,111] name="zoo"
      exported: Identifier[108,111] name="zoo"
    source: Literal[119,125] value="./g2" raw="'./g2'"
  body[3]: ExportNamedDeclaration[135,214]
    specifiers: ExportSpecifier[170,182]
      local: Identifier[170,182] name="LionCombobox"
      exported: Identifier[170,182] name="LionCombobox"
    source: Literal[190,213] value="./src/LionCombobox.js" raw="'./src/LionCombobox.js'"
```

## prints {"mode":"beautify"}: code

```
export { x } from "./asdf";
export { x1, x2 } from "./g";
export { foo, x2 as bar, zoo } from "./g2";
export { LionCombobox } from "./src/LionCombobox.js";
```

## prints {"mode":"minify"}: code

```
export{x}from"./asdf";export{x1,x2}from"./g";export{foo,x2 as bar,zoo}from"./g2";export{LionCombobox}from"./src/LionCombobox.js";
```

## prints {"mode":"copy"}: code

```

        export { x } from './asdf';
        export { x1, x2 } from './g';
        export { foo, x2 as bar, zoo } from './g2';
        export { /** @type{HTMLElement} */ LionCombobox } from './src/LionCombobox.js';
      
```
