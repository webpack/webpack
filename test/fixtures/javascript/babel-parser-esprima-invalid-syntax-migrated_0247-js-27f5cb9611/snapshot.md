## tokenizes: tokens

```
([0,1] function[1,9] name[10,11] ([11,12] name[12,19] )[19,20] {[21,22] string[23,35|24,34]="use strict" ;[35,36] }[37,38] )[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: FunctionExpression[1,38]
      id: Identifier[10,11] name="a"
      params: Identifier[12,19] name="package"
      body: BlockStatement[21,38]
        body: ExpressionStatement[23,36] directive="use strict"
          expression: Literal[23,35] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[12,19]:unexpected-reserved-word warning[12,19]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'package' is reserved (1:12)
```
