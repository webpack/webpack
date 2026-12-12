## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,17] ([17,18] string[18,23|19,22]="foo" )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,25] kind="var"
    declarations: VariableDeclarator[4,24]
      id: Identifier[4,7] name="foo"
      init: CallExpression[10,24]
        callee: Identifier[10,17] name="require"
        arguments: Literal[18,23] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
var foo = require("foo");
```

## prints {"mode":"minify"}: code

```
var foo=require("foo");
```

## prints {"mode":"copy"}: code

```
var foo = require("foo");

```
