## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] name[14,16] name[17,19] }[20,21] name[22,26] string[27,37|28,36]="./mod.js" ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ImportDeclaration[0,38]
    specifiers: ImportSpecifier[9,19]
      imported: Identifier[9,13] name="type"
      local: Identifier[17,19] name="as"
    source: Literal[27,37] value="./mod.js" raw="\"./mod.js\""
```

## prints {"mode":"beautify"}: code

```
import { type as as } from "./mod.js";
```

## prints {"mode":"minify"}: code

```
import{type as as}from"./mod.js";
```

## prints {"mode":"copy"}: code

```
import { type as as } from "./mod.js";

```
