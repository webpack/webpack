## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] ([12,13] name[13,14] ,[14,15] ...[16,19] name[19,20] )[20,21] {[22,23] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,24] operator="="
      left: Identifier[0,1] name="f"
      right: FunctionExpression[4,24]
        params[0]: Identifier[13,14] name="a"
        params[1]: RestElement[16,20]
          argument: Identifier[19,20] name="b"
        body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
f = function (a, ...b) {};
```

## prints {"mode":"minify"}: code

```
f=function(a,...b){};
```

## prints {"mode":"copy"}: code

```
f = function(a, ...b) {}

```
