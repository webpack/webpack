## tokenizes: tokens

```
import[0,6] name[7,11] ,[11,12] {[13,14] name[15,18] }[19,20] name[21,25] string[26,31|27,30]="bar" ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ImportDeclaration[0,32]
    specifiers[0]: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="type"
    specifiers[1]: ImportSpecifier[15,18]
      imported: Identifier[15,18] name="foo"
      local: Identifier[15,18] name="foo"
    source: Literal[26,31] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
import type, { foo } from "bar";
```

## prints {"mode":"minify"}: code

```
import type,{foo}from"bar";
```

## prints {"mode":"copy"}: code

```
import type, { foo } from "bar";

```
