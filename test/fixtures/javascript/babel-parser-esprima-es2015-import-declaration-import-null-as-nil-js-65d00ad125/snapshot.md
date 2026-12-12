## tokenizes: tokens

```
import[0,6] {[7,8] null[9,13] name[14,16] name[17,20] }[21,22] name[23,27] string[28,33|29,32]="bar" end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ImportDeclaration[0,33]
    specifiers: ImportSpecifier[9,20]
      imported: Identifier[9,13] name="null"
      local: Identifier[17,20] name="nil"
    source: Literal[28,33] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
import { null as nil } from "bar";
```

## prints {"mode":"minify"}: code

```
import{null as nil}from"bar";
```

## prints {"mode":"copy"}: code

```
import { null as nil } from "bar"

```
