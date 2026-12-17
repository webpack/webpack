## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] ([12,13] name[13,14] =[15,16] num[17,18] )[18,19] {[20,21] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: FunctionExpression[4,22]
        params: AssignmentPattern[13,18]
          left: Identifier[13,14] name="y"
          right: Literal[17,18] value=1 raw="1"
        body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
x = function (y = 1) {};
```

## prints {"mode":"minify"}: code

```
x=function(y=1){};
```

## prints {"mode":"copy"}: code

```
x = function(y = 1) {}

```
