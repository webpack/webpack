## tokenizes: tokens

```
import[0,6] {[7,8] default[8,15] name[16,18] name[19,22] }[22,23] name[24,28] string[29,34|30,33]="foo" ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ImportDeclaration[0,35]
    specifiers: ImportSpecifier[8,22]
      imported: Identifier[8,15] name="default"
      local: Identifier[19,22] name="foo"
    source: Literal[29,34] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import { default as foo } from "foo";
```

## prints {"mode":"minify"}: code

```
import{default as foo}from"foo";
```

## prints {"mode":"copy"}: code

```
import {default as foo} from "foo";

```
