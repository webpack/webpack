## tokenizes: tokens

```
import[0,6] {[7,8] name[8,9] }[9,10] name[11,15] string[16,21|17,20]="mod" ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ImportDeclaration[0,22]
    specifiers: ImportSpecifier[8,9]
      imported: Identifier[8,9] name="x"
      local: Identifier[8,9] name="x"
    source: Literal[16,21] value="mod" raw="\"mod\""
```

## prints {"mode":"beautify"}: code

```
import { x } from "mod";
```

## prints {"mode":"minify"}: code

```
import{x}from"mod";
```

## prints {"mode":"copy"}: code

```
import {x} from "mod";
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    x [8,9]
```
