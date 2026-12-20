## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[12,13] name[14,16] name[17,18] }[19,20] name[21,25] string[26,29|27,28]="m" ;[29,30] import[31,37] *[38,39] name[40,42] name[43,45] name[46,50] string[51,54|52,53]="n" ;[54,55] name[56,57] ;[57,58] name[59,60] ;[60,61] name[62,64] ;[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ImportDeclaration[0,30]
    specifiers[0]: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    specifiers[1]: ImportSpecifier[12,18]
      imported: Identifier[12,13] name="b"
      local: Identifier[17,18] name="c"
    source: Literal[26,29] value="m" raw="'m'"
  body[1]: ImportDeclaration[31,55]
    specifiers: ImportNamespaceSpecifier[38,45]
      local: Identifier[43,45] name="ns"
    source: Literal[51,54] value="n" raw="'n'"
  body[2]: ExpressionStatement[56,58]
    expression: Identifier[56,57] name="a"
  body[3]: ExpressionStatement[59,61]
    expression: Identifier[59,60] name="c"
  body[4]: ExpressionStatement[62,65]
    expression: Identifier[62,64] name="ns"
```

## prints {"mode":"beautify"}: code

```
import a, { b as c } from "m";
import * as ns from "n";
a;
c;
ns;
```

## prints {"mode":"minify"}: code

```
import a,{b as c}from"m";import*as ns from"n";a;c;ns;
```

## prints {"mode":"copy"}: code

```
import a, { b as c } from 'm'; import * as ns from 'n'; a; c; ns;
```
