## tokenizes: tokens

```
import[0,6] {[7,8] name[9,16] name[17,19] name[20,23] }[24,25] name[26,30] string[31,39|32,38]="crypto" end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ImportDeclaration[0,39]
    specifiers: ImportSpecifier[9,23]
      imported: Identifier[9,16] name="encrypt"
      local: Identifier[20,23] name="enc"
    source: Literal[31,39] value="crypto" raw="\"crypto\""
```

## prints {"mode":"beautify"}: code

```
import { encrypt as enc } from "crypto";
```

## prints {"mode":"minify"}: code

```
import{encrypt as enc}from"crypto";
```

## prints {"mode":"copy"}: code

```
import { encrypt as enc } from "crypto"
```
