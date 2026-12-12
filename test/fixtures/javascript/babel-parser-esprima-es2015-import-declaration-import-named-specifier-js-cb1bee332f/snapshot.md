## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] }[11,12] name[13,17] string[18,23|19,22]="foo" ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ImportDeclaration[0,24]
    specifiers: ImportSpecifier[8,11]
      imported: Identifier[8,11] name="bar"
      local: Identifier[8,11] name="bar"
    source: Literal[18,23] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import { bar } from "foo";
```

## prints {"mode":"minify"}: code

```
import{bar}from"foo";
```

## prints {"mode":"copy"}: code

```
import {bar} from "foo";

```
