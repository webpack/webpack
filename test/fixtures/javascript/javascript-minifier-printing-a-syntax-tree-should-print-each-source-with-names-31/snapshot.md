## tokenizes: tokens

```
name[0,1] =[2,3] typeof[4,10] typeof[11,17] name[18,19] ;[19,20] name[21,22] =[23,24] +/-[25,26] +/-[27,28] name[28,29] ;[29,30] name[31,32] =[33,34] name[35,36] +/-[37,38] +/-[39,40] name[40,41] ;[41,42] name[43,44] =[45,46] name[47,48] ++/--[48,50] </>/<=/>=[51,52] name[53,54] ;[54,55] name[56,57] =[58,59] !/~[60,61] ++/--[61,63] name[63,64] ;[64,65] name[66,67] =[68,69] name[70,71] </>/<=/>=[72,73] !/~[74,75] ++/--[75,77] name[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,19] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[4,19] prefix operator="typeof"
        argument: UnaryExpression[11,19] prefix operator="typeof"
          argument: Identifier[18,19] name="a"
  body[1]: ExpressionStatement[21,30]
    expression: AssignmentExpression[21,29] operator="="
      left: Identifier[21,22] name="y"
      right: UnaryExpression[25,29] prefix operator="-"
        argument: UnaryExpression[27,29] prefix operator="-"
          argument: Identifier[28,29] name="a"
  body[2]: ExpressionStatement[31,42]
    expression: AssignmentExpression[31,41] operator="="
      left: Identifier[31,32] name="v"
      right: BinaryExpression[35,41] operator="-"
        left: Identifier[35,36] name="a"
        right: UnaryExpression[39,41] prefix operator="-"
          argument: Identifier[40,41] name="b"
  body[3]: ExpressionStatement[43,55]
    expression: AssignmentExpression[43,54] operator="="
      left: Identifier[43,44] name="t"
      right: BinaryExpression[47,54] operator=">"
        left: UpdateExpression[47,50] operator="--"
          argument: Identifier[47,48] name="a"
        right: Identifier[53,54] name="b"
  body[4]: ExpressionStatement[56,65]
    expression: AssignmentExpression[56,64] operator="="
      left: Identifier[56,57] name="s"
      right: UnaryExpression[60,64] prefix operator="!"
        argument: UpdateExpression[61,64] prefix operator="--"
          argument: Identifier[63,64] name="a"
  body[5]: ExpressionStatement[66,78]
    expression: AssignmentExpression[66,78] operator="="
      left: Identifier[66,67] name="r"
      right: BinaryExpression[70,78] operator="<"
        left: Identifier[70,71] name="a"
        right: UnaryExpression[74,78] prefix operator="!"
          argument: UpdateExpression[75,78] prefix operator="--"
            argument: Identifier[77,78] name="b"
```

## prints {"mode":"beautify"}: code

```
x = typeof typeof a;
y = - -a;
v = a - -b;
t = a-- > b;
s = !--a;
r = a < !--b;
```

## prints {"mode":"minify"}: code

```
x=typeof typeof a;y=- -a;v=a- -b;t=a-- >b;s=!--a;r=a< !--b;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x="string",y=- -a,v=a- -b,t=a-- >b,s=!--a,r=a< !--b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x="string",y=- -a,v=a- -b,t=a-- >b,s=!--a,r=a< !--b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x="string",y=- -a,v=a- -b,t=a-- >b,s=!--a,r=a< !--b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x="string",y=- -a,v=a- -b,t=a-- >b,s=!--a,r=a< !--b

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x="string",y=- -a,v=a- -b,t=a-- >b,s=!--a,r=a< !--b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x="string",y=- -a,v=a- -b,t=a-- >b,s=!--a,r=a< !--b;
```

## prints {"mode":"copy"}: code

```
x = typeof typeof a; y = - -a; v = a - -b; t = a-- > b; s = !--a; r = a < !--b
```
