## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ([7,8] name[8,9] =[10,11] num[12,13] )[13,14] {[15,16] string[17,29|18,28]="use strict" }[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: AssignmentExpression[0,33] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,33]
        properties: Property[6,31] method kind="init"
          key: Identifier[6,7] name="m"
          value: FunctionExpression[7,31]
            params: AssignmentPattern[8,13]
              left: Identifier[8,9] name="a"
              right: Literal[12,13] value=1 raw="1"
            body: BlockStatement[15,31]
              body: ExpressionStatement[17,29] directive="use strict"
                expression: Literal[17,29] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[7,8]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:7)
```
