## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" name[18,24] ([24,25] name[25,26] )[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ImportDeclaration[0,17]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="x" raw="\"x\""
  body[1]: ExpressionStatement[18,28]
    expression: CallExpression[18,27]
      callee: Identifier[18,24] name="assert"
      arguments: Identifier[25,26] name="x"
```

## prints {"mode":"beautify"}: code

```
import x from "x";
assert(x);
```

## prints {"mode":"minify"}: code

```
import x from"x";assert(x);
```

## prints {"mode":"copy"}: code

```
import x from "x"
assert(x);
```
