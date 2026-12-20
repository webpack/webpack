## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] name[11,13] name[14,15] ,[15,16] }[17,18] name[19,23] string[24,27|25,26]="b" ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ImportDeclaration[0,28]
    specifiers: ImportSpecifier[9,15]
      imported: Identifier[9,10] name="a"
      local: Identifier[14,15] name="b"
    source: Literal[24,27] value="b" raw="'b'"
```

## prints {"mode":"beautify"}: code

```
import { a as b } from "b";
```

## prints {"mode":"minify"}: code

```
import{a as b}from"b";
```

## prints {"mode":"copy"}: code

```
import { a as b, } from 'b';
```
