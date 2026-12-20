## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="y" ;[17,18] name[19,24] name[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="y" raw="\"y\""
  body[1]: ExpressionStatement[19,26]
    expression: AwaitExpression[19,26]
      argument: Identifier[25,26] name="x"
```

## prints {"mode":"beautify"}: code

```
import x from "y";
await x;
```

## prints {"mode":"minify"}: code

```
import x from"y";await x;
```

## prints {"mode":"copy"}: code

```
import x from "y"; await x
```
