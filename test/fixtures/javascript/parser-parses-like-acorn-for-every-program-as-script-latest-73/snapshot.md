## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] :[10,11] name[12,13] =>[14,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,18]
        test: Identifier[4,5] name="a"
        consequent: Identifier[8,9] name="b"
        alternate: ArrowFunctionExpression[12,18] expression
          params: Identifier[12,13] name="c"
          body: Identifier[17,18] name="d"
```

## prints {"mode":"beautify"}: code

```
x = a ? b : (c) => d;
```

## prints {"mode":"minify"}: code

```
x=a?b:c=>d;
```

## prints {"mode":"copy"}: code

```
x = a ? b : c => d;
```
