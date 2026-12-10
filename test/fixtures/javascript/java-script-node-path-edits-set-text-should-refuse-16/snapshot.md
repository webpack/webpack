## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] name[12,13] name[14,18] string[19,22|20,21]="b" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23]
    specifiers: ImportNamespaceSpecifier[7,13]
      local: Identifier[12,13] name="a"
    source: Literal[19,22] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
import * as a from "b";
```

## prints {"mode":"minify"}: code

```
import*as a from"b";
```
