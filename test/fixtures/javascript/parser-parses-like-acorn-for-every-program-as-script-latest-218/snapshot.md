## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,6] =[7,8] num[9,10] )[10,11] =>[12,14] {[15,16] string[17,29|18,28]="use strict" ;[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: AssignmentExpression[0,32] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[4,32]
        params: AssignmentPattern[5,10]
          left: Identifier[5,6] name="a"
          right: Literal[9,10] value=1 raw="1"
        body: BlockStatement[15,32]
          body: ExpressionStatement[17,30] directive="use strict"
            expression: Literal[17,29] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[4,5]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:4)
```
