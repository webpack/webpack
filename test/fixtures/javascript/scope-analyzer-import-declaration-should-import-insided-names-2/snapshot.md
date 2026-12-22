## tokenizes: tokens

```
import[0,6] {[7,8] name[8,9] name[10,12] name[13,14] }[14,15] name[16,20] string[21,26|22,25]="mod" ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ImportDeclaration[0,27]
    specifiers: ImportSpecifier[8,14]
      imported: Identifier[8,9] name="x"
      local: Identifier[13,14] name="v"
    source: Literal[21,26] value="mod" raw="\"mod\""
```

## prints {"mode":"beautify"}: code

```
import { x as v } from "mod";
```

## prints {"mode":"minify"}: code

```
import{x as v}from"mod";
```

## prints {"mode":"copy"}: code

```
import {x as v} from "mod";
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    v [13,14]
```
