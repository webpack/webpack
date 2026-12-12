## tokenizes: tokens

```
name[7,11] ++/--[11,13] /[13,14] name[14,19] ;[19,20] name[20,21] =[21,22] ([22,23] num[23,24] )[24,25] +/-[25,26] string[26,29|27,28]=")" ;[29,30] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[7,20]
    expression: BinaryExpression[7,19] operator="/"
      left: UpdateExpression[7,13] operator="++"
        argument: Identifier[7,11] name="tick"
      right: Identifier[14,19] name="fetti"
  body[1]: ExpressionStatement[20,30]
    expression: AssignmentExpression[20,29] operator="="
      left: Identifier[20,21] name="f"
      right: BinaryExpression[22,29] operator="+"
        left: Literal[23,24] value=1 raw="1"
        right: Literal[26,29] value=")" raw="\")\""
```

## prints {"mode":"beautify"}: code

```
tick++ / fetti;
f = 1 + ")";
```

## prints {"mode":"minify"}: code

```
tick++/fetti;f=1+")";
```

## prints {"mode":"copy"}: code

```

      tick++/fetti;f=(1)+")";
    
```
