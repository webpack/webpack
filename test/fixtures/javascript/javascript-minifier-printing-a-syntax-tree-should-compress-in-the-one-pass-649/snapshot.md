## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,9] ([9,10] +/-[10,11] string[11,16|12,15]="0b1" )[16,17] ,[17,18] +/-[18,19] string[19,24|20,23]="0o7" ,[24,25] string[25,30|26,29]="0b1" *[30,31] num[31,32] ,[32,33] string[33,38|34,37]="0b1" ==/!=/===/!==[38,41] string[41,46|42,45]="0b1" ,[46,47] typeof[47,53] string[54,59|55,58]="0b1" ,[59,60] !/~[60,61] string[61,66|62,65]="0b1" ][66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[0,67]
    expression: AssignmentExpression[0,67] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,67]
        elements[0]: CallExpression[3,17]
          callee: Identifier[3,9] name="Number"
          arguments: UnaryExpression[10,16] prefix operator="+"
            argument: Literal[11,16] value="0b1" raw="\"0b1\""
        elements[1]: UnaryExpression[18,24] prefix operator="-"
          argument: Literal[19,24] value="0o7" raw="\"0o7\""
        elements[2]: BinaryExpression[25,32] operator="*"
          left: Literal[25,30] value="0b1" raw="\"0b1\""
          right: Literal[31,32] value=1 raw="1"
        elements[3]: BinaryExpression[33,46] operator="==="
          left: Literal[33,38] value="0b1" raw="\"0b1\""
          right: Literal[41,46] value="0b1" raw="\"0b1\""
        elements[4]: UnaryExpression[47,59] prefix operator="typeof"
          argument: Literal[54,59] value="0b1" raw="\"0b1\""
        elements[5]: UnaryExpression[60,66] prefix operator="!"
          argument: Literal[61,66] value="0b1" raw="\"0b1\""
```

## prints {"mode":"beautify"}: code

```
x = [Number(+"0b1"), -"0o7", "0b1" * 1, "0b1" === "0b1", typeof "0b1", !"0b1"];
```

## prints {"mode":"minify"}: code

```
x=[Number(+"0b1"),-"0o7","0b1"*1,"0b1"==="0b1",typeof"0b1",!"0b1"];
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":5},"mangle":{"toplevel":false}}: code

```
x=[Number(+"0b1"),-"0o7","0b1"*1,!0,"string",!1];
```

## prints {"mode":"copy"}: code

```
x=[Number(+"0b1"),-"0o7","0b1"*1,"0b1"==="0b1",typeof "0b1",!"0b1"]
```
