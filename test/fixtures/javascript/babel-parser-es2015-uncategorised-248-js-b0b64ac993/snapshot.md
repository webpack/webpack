## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,16] ,[16,17] name[18,19] )[19,20] =>[21,23] num[24,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,26]
    expression: ArrowFunctionExpression[14,26] expression
      params[0]: Identifier[15,16] name="a"
      params[1]: Identifier[18,19] name="a"
      body: Literal[24,26] value=42 raw="42"
```

## parses: errors

```
warning[18,19]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:18)
```
