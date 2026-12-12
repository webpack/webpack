## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,11] ([11,12] string[12,15|13,14]="1" ,[15,16] +/-[16,17] num[17,18] )[18,19] ,[19,20] name[20,28] ([28,29] string[29,32|30,31]="1" ,[32,33] num[33,35] )[35,36] ,[36,37] name[37,45] ([45,46] string[46,49|47,48]="1" ,[49,50] num[50,53] )[53,54] ,[54,55] name[55,63] ([63,64] string[64,67|65,66]="1" ,[67,68] num[68,78] )[78,79] ,[79,80] name[80,88] ([88,89] string[89,92|90,91]="1" ,[92,93] num[93,94] )[94,95] ][95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: ExpressionStatement[0,96]
    expression: AssignmentExpression[0,96] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,96]
        elements[0]: CallExpression[3,19]
          callee: Identifier[3,11] name="parseInt"
          arguments[0]: Literal[12,15] value="1" raw="\"1\""
          arguments[1]: UnaryExpression[16,18] prefix operator="-"
            argument: Literal[17,18] value=1 raw="1"
        elements[1]: CallExpression[20,36]
          callee: Identifier[20,28] name="parseInt"
          arguments[0]: Literal[29,32] value="1" raw="\"1\""
          arguments[1]: Literal[33,35] value=37 raw="37"
        elements[2]: CallExpression[37,54]
          callee: Identifier[37,45] name="parseInt"
          arguments[0]: Literal[46,49] value="1" raw="\"1\""
          arguments[1]: Literal[50,53] value=1.5 raw="1.5"
        elements[3]: CallExpression[55,79]
          callee: Identifier[55,63] name="parseInt"
          arguments[0]: Literal[64,67] value="1" raw="\"1\""
          arguments[1]: Literal[68,78] value=4294967298 raw="4294967298"
        elements[4]: CallExpression[80,95]
          callee: Identifier[80,88] name="parseInt"
          arguments[0]: Literal[89,92] value="1" raw="\"1\""
          arguments[1]: Literal[93,94] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    parseInt("1", -1),
    parseInt("1", 37),
    parseInt("1", 1.5),
    parseInt("1", 4294967298),
    parseInt("1", 3)
  ];
```

## prints {"mode":"minify"}: code

```
x=[parseInt("1",-1),parseInt("1",37),parseInt("1",1.5),parseInt("1",4294967298),parseInt("1",3)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[NaN,NaN,NaN,parseInt("1",4294967298),parseInt("1",3)];
```

## prints {"mode":"copy"}: code

```
x=[parseInt("1",-1),parseInt("1",37),parseInt("1",1.5),parseInt("1",4294967298),parseInt("1",3)]

```
