## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] class[14,19] name[20,21] {[22,23] }[23,24] class[25,30] name[31,32] {[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ClassDeclaration[14,24]
    id: Identifier[20,21] name="A"
    body: ClassBody[22,24]
  body[2]: ClassDeclaration[25,35]
    id: Identifier[31,32] name="A"
    body: ClassBody[33,35]
```

## parses: errors

```
warning[31,32]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'A' has already been declared (1:31)
```
