## tokenizes: tokens

```
([0,1] function[1,9] name[10,17] ([17,18] )[18,19] {[20,21] string[21,33|22,32]="use strict" ;[33,34] }[35,36] )[36,37] ([37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[0,39]
      callee: FunctionExpression[1,36]
        id: Identifier[10,17] name="package"
        body: BlockStatement[20,36]
          body: ExpressionStatement[21,34] directive="use strict"
            expression: Literal[21,33] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[10,17]:unexpected-reserved-word warning[10,17]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'package' is reserved (1:10)
```
