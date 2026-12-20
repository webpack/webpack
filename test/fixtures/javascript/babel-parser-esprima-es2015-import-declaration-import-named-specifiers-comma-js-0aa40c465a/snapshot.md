## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] ,[11,12] name[13,16] ,[16,17] }[17,18] name[19,23] string[24,29|25,28]="foo" ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ImportDeclaration[0,30]
    specifiers[0]: ImportSpecifier[8,11]
      imported: Identifier[8,11] name="bar"
      local: Identifier[8,11] name="bar"
    specifiers[1]: ImportSpecifier[13,16]
      imported: Identifier[13,16] name="baz"
      local: Identifier[13,16] name="baz"
    source: Literal[24,29] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import { bar, baz } from "foo";
```

## prints {"mode":"minify"}: code

```
import{bar,baz}from"foo";
```

## prints {"mode":"copy"}: code

```
import {bar, baz,} from "foo";

```
