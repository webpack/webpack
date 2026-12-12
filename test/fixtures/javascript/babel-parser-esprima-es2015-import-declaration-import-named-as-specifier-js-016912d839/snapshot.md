## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] name[12,14] name[15,18] }[18,19] name[20,24] string[25,30|26,29]="foo" ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ImportDeclaration[0,31]
    specifiers: ImportSpecifier[8,18]
      imported: Identifier[8,11] name="bar"
      local: Identifier[15,18] name="baz"
    source: Literal[25,30] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import { bar as baz } from "foo";
```

## prints {"mode":"minify"}: code

```
import{bar as baz}from"foo";
```

## prints {"mode":"copy"}: code

```
import {bar as baz} from "foo";

```
