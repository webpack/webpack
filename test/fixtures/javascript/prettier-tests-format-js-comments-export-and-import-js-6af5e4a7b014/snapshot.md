## tokenizes: tokens

```
comment[0,71|2,71|0,2]// export[73,79] {[80,81] name[84,87] ,[87,88] name[92,95] name[96,98] comment[100,110|102,110|100,102]// name[114,117] ,[117,118] }[119,120] name[121,125] string[126,131|127,130]="foo" const[133,138] name[139,143] =[144,145] string[146,148|147,147]="" const[149,154] name[155,159] =[160,161] string[162,164|163,163]="" export[166,172] {[173,174] name[177,181] ,[181,182] name[186,190] name[191,193] comment[195,205|197,205|195,197]// name[209,213] ,[213,214] }[215,216] import[218,224] {[225,226] name[229,232] ,[232,233] name[237,240] name[241,243] comment[245,255|247,255|245,247]// name[259,262] ,[262,263] }[264,265] name[266,270] string[271,276|272,275]="foo" end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: ExportNamedDeclaration[73,131]
    specifiers[0]: ExportSpecifier[84,87]
      local: Identifier[84,87] name="foo"
      exported: Identifier[84,87] name="foo"
    specifiers[1]: ExportSpecifier[92,117]
      local: Identifier[92,95] name="bar"
      exported: Identifier[114,117] name="baz"
    source: Literal[126,131] value="foo" raw="'foo'"
  body[1]: VariableDeclaration[133,148] kind="const"
    declarations: VariableDeclarator[139,148]
      id: Identifier[139,143] name="fooo"
      init: Literal[146,148] raw="\"\""
  body[2]: VariableDeclaration[149,164] kind="const"
    declarations: VariableDeclarator[155,164]
      id: Identifier[155,159] name="barr"
      init: Literal[162,164] raw="\"\""
  body[3]: ExportNamedDeclaration[166,216]
    specifiers[0]: ExportSpecifier[177,181]
      local: Identifier[177,181] name="fooo"
      exported: Identifier[177,181] name="fooo"
    specifiers[1]: ExportSpecifier[186,213]
      local: Identifier[186,190] name="barr"
      exported: Identifier[209,213] name="bazz"
  body[4]: ImportDeclaration[218,276]
    specifiers[0]: ImportSpecifier[229,232]
      imported: Identifier[229,232] name="foo"
      local: Identifier[229,232] name="foo"
    specifiers[1]: ImportSpecifier[237,262]
      imported: Identifier[237,240] name="bar"
      local: Identifier[259,262] name="baz"
    source: Literal[271,276] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
export { foo, bar as baz } from "foo";

const fooo = "";
const barr = "";

export { fooo, barr as bazz };

import { foo, bar as baz } from "foo";
```

## prints {"mode":"minify"}: code

```
export{foo,bar as baz}from"foo";const fooo="";const barr="";export{fooo,barr as bazz};import{foo,bar as baz}from"foo";
```

## prints {"mode":"copy"}: code

```
// These are tests to compare comment formats in `export` and `import`.

export {
  foo,

  bar as  // comment
		 baz,
} from 'foo'

const fooo = ""
const barr = ""

export {
  fooo,

  barr as  // comment
		 bazz,
}

import {
  foo,

  bar as  // comment
		 baz,
} from 'foo'

```
