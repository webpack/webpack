## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] ([8,9] name[9,10] )[10,11] =>[12,14] name[15,16] :[17,18] name[19,20] =>[21,23] name[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,25]
        test: Identifier[4,5] name="a"
        consequent: ArrowFunctionExpression[8,16] expression
          params: Identifier[9,10] name="b"
          body: Identifier[15,16] name="c"
        alternate: ArrowFunctionExpression[19,25] expression
          params: Identifier[19,20] name="d"
          body: Identifier[24,25] name="e"
```

## prints {"mode":"beautify"}: code

```
x = a ? (b) => c : (d) => e;
```

## prints {"mode":"minify"}: code

```
x=a?b=>c:d=>e;
```

## prints {"mode":"copy"}: code

```
x = a ? (b) => c : d => e;
```
