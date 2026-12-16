## tokenizes: tokens

```
new[0,3] function[4,12] ([12,13] name[13,14] =[15,16] num[17,18] )[18,19] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: NewExpression[0,22]
      callee: FunctionExpression[4,22]
        params: AssignmentPattern[13,18]
          left: Identifier[13,14] name="a"
          right: Literal[17,18] value=0 raw="0"
        body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
new function (a = 0) {}();
```

## prints {"mode":"minify"}: code

```
new function(a=0){};
```

## prints {"mode":"copy"}: code

```
new function(a = 0) {}
```
