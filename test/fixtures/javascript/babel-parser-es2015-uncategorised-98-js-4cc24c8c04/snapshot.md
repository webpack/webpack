## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] name[12,18] name[19,23] string[24,32|25,31]="crypto" end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ImportDeclaration[0,32]
    specifiers: ImportNamespaceSpecifier[7,18]
      local: Identifier[12,18] name="crypto"
    source: Literal[24,32] value="crypto" raw="\"crypto\""
```

## prints {"mode":"beautify"}: code

```
import * as crypto from "crypto";
```

## prints {"mode":"minify"}: code

```
import*as crypto from"crypto";
```

## prints {"mode":"copy"}: code

```
import * as crypto from "crypto"
```
