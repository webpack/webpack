## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" ;[17,18] name[19,20] ([20,21] num[21,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="'b'"
  body[1]: ExpressionStatement[19,24]
    expression: CallExpression[19,23]
      callee: Identifier[19,20] name="a"
      arguments: Literal[21,22] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
import a from "b";
a(1);
```

## prints {"mode":"minify"}: code

```
import a from"b";a(1);
```

## prints {"mode":"copy"}: code

```
import a from 'b'; a(1);
```
