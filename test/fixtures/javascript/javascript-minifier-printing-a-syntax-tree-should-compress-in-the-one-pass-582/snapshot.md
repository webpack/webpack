## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] name[4,5] :[5,6] ([6,7] name[7,8] ,[8,9] comment[9,14|11,12|9,11]/* name[14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,16]
        test: Identifier[2,3] name="a"
        consequent: Identifier[4,5] name="c"
        alternate: SequenceExpression[7,15]
          expressions[0]: Identifier[7,8] name="b"
          expressions[1]: Identifier[14,15] name="c"
```

## prints {"mode":"beautify"}: code

```
x = a ? c : (b, c);
```

## prints {"mode":"minify"}: code

```
x=a?c:(b,c);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
x=a?c:(b,/*k*/c);
```

## prints {"mode":"copy"}: code

```
x=a?c:(b,/*k*/c)
```
