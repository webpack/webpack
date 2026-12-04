## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] {[15,16] name[17,18] :[18,19] name[20,24] }[25,26] =[27,28] name[29,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,33]
    expression: AssignmentExpression[15,32] operator="="
      left: ObjectPattern[15,26]
        properties: Property[17,24] kind="init"
          key: Identifier[17,18] name="v"
          value: Identifier[20,24] name="eval"
      right: Identifier[29,32] name="obj"
```

## parses: errors

```
warning[20,24]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to eval in strict mode (1:20)
```
