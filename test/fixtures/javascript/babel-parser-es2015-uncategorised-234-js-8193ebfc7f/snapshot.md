## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] {[15,16] name[17,18] :[18,19] name[20,29] }[30,31] =[32,33] name[34,37] )[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,38]
    expression: AssignmentExpression[15,37] operator="="
      left: ObjectPattern[15,31]
        properties: Property[17,29] kind="init"
          key: Identifier[17,18] name="v"
          value: Identifier[20,29] name="arguments"
      right: Identifier[34,37] name="obj"
```

## parses: errors

```
warning[20,29]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to arguments in strict mode (1:20)
```
