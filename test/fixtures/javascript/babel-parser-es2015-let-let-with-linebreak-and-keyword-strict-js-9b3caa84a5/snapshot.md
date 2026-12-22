## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,17] if[18,20] ([21,22] name[22,23] )[23,24] {[25,26] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,17]
    expression: Identifier[14,17] name="let"
  body[2]: IfStatement[18,27]
    test: Identifier[22,23] name="x"
    consequent: BlockStatement[25,27]
```

## parses: errors

```
warning[14,17]:unexpected-reserved-word
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (2:0)
```
