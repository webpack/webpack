## tokenizes: tokens

```
import[0,6] name[7,10] ,[10,11] {[12,13] name[14,17] }[18,19] name[20,24] string[25,30|26,29]="foo" with[31,35] {[36,37] }[37,38] ;[38,39] import[40,46] *[47,48] name[49,51] name[52,54] name[55,59] string[60,65|61,64]="foo" with[66,70] {[71,72] }[72,73] ;[73,74] export[75,81] {[82,83] name[84,88] }[89,90] name[91,95] string[96,101|97,100]="foo" with[102,106] {[107,108] }[108,109] ;[109,110] export[111,117] *[118,119] name[120,122] name[123,126] name[127,131] string[132,137|133,136]="foo" with[138,142] {[143,144] }[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: ImportDeclaration[0,39]
    specifiers[0]: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    specifiers[1]: ImportSpecifier[14,17]
      imported: Identifier[14,17] name="bar"
      local: Identifier[14,17] name="bar"
    source: Literal[25,30] value="foo" raw="\"foo\""
  body[1]: ImportDeclaration[40,74]
    specifiers: ImportNamespaceSpecifier[47,54]
      local: Identifier[52,54] name="ns"
    source: Literal[60,65] value="foo" raw="\"foo\""
  body[2]: ExportNamedDeclaration[75,110]
    specifiers: ExportSpecifier[84,88]
      local: Identifier[84,88] name="quux"
      exported: Identifier[84,88] name="quux"
    source: Literal[96,101] value="foo" raw="\"foo\""
  body[3]: ExportAllDeclaration[111,146]
    exported: Identifier[123,126] name="ns2"
    source: Literal[132,137] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import foo, { bar } from "foo";
import * as ns from "foo";
export { quux } from "foo";
export * as ns2 from "foo";
```

## prints {"mode":"minify"}: code

```
import foo,{bar}from"foo";import*as ns from"foo";export{quux}from"foo";export*as ns2 from"foo";
```

## prints {"mode":"copy"}: code

```
import foo, { bar } from "foo" with {};
import * as ns from "foo" with {};
export { quux } from "foo" with {};
export * as ns2 from "foo" with {};

```
