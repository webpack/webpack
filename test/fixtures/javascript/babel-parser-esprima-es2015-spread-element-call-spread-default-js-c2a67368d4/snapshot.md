## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] ...[5,8] name[8,9] =[10,11] name[12,13] )[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="g"
      arguments[1]: SpreadElement[5,13]
        argument: AssignmentExpression[8,13] operator="="
          left: Identifier[8,9] name="h"
          right: Identifier[12,13] name="i"
```

## prints {"mode":"beautify"}: code

```
f(g, ...h = i);
```

## prints {"mode":"minify"}: code

```
f(g,...h=i);
```

## prints {"mode":"copy"}: code

```
f(g, ...h = i);

```
