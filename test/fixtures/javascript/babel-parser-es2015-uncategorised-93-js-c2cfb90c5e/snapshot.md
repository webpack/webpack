## tokenizes: tokens

```
import[0,6] {[7,8] name[9,16] ,[16,17] name[18,25] }[26,27] name[28,32] string[33,41|34,40]="crypto" end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ImportDeclaration[0,41]
    specifiers[0]: ImportSpecifier[9,16]
      imported: Identifier[9,16] name="encrypt"
      local: Identifier[9,16] name="encrypt"
    specifiers[1]: ImportSpecifier[18,25]
      imported: Identifier[18,25] name="decrypt"
      local: Identifier[18,25] name="decrypt"
    source: Literal[33,41] value="crypto" raw="\"crypto\""
```

## prints {"mode":"beautify"}: code

```
import { encrypt, decrypt } from "crypto";
```

## prints {"mode":"minify"}: code

```
import{encrypt,decrypt}from"crypto";
```

## prints {"mode":"copy"}: code

```
import { encrypt, decrypt } from "crypto"
```
