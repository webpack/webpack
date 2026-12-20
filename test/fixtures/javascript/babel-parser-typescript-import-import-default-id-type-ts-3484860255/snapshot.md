## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,22|18,21]="foo" ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="type"
    source: Literal[17,22] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
import type from "foo";
```

## prints {"mode":"minify"}: code

```
import type from"foo";
```

## prints {"mode":"copy"}: code

```
import type from 'foo';

```
