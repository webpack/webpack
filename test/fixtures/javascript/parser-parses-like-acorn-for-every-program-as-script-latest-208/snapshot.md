## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] =>[10,12] name[13,14] :[15,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,18]
        test: Identifier[4,5] name="a"
        consequent: ArrowFunctionExpression[8,14] expression
          params: Identifier[8,9] name="b"
          body: Identifier[13,14] name="c"
        alternate: Identifier[17,18] name="d"
```

## prints {"mode":"beautify"}: code

```
x = a ? (b) => c : d;
```

## prints {"mode":"minify"}: code

```
x=a?b=>c:d;
```

## prints {"mode":"copy"}: code

```
x = a ? b => c : d;
```
