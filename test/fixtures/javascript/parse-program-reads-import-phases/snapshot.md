## tokenizes: tokens

```
import[0,6] name[7,12] *[13,14] name[15,17] name[18,19] name[20,24] string[25,28|26,27]="x" ;[28,29] import[30,36] name[37,43] name[44,45] name[46,50] string[51,54|52,53]="y" ;[54,55] import[56,62] .[62,63] name[63,68] ([68,69] string[69,72|70,71]="x" )[72,73] ;[73,74] import[75,81] .[81,82] name[82,88] ([88,89] string[89,92|90,91]="y" )[92,93] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: ImportDeclaration[0,29] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,19]
      local: Identifier[18,19] name="a"
    source: Literal[25,28] value="x" raw="\"x\""
  body[1]: ImportDeclaration[30,55] phase="source"
    specifiers: ImportDefaultSpecifier[44,45]
      local: Identifier[44,45] name="b"
    source: Literal[51,54] value="y" raw="\"y\""
  body[2]: ExpressionStatement[56,74]
    expression: ImportExpression[56,73] phase="defer"
      source: Literal[69,72] value="x" raw="\"x\""
  body[3]: ExpressionStatement[75,93]
    expression: ImportExpression[75,93] phase="source"
      source: Literal[89,92] value="y" raw="\"y\""
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
import defer*as a from"x";import source b from"y";import.defer("x");import.source("y");
```

## parses {"entry":"parseProgram","options":{},"fields":["childCount","textOf:phase"]}: tree

```
Program[0,93] sourceType="module"
  body[0]: ImportDeclaration[0,29] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,19]
      local: Identifier[18,19] name="a"
    source: Literal[25,28] value="x" raw="\"x\""
  body[1]: ImportDeclaration[30,55] phase="source"
    specifiers: ImportDefaultSpecifier[44,45]
      local: Identifier[44,45] name="b"
    source: Literal[51,54] value="y" raw="\"y\""
  body[2]: ExpressionStatement[56,74]
    expression: ImportExpression[56,73] phase="defer"
      source: Literal[69,72] value="x" raw="\"x\""
  body[3]: ExpressionStatement[75,93]
    expression: ImportExpression[75,93] phase="source"
      source: Literal[89,92] value="y" raw="\"y\""
```

## parses {"entry":"parseProgram","options":{},"fields":["childCount","textOf:phase"]}: fields

```
Program[0,93] childCount=4 textOf:phase=null
  ImportDeclaration[0,29] childCount=2 textOf:phase="defer"
    ImportNamespaceSpecifier[13,19] childCount=1 textOf:phase=null
      Identifier[18,19] childCount=0 textOf:phase=null
    Literal[25,28] childCount=0 textOf:phase=null
  ImportDeclaration[30,55] childCount=2 textOf:phase="source"
    ImportDefaultSpecifier[44,45] childCount=1 textOf:phase=null
      Identifier[44,45] childCount=0 textOf:phase=null
    Literal[51,54] childCount=0 textOf:phase=null
  ExpressionStatement[56,74] childCount=1 textOf:phase=null
    ImportExpression[56,73] childCount=1 textOf:phase="defer"
      Literal[69,72] childCount=0 textOf:phase=null
  ExpressionStatement[75,93] childCount=1 textOf:phase=null
    ImportExpression[75,93] childCount=1 textOf:phase="source"
      Literal[89,92] childCount=0 textOf:phase=null
```
