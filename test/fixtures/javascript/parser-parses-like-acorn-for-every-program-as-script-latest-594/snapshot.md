## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] }[12,13] name[14,18] string[19,22|20,21]="b" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    source: Literal[19,22] value="b" raw="'b'"
```

## prints {"mode":"beautify"}: code

```
import { a } from "b";
```

## prints {"mode":"minify"}: code

```
import{a}from"b";
```

## prints {"mode":"copy"}: code

```
import { a, } from 'b';
```
