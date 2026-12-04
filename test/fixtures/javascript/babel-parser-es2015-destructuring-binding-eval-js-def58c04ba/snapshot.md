## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] {[15,16] name[16,20] =[21,22] name[23,31] }[31,32] =[33,34] name[35,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,39]
    expression: AssignmentExpression[15,38] operator="="
      left: ObjectPattern[15,32]
        properties: Property[16,31] shorthand kind="init"
          key: Identifier[16,20] name="eval"
          value: AssignmentPattern[16,31]
            left: Identifier[16,20] name="eval"
            right: Identifier[23,31] name="defValue"
      right: Identifier[35,38] name="obj"
```

## parses: errors

```
warning[16,20]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to eval in strict mode (1:16)
```
