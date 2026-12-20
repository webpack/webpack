## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] name[12,14] name[15,18] ,[18,19] name[20,23] }[23,24] name[25,29] string[30,35|31,34]="foo" ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ImportDeclaration[0,36]
    specifiers[0]: ImportSpecifier[8,18]
      imported: Identifier[8,11] name="bar"
      local: Identifier[15,18] name="baz"
    specifiers[1]: ImportSpecifier[20,23]
      imported: Identifier[20,23] name="xyz"
      local: Identifier[20,23] name="xyz"
    source: Literal[30,35] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import { bar as baz, xyz } from "foo";
```

## prints {"mode":"minify"}: code

```
import{bar as baz,xyz}from"foo";
```

## prints {"mode":"copy"}: code

```
import {bar as baz, xyz} from "foo";

```
