## tokenizes: tokens

```
import[0,6] name[7,13] ,[13,14] {[15,16] name[17,24] ,[24,25] name[26,33] name[34,36] name[37,40] }[41,42] name[43,47] string[48,56|49,55]="crypto" end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ImportDeclaration[0,56]
    specifiers[0]: ImportDefaultSpecifier[7,13]
      local: Identifier[7,13] name="crypto"
    specifiers[1]: ImportSpecifier[17,24]
      imported: Identifier[17,24] name="decrypt"
      local: Identifier[17,24] name="decrypt"
    specifiers[2]: ImportSpecifier[26,40]
      imported: Identifier[26,33] name="encrypt"
      local: Identifier[37,40] name="enc"
    source: Literal[48,56] value="crypto" raw="\"crypto\""
```

## prints {"mode":"beautify"}: code

```
import crypto, { decrypt, encrypt as enc } from "crypto";
```

## prints {"mode":"minify"}: code

```
import crypto,{decrypt,encrypt as enc}from"crypto";
```

## prints {"mode":"copy"}: code

```
import crypto, { decrypt, encrypt as enc } from "crypto"
```
