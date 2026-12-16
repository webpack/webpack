## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] function[8,16] ([17,18] )[18,19] {[20,21] }[21,22] :[23,24] name[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,26]
        test: Identifier[4,5] name="a"
        consequent: FunctionExpression[8,22]
          body: BlockStatement[20,22]
        alternate: Identifier[25,26] name="b"
```

## prints {"mode":"beautify"}: code

```
x = a ? function () {} : b;
```

## prints {"mode":"minify"}: code

```
x=a?function(){}:b;
```

## prints {"mode":"copy"}: code

```
x = a ? function () {} : b;
```
