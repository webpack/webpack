## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,17] +/-[18,19] num[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,21]
    expression: BinaryExpression[14,21] operator="+"
      left: Identifier[14,17] name="let"
      right: Literal[20,21] value=1 raw="1"
```

## parses: errors

```
warning[14,17]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (2:0)
```
