## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] function[8,16] ([17,18] )[18,19] {[20,21] }[21,22] :[23,24] regexp[25,29|26,28]=/re/ end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,29] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,29]
        test: Identifier[4,5] name="y"
        consequent: FunctionExpression[8,22]
          body: BlockStatement[20,22]
        alternate: Literal[25,29] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = y ? function () {} : /re/;
```

## prints {"mode":"minify"}: code

```
x=y?function(){}:/re/;
```

## prints {"mode":"copy"}: code

```
x = y ? function () {} : /re/
```
