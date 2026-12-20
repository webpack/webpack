## tokenizes: tokens

```
import[0,6] {[7,8] string[9,18|10,17]="default" name[19,21] name[22,32] }[33,34] name[35,39] string[40,51|41,50]="Confucius" ;[51,52] import[53,59] {[60,61] string[62,67|63,66]="foo" name[68,70] name[71,74] ,[74,75] string[76,85|77,84]="default" name[86,88] name[89,92] }[93,94] name[95,99] string[100,110|101,109]="module-a" ;[110,111] import[112,118] {[119,120] string[121,134|122,133]="學而時習之，不亦說乎？" name[135,137] name[138,148] }[149,150] name[151,155] string[156,167|157,166]="Confucius" ;[167,168] end=169
```

## parses: tree

```
Program[0,169] sourceType="module"
  body[0]: ImportDeclaration[0,52]
    specifiers: ImportSpecifier[9,32]
      imported: Literal[9,18] value="default" raw="\"default\""
      local: Identifier[22,32] name="quotation1"
    source: Literal[40,51] value="Confucius" raw="\"Confucius\""
  body[1]: ImportDeclaration[53,111]
    specifiers[0]: ImportSpecifier[62,74]
      imported: Literal[62,67] value="foo" raw="\"foo\""
      local: Identifier[71,74] name="bar"
    specifiers[1]: ImportSpecifier[76,92]
      imported: Literal[76,85] value="default" raw="\"default\""
      local: Identifier[89,92] name="qux"
    source: Literal[100,110] value="module-a" raw="\"module-a\""
  body[2]: ImportDeclaration[112,168]
    specifiers: ImportSpecifier[121,148]
      imported: Literal[121,134] value="學而時習之，不亦說乎？" raw="\"學而時習之，不亦說乎？\""
      local: Identifier[138,148] name="quotation2"
    source: Literal[156,167] value="Confucius" raw="\"Confucius\""
```

## prints {"mode":"beautify"}: code

```
import { "default" as quotation1 } from "Confucius";
import { "foo" as bar, "default" as qux } from "module-a";
import { "學而時習之，不亦說乎？" as quotation2 } from "Confucius";
```

## prints {"mode":"minify"}: code

```
import{"default"as quotation1}from"Confucius";import{"foo"as bar,"default"as qux}from"module-a";import{"學而時習之，不亦說乎？"as quotation2}from"Confucius";
```

## prints {"mode":"copy"}: code

```
import { "default" as quotation1 } from "Confucius";
import { "foo" as bar, "default" as qux } from "module-a";
import { "學而時習之，不亦說乎？" as quotation2 } from "Confucius";

```
