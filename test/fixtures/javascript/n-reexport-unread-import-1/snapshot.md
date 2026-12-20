## tokenizes: tokens

```
comment[0,79|2,79|0,2]// import[80,86] name[87,90] ,[90,91] {[92,93] name[94,97] }[98,99] name[100,104] string[105,116|106,115]="somewhere" ;[116,117] export[118,124] {[125,126] name[127,130] }[131,132] ;[132,133] import[134,140] {[141,142] name[143,144] ,[144,145] name[146,147] }[148,149] name[150,154] string[155,158|156,157]="x" ;[158,159] import[160,166] {[167,168] name[169,170] ,[170,171] name[172,173] }[174,175] name[176,180] string[181,184|182,183]="x" ;[184,185] export[186,192] {[193,194] name[195,196] ,[196,197] name[198,199] name[200,202] name[203,204] ,[204,205] name[206,207] }[208,209] ;[209,210] comment[211,250|213,250|211,213]// import[251,257] {[258,259] name[260,261] ,[261,262] name[263,264] }[265,266] name[267,271] string[272,275|273,274]="y" ;[275,276] export[277,283] {[284,285] name[286,287] }[288,289] ;[289,290] name[291,292] ([292,293] )[293,294] ;[294,295] end=296
```

## parses: tree

```
Program[0,296] sourceType="module"
  body[0]: ImportDeclaration[80,117]
    specifiers[0]: ImportDefaultSpecifier[87,90]
      local: Identifier[87,90] name="foo"
    specifiers[1]: ImportSpecifier[94,97]
      imported: Identifier[94,97] name="bar"
      local: Identifier[94,97] name="bar"
    source: Literal[105,116] value="somewhere" raw="\"somewhere\""
  body[1]: ExportNamedDeclaration[118,133]
    specifiers: ExportSpecifier[127,130]
      local: Identifier[127,130] name="bar"
      exported: Identifier[127,130] name="bar"
  body[2]: ImportDeclaration[134,159]
    specifiers[0]: ImportSpecifier[143,144]
      imported: Identifier[143,144] name="a"
      local: Identifier[143,144] name="a"
    specifiers[1]: ImportSpecifier[146,147]
      imported: Identifier[146,147] name="b"
      local: Identifier[146,147] name="b"
    source: Literal[155,158] value="x" raw="\"x\""
  body[3]: ImportDeclaration[160,185]
    specifiers[0]: ImportSpecifier[169,170]
      imported: Identifier[169,170] name="c"
      local: Identifier[169,170] name="c"
    specifiers[1]: ImportSpecifier[172,173]
      imported: Identifier[172,173] name="d"
      local: Identifier[172,173] name="d"
    source: Literal[181,184] value="x" raw="\"x\""
  body[4]: ExportNamedDeclaration[186,210]
    specifiers[0]: ExportSpecifier[195,196]
      local: Identifier[195,196] name="a"
      exported: Identifier[195,196] name="a"
    specifiers[1]: ExportSpecifier[198,204]
      local: Identifier[198,199] name="a"
      exported: Identifier[203,204] name="e"
    specifiers[2]: ExportSpecifier[206,207]
      local: Identifier[206,207] name="c"
      exported: Identifier[206,207] name="c"
  body[5]: ImportDeclaration[251,276]
    specifiers[0]: ImportSpecifier[260,261]
      imported: Identifier[260,261] name="f"
      local: Identifier[260,261] name="f"
    specifiers[1]: ImportSpecifier[263,264]
      imported: Identifier[263,264] name="g"
      local: Identifier[263,264] name="g"
    source: Literal[272,275] value="y" raw="\"y\""
  body[6]: ExportNamedDeclaration[277,290]
    specifiers: ExportSpecifier[286,287]
      local: Identifier[286,287] name="f"
      exported: Identifier[286,287] name="f"
  body[7]: ExpressionStatement[291,295]
    expression: CallExpression[291,294]
      callee: Identifier[291,292] name="g"
```

## prints {"mode":"beautify"}: code

```
import foo, { bar } from "somewhere";
export { bar };
import { a, b } from "x";
import { c, d } from "x";
export { a, a as e, c };
import { f, g } from "y";
export { f };
g();
```

## prints {"mode":"minify"}: code

```
import foo,{bar}from"somewhere";export{bar};import{a,b}from"x";import{c,d}from"x";export{a,a as e,c};import{f,g}from"y";export{f};g();
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export{bar}from"somewhere";export{f};export{a,a as e,c}from"x";import{f,g}from"y";g();
```

## prints {"mode":"copy"}: code

```
// A name nothing reads leaves the rest of an import to print as `export…from`.
import foo, { bar } from "somewhere";
export { bar };
import { a, b } from "x";
import { c, d } from "x";
export { a, a as e, c };
// One read elsewhere keeps the import.
import { f, g } from "y";
export { f };
g();

```
