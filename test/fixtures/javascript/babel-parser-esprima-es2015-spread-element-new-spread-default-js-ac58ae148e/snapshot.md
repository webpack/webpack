## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] name[6,7] ,[7,8] ...[9,12] name[12,13] =[14,15] name[16,17] )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: NewExpression[0,18]
      callee: Identifier[4,5] name="f"
      arguments[0]: Identifier[6,7] name="g"
      arguments[1]: SpreadElement[9,17]
        argument: AssignmentExpression[12,17] operator="="
          left: Identifier[12,13] name="h"
          right: Identifier[16,17] name="i"
```

## prints {"mode":"beautify"}: code

```
new f(g, ...h = i);
```

## prints {"mode":"minify"}: code

```
new f(g,...h=i);
```

## prints {"mode":"copy"}: code

```
new f(g, ...h = i);

```
