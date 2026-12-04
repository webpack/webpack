## tokenizes: tokens

```
([0,1] function[1,9] name[10,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] }[32,33] )[33,34] ([34,35] )[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: CallExpression[0,36]
      callee: FunctionExpression[1,33]
        id: Identifier[10,14] name="eval"
        body: BlockStatement[17,33]
          body: ExpressionStatement[18,31] directive="use strict"
            expression: Literal[18,30] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[10,14]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:10)
```
