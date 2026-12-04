## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] ([12,13] name[13,14] =[15,16] num[17,18] )[18,19] {[20,21] string[22,34|23,33]="use strict" ;[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,37] operator="="
      left: Identifier[0,1] name="x"
      right: FunctionExpression[4,37]
        params: AssignmentPattern[13,18]
          left: Identifier[13,14] name="a"
          right: Literal[17,18] value=1 raw="1"
        body: BlockStatement[20,37]
          body: ExpressionStatement[22,35] directive="use strict"
            expression: Literal[22,34] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[4,12]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:4)
```
