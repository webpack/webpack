## tokenizes: tokens

```
import[0,6] {[7,8] name[8,9] }[9,10] name[11,15] string[16,19|17,18]="m" ;[19,20] name[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: ImportDeclaration[0,20]
    specifiers: ImportSpecifier[8,9]
      imported: Identifier[8,9] name="a"
      local: Identifier[8,9] name="a"
    source: Literal[16,19] value="m" raw="\"m\""
  body[1]: ExpressionStatement[20,22]
    expression: Identifier[20,21] name="a"
```

## prints {"mode":"beautify"}: code

```
import { a } from "m";
a;
```

## prints {"mode":"minify"}: code

```
import{a}from"m";a;
```

## prints {"mode":"copy"}: code

```
import {a} from "m";a;
```
