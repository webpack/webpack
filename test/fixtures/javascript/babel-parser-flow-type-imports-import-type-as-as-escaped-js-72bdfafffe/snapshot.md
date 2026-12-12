## tokenizes: tokens

```
import[0,6] {[7,8] name[8,12] name[13,15] name[16,24]="asa" }[24,25] name[26,30] string[31,34|32,33]="x" ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ImportDeclaration[0,35]
    specifiers: ImportSpecifier[8,24]
      imported: Identifier[8,12] name="type"
      local: Identifier[16,24] name="asa"
    source: Literal[31,34] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
import { type as asa } from "x";
```

## prints {"mode":"minify"}: code

```
import{type as asa}from"x";
```

## prints {"mode":"copy"}: code

```
import {type as as\u{61}} from 'x';

```
