## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,11] ([11,12] string[12,15|13,14]="z" ,[15,16] num[16,18] )[18,19] ,[19,20] name[20,28] ([28,29] string[29,55|30,54]="123456789012345678901234" )[55,56] ,[56,57] name[57,67] ([67,68] string[68,95|69,94]="1.23456789012345678901234" )[95,96] ,[96,97] name[97,105] ([105,106] string[106,110|107,109]="ff" ,[110,111] num[111,113] )[113,114] ][114,115] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body: ExpressionStatement[0,115]
    expression: AssignmentExpression[0,115] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,115]
        elements[0]: CallExpression[3,19]
          callee: Identifier[3,11] name="parseInt"
          arguments[0]: Literal[12,15] value="z" raw="\"z\""
          arguments[1]: Literal[16,18] value=36 raw="36"
        elements[1]: CallExpression[20,56]
          callee: Identifier[20,28] name="parseInt"
          arguments: Literal[29,55] value="123456789012345678901234" raw="\"123456789012345678901234\""
        elements[2]: CallExpression[57,96]
          callee: Identifier[57,67] name="parseFloat"
          arguments: Literal[68,95] value="1.23456789012345678901234" raw="\"1.23456789012345678901234\""
        elements[3]: CallExpression[97,114]
          callee: Identifier[97,105] name="parseInt"
          arguments[0]: Literal[106,110] value="ff" raw="\"ff\""
          arguments[1]: Literal[111,113] value=16 raw="16"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    parseInt("z", 36),
    parseInt("123456789012345678901234"),
    parseFloat("1.23456789012345678901234"),
    parseInt("ff", 16)
  ];
```

## prints {"mode":"minify"}: code

```
x=[parseInt("z",36),parseInt("123456789012345678901234"),parseFloat("1.23456789012345678901234"),parseInt("ff",16)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[parseInt("z",36),parseInt("123456789012345678901234"),parseFloat("1.23456789012345678901234"),255];
```

## prints {"mode":"copy"}: code

```
x=[parseInt("z",36),parseInt("123456789012345678901234"),parseFloat("1.23456789012345678901234"),parseInt("ff",16)]
```
