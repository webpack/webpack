## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,9] ([9,10] +/-[10,11] string[11,16|12,15]="0b1" )[16,17] ,[17,18] +/-[18,19] string[19,24|20,23]="0o7" ,[24,25] string[25,30|26,29]="0b1" *[30,31] num[31,32] ][32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: AssignmentExpression[0,33] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,33]
        elements[0]: CallExpression[3,17]
          callee: Identifier[3,9] name="Number"
          arguments: UnaryExpression[10,16] prefix operator="+"
            argument: Literal[11,16] value="0b1" raw="\"0b1\""
        elements[1]: UnaryExpression[18,24] prefix operator="-"
          argument: Literal[19,24] value="0o7" raw="\"0o7\""
        elements[2]: BinaryExpression[25,32] operator="*"
          left: Literal[25,30] value="0b1" raw="\"0b1\""
          right: Literal[31,32] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = [Number(+"0b1"), -"0o7", "0b1" * 1];
```

## prints {"mode":"minify"}: code

```
x=[Number(+"0b1"),-"0o7","0b1"*1];
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2015},"mangle":{"toplevel":false}}: code

```
x=[1,-7,1];
```

## prints {"mode":"copy"}: code

```
x=[Number(+"0b1"),-"0o7","0b1"*1]
```
