## tokenizes: tokens

```
import[0,6] {[7,8] name[9,12] }[13,14] name[15,19] string[20,25|21,24]="bar" ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ImportDeclaration[0,26]
    specifiers: ImportSpecifier[9,12]
      imported: Identifier[9,12] name="foo"
      local: Identifier[9,12] name="foo"
    source: Literal[20,25] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
import { foo } from "bar";
```

## prints {"mode":"minify"}: code

```
import{foo}from"bar";
```

## prints {"mode":"copy"}: code

```
import { foo } from "bar";

```
