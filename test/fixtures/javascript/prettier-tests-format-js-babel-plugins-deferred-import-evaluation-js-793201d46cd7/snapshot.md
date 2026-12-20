## tokenizes: tokens

```
comment[0,97|2,95|0,2]/* import[99,105] name[106,111] *[112,113] name[114,116] name[117,119] name[120,124] string[125,130|126,129]="dep" ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body: ImportDeclaration[99,131] phase="defer"
    specifiers: ImportNamespaceSpecifier[112,119]
      local: Identifier[117,119] name="ns"
    source: Literal[125,130] value="dep" raw="\"dep\""
```

## prints {"mode":"beautify"}: code

```
import defer * as ns from "dep";
```

## prints {"mode":"minify"}: code

```
import defer*as ns from"dep";
```

## prints {"mode":"copy"}: code

```
/*
`deferredImportEvaluation` ([proposal](https://github.com/tc39/proposal-defer-import-eval))
*/

import defer * as ns from "dep";

```
