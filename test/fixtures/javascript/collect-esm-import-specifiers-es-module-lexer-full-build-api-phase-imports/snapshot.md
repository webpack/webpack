## tokenizes: tokens

```
import[0,6] name[7,13] name[14,15] name[16,20] string[21,29|22,28]="./s.js" ;[29,30] import[31,37] name[38,43] *[44,45] name[46,48] name[49,50] name[51,55] string[56,64|57,63]="./d.js" ;[64,65] import[66,72] .[72,73] name[73,79] ([79,80] string[80,89|81,88]="./ds.js" )[89,90] ;[90,91] import[92,98] .[98,99] name[99,104] ([104,105] string[105,114|106,113]="./dd.js" )[114,115] ;[115,116] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: ImportDeclaration[0,30] phase="source"
    specifiers: ImportDefaultSpecifier[14,15]
      local: Identifier[14,15] name="s"
    source: Literal[21,29] value="./s.js" raw="'./s.js'"
  body[1]: ImportDeclaration[31,65] phase="defer"
    specifiers: ImportNamespaceSpecifier[44,50]
      local: Identifier[49,50] name="d"
    source: Literal[56,64] value="./d.js" raw="'./d.js'"
  body[2]: ExpressionStatement[66,91]
    expression: ImportExpression[66,90] phase="source"
      source: Literal[80,89] value="./ds.js" raw="'./ds.js'"
  body[3]: ExpressionStatement[92,116]
    expression: ImportExpression[92,115] phase="defer"
      source: Literal[105,114] value="./dd.js" raw="'./dd.js'"
```

## prints {"mode":"beautify"}: code

```
import source s from "./s.js";
import defer * as d from "./d.js";
import.source("./ds.js");
import.defer("./dd.js");
```

## prints {"mode":"minify"}: code

```
import source s from"./s.js";import defer*as d from"./d.js";import.source("./ds.js");import.defer("./dd.js");
```

## prints {"mode":"copy"}: code

```
import source s from './s.js';
import defer * as d from './d.js';
import.source('./ds.js');
import.defer('./dd.js');
```
