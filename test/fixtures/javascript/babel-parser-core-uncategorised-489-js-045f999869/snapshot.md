## tokenizes: tokens

```
([0,1] function[1,9] name[10,19] ([19,20] )[20,21] {[22,23] string[23,35|24,34]="use strict" ;[35,36] }[37,38] )[38,39] ([39,40] )[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: CallExpression[0,41]
      callee: FunctionExpression[1,38]
        id: Identifier[10,19] name="arguments"
        body: BlockStatement[22,38]
          body: ExpressionStatement[23,36] directive="use strict"
            expression: Literal[23,35] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[10,19]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:10)
```
