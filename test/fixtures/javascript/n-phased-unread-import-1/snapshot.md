## tokenizes: tokens

```
import[0,6] name[7,13] name[14,15] name[16,20] string[21,24|22,23]="a" ;[24,25] import[26,32] name[33,38] *[39,40] name[41,43] name[44,45] name[46,50] string[51,54|52,53]="b" ;[54,55] import[56,62] name[63,64] ,[64,65] {[66,67] name[68,69] }[70,71] name[72,76] string[77,80|78,79]="c" ;[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: ImportDeclaration[0,25] phase="source"
    specifiers: ImportDefaultSpecifier[14,15]
      local: Identifier[14,15] name="a"
    source: Literal[21,24] value="a" raw="'a'"
  body[1]: ImportDeclaration[26,55] phase="defer"
    specifiers: ImportNamespaceSpecifier[39,45]
      local: Identifier[44,45] name="b"
    source: Literal[51,54] value="b" raw="'b'"
  body[2]: ImportDeclaration[56,81]
    specifiers[0]: ImportDefaultSpecifier[63,64]
      local: Identifier[63,64] name="c"
    specifiers[1]: ImportSpecifier[68,69]
      imported: Identifier[68,69] name="d"
      local: Identifier[68,69] name="d"
    source: Literal[77,80] value="c" raw="'c'"
```

## prints {"mode":"beautify"}: code

```
import source a from "a";
import defer * as b from "b";
import c, { d } from "c";
```

## prints {"mode":"minify"}: code

```
import source a from"a";import defer*as b from"b";import c,{d}from"c";
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
import source a from"a";import defer*as b from"b";import"c";
```

## prints {"mode":"copy"}: code

```
import source a from 'a';
import defer * as b from 'b';
import c, { d } from 'c';

```
