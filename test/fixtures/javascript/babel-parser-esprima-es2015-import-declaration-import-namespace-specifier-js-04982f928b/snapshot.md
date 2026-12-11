## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] name[12,15] name[16,20] string[21,26|22,25]="foo" ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ImportDeclaration[0,27]
    specifiers: ImportNamespaceSpecifier[7,15]
      local: Identifier[12,15] name="foo"
    source: Literal[21,26] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import * as foo from "foo";
```

## prints {"mode":"minify"}: code

```
import*as foo from"foo";
```

## prints {"mode":"copy"}: code

```
import * as foo from "foo";

```
