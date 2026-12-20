## tokenizes: tokens

```
name[0,3] name[4,5] ,[5,6] name[7,8] =[9,10] num[11,12] ,[12,13] name[14,15] =[16,17] num[18,19] ;[19,20] name[22,23] =[24,25] name[26,27] <</>>/>>>[28,31] num[32,33] </>/<=/>=[34,35] name[36,37] <</>>/>>>[38,41] num[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="let"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="f"
    declarations[1]: VariableDeclarator[7,12]
      id: Identifier[7,8] name="h"
      init: Literal[11,12] value=0 raw="0"
    declarations[2]: VariableDeclarator[14,19]
      id: Identifier[14,15] name="j"
      init: Literal[18,19] value=0 raw="0"
  body[1]: ExpressionStatement[22,44]
    expression: AssignmentExpression[22,43] operator="="
      left: Identifier[22,23] name="f"
      right: BinaryExpression[26,43] operator="<"
        left: BinaryExpression[26,33] operator=">>>"
          left: Identifier[26,27] name="h"
          right: Literal[32,33] value=0 raw="0"
        right: BinaryExpression[36,43] operator=">>>"
          left: Identifier[36,37] name="j"
          right: Literal[42,43] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let f, h = 0, j = 0;

f = h >>> 0 < j >>> 0;
```

## prints {"mode":"minify"}: code

```
let f,h=0,j=0;f=h>>>0<j>>>0;
```

## prints {"mode":"copy"}: code

```
let f, h = 0, j = 0;

f = h >>> 0 < j >>> 0;

```
