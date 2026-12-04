## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] delete[29,35] name[36,37] ;[37,38] }[39,40] ([40,41] )[41,42] )[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: CallExpression[1,42]
      callee: FunctionExpression[1,40]
        body: BlockStatement[13,40]
          body[0]: ExpressionStatement[15,28] directive="use strict"
            expression: Literal[15,27] value="use strict" raw="'use strict'"
          body[1]: ExpressionStatement[29,38]
            expression: UnaryExpression[29,37] prefix operator="delete"
              argument: Identifier[36,37] name="i"
```

## parses: errors

```
warning[29,35]:strict-delete
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Deleting local variable in strict mode (1:29)
```
