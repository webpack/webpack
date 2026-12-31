## tokenizes: tokens

```
import[7,13] name[14,19] *[28,29] name[30,32] name[33,36] name[37,41] string[42,53|43,52]="specifier" import[67,73] name[74,79] *[80,81] name[82,84] name[85,89] name[90,94] string[95,103|96,102]="./x.js" with[104,108] {[109,110] name[111,115] :[115,116] string[117,122|118,121]="css" }[123,124] import[132,138] name[139,144] name[145,149] string[150,153|151,152]="x" import[161,167] .[167,168] name[168,173] ([173,174] string[174,180|175,179]="blah" )[180,181] ;[181,182] end=192
```

## parses: tree

```
Program[0,192] sourceType="module"
  body[0]: ImportDeclaration[7,53] phase="defer"
    specifiers: ImportNamespaceSpecifier[28,36]
      local: Identifier[33,36] name="foo"
    source: Literal[42,53] value="specifier" raw="'specifier'"
  body[1]: ImportDeclaration[67,124] phase="defer"
    specifiers: ImportNamespaceSpecifier[80,89]
      local: Identifier[85,89] name="blah"
    source: Literal[95,103] value="./x.js" raw="'./x.js'"
    attributes: ImportAttribute[111,122]
      key: Identifier[111,115] name="type"
      value: Literal[117,122] value="css" raw="'css'"
  body[2]: ImportDeclaration[132,153]
    specifiers: ImportDefaultSpecifier[139,144]
      local: Identifier[139,144] name="defer"
    source: Literal[150,153] value="x" raw="'x'"
  body[3]: ExpressionStatement[161,182]
    expression: ImportExpression[161,181] phase="defer"
      source: Literal[174,180] value="blah" raw="'blah'"
```

## prints {"mode":"beautify"}: code

```
import defer * as foo from "specifier";

import defer * as blah from "./x.js" with { type: "css" };

import defer from "x";

import.defer("blah");
```

## prints {"mode":"minify"}: code

```
import defer*as foo from"specifier";import defer*as blah from"./x.js"with{type:"css"};import defer from"x";import.defer("blah");
```

## prints {"mode":"copy"}: code

```

      import defer
        * as foo from 'specifier'
      
      import defer * as blah from './x.js' with { type: 'css' }

      import defer from 'x'

      import.defer('blah');
    
    
```
