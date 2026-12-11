## tokenizes: tokens

```
import[0,6] name[7,12] *[13,14] name[15,17] name[18,19] name[20,24] string[25,30|26,29]="./a" ;[30,31] import[32,38] name[39,45] name[46,47] name[48,52] string[53,58|54,57]="./b" ;[58,59] import[60,66] .[66,67] name[67,72] ([72,73] string[73,78|74,77]="./c" )[78,79] ;[79,80] import[81,87] .[87,88] name[88,94] ([94,95] string[95,100|96,99]="./d" )[100,101] ;[101,102] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: ImportDeclaration[0,31] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,19]
      local: Identifier[18,19] name="a"
    source: Literal[25,30] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[32,59] phase="source"
    specifiers: ImportDefaultSpecifier[46,47]
      local: Identifier[46,47] name="b"
    source: Literal[53,58] value="./b" raw="\"./b\""
  body[2]: ExpressionStatement[60,80]
    expression: ImportExpression[60,79] phase="defer"
      source: Literal[73,78] value="./c" raw="\"./c\""
  body[3]: ExpressionStatement[81,102]
    expression: ImportExpression[81,101] phase="source"
      source: Literal[95,100] value="./d" raw="\"./d\""
```

## prints {"mode":"beautify"}: code

```
import defer * as a from "./a";
import source b from "./b";
import.defer("./c");
import.source("./d");
```

## prints {"mode":"minify"}: code

```
import defer*as a from"./a";import source b from"./b";import.defer("./c");import.source("./d");
```

## prints {"mode":"copy"}: code

```
import defer * as a from "./a"; import source b from "./b"; import.defer("./c"); import.source("./d");
```
