## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" ;[17,18] import[19,25] *[26,27] name[28,30] name[31,33] name[34,38] string[39,42|40,41]="y" ;[42,43] import[44,50] {[51,52] name[53,54] }[55,56] name[57,61] string[62,65|63,64]="z" ;[65,66] import[67,73] name[74,79] name[80,84] string[85,88|86,87]="w" ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="x" raw="\"x\""
  body[1]: ImportDeclaration[19,43]
    specifiers: ImportNamespaceSpecifier[26,33]
      local: Identifier[31,33] name="ns"
    source: Literal[39,42] value="y" raw="\"y\""
  body[2]: ImportDeclaration[44,66]
    specifiers: ImportSpecifier[53,54]
      imported: Identifier[53,54] name="z"
      local: Identifier[53,54] name="z"
    source: Literal[62,65] value="z" raw="\"z\""
  body[3]: ImportDeclaration[67,89]
    specifiers: ImportDefaultSpecifier[74,79]
      local: Identifier[74,79] name="defer"
    source: Literal[85,88] value="w" raw="\"w\""
```

## prints {"mode":"beautify"}: code

```
import x from "x";
import * as ns from "y";
import { z } from "z";
import defer from "w";
```

## prints {"mode":"minify"}: code

```
import x from"x";import*as ns from"y";import{z}from"z";import defer from"w";
```

## prints {"mode":"copy"}: code

```
import x from "x";
import * as ns from "y";
import { z } from "z";
import defer from "w";

```
