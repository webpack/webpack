## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] regexp[8,11|9,10]=/b/ :[12,13] regexp[14,17|15,16]=/c/ ;[17,18] name[19,20] =[21,22] [[23,24] regexp[24,27|25,26]=/a/ ,[27,28] regexp[29,33|30,32]=/=b/ ][33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,17]
        test: Identifier[4,5] name="a"
        consequent: Literal[8,11] raw="/b/"
        alternate: Literal[14,17] raw="/c/"
  body[1]: ExpressionStatement[19,35]
    expression: AssignmentExpression[19,34] operator="="
      left: Identifier[19,20] name="x"
      right: ArrayExpression[23,34]
        elements[0]: Literal[24,27] raw="/a/"
        elements[1]: Literal[29,33] raw="/=b/"
```

## prints {"mode":"beautify"}: code

```
x = a ? /b/ : /c/;
x = [/a/, /=b/];
```

## prints {"mode":"minify"}: code

```
x=a?/b/:/c/;x=[/a/,/=b/];
```

## prints {"mode":"copy"}: code

```
x = a ? /b/ : /c/; x = [/a/, /=b/];
```
