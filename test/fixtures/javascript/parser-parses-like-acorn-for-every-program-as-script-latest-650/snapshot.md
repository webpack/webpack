## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ++/--[5,7] /[8,9] num[10,11] ;[11,12] name[13,14] =[15,16] name[17,18] ++/--[18,20] /[21,22] num[22,23] /[23,24] num[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,11] operator="/"
        left: UpdateExpression[4,7] operator="++"
          argument: Identifier[4,5] name="a"
        right: Literal[10,11] value=2 raw="2"
  body[1]: ExpressionStatement[13,27]
    expression: AssignmentExpression[13,26] operator="="
      left: Identifier[13,14] name="x"
      right: BinaryExpression[17,26] operator="/"
        left: BinaryExpression[17,23] operator="/"
          left: UpdateExpression[17,20] operator="--"
            argument: Identifier[17,18] name="a"
          right: Literal[22,23] value=2 raw="2"
        right: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = a++ / 2;
x = a-- / 2 / 1;
```

## prints {"mode":"minify"}: code

```
x=a++/2;x=a--/2/1;
```

## prints {"mode":"copy"}: code

```
x = a++ / 2; x = a-- /2/ 1;
```
