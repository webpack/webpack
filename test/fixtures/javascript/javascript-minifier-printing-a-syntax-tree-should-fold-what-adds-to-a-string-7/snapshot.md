## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] num[3,4] ?[4,5] comment[5,16|7,14|5,7]/* null[16,20] :[20,21] null[21,25] ][25,26] +/-[26,27] string[27,29|28,28]="" end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,29] operator="="
      left: Identifier[0,1] name="a"
      right: BinaryExpression[2,29] operator="+"
        left: ArrayExpression[2,26]
          elements: ConditionalExpression[3,25]
            test: Literal[3,4] value=1 raw="1"
            consequent: Literal[16,20] raw="null"
            alternate: Literal[21,25] raw="null"
        right: Literal[27,29] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
a = [1 ? null : null] + "";
```

## prints {"mode":"minify"}: code

```
a=[1?null:null]+"";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
a=[/*! keep */null]+"";
```

## prints {"mode":"copy"}: code

```
a=[1?/*! keep */null:null]+""
```
