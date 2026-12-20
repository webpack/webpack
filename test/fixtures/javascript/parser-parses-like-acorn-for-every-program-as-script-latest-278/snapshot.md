## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ?[5,6] num[6,8]=0.5 :[8,9] num[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,10]
        test: Literal[4,5] value=1 raw="1"
        consequent: Literal[6,8] value=0.5 raw=".5"
        alternate: Literal[9,10] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
x = 1 ? .5 : 6;
```

## prints {"mode":"minify"}: code

```
x=1?.5:6;
```

## prints {"mode":"copy"}: code

```
x = 1?.5:6;
```
