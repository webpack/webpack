## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] name[8,15] .[15,16] name[16,19] ([19,20] +/-[20,21] +/-[21,22] string[22,24|23,23]="" ,[24,25] num[25,26] /[26,27] +/-[27,28] +/-[28,29] string[29,31|30,30]="" ,[31,32] name[32,33] +/-[33,34] +/-[35,36] +/-[36,37] string[37,39|38,38]="" ,[39,40] name[40,41] +/-[41,42] +/-[42,43] +/-[43,44] string[44,46|45,45]="" ,[46,47] +/-[47,48] ([48,49] +/-[49,50] num[50,51] )[51,52] ,[52,53] !/~[53,54] +/-[54,55] string[55,57|56,56]="" ,[57,58] typeof[58,64] +/-[65,66] +/-[66,67] string[67,69|68,68]="" )[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="a"
      init: Literal[6,7] value=1 raw="1"
  body[1]: ExpressionStatement[8,70]
    expression: CallExpression[8,70]
      callee: MemberExpression[8,19]
        object: Identifier[8,15] name="console"
        property: Identifier[16,19] name="log"
      arguments[0]: UnaryExpression[20,24] prefix operator="+"
        argument: UnaryExpression[21,24] prefix operator="-"
          argument: Literal[22,24] raw="\"\""
      arguments[1]: BinaryExpression[25,31] operator="/"
        left: Literal[25,26] value=1 raw="1"
        right: UnaryExpression[27,31] prefix operator="+"
          argument: UnaryExpression[28,31] prefix operator="-"
            argument: Literal[29,31] raw="\"\""
      arguments[2]: BinaryExpression[32,39] operator="-"
        left: Identifier[32,33] name="a"
        right: UnaryExpression[35,39] prefix operator="+"
          argument: UnaryExpression[36,39] prefix operator="-"
            argument: Literal[37,39] raw="\"\""
      arguments[3]: BinaryExpression[40,46] operator="-"
        left: Identifier[40,41] name="a"
        right: UnaryExpression[42,46] prefix operator="+"
          argument: UnaryExpression[43,46] prefix operator="-"
            argument: Literal[44,46] raw="\"\""
      arguments[4]: UnaryExpression[47,52] prefix operator="-"
        argument: UnaryExpression[49,51] prefix operator="-"
          argument: Literal[50,51] value=0 raw="0"
      arguments[5]: UnaryExpression[53,57] prefix operator="~"
        argument: UnaryExpression[54,57] prefix operator="-"
          argument: Literal[55,57] raw="\"\""
      arguments[6]: UnaryExpression[58,69] prefix operator="typeof"
        argument: UnaryExpression[65,69] prefix operator="+"
          argument: UnaryExpression[66,69] prefix operator="-"
            argument: Literal[67,69] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
var a = 1;
console.log(+ -"", 1 / + -"", a - + -"", a - + -"", - -0, ~-"", typeof + -"");
```

## prints {"mode":"minify"}: code

```
var a=1;console.log(+-"",1/+-"",a-+-"",a-+-"",- -0,~-"",typeof+-"");
```

## prints {"mode":"minify","compress":{}}: code

```
var a=1;console.log(-0,1/-0,a- -0,a- -0,0,-1,"number");
```

## prints {"mode":"copy"}: code

```
var a=1;console.log(+-"",1/+-"",a- +-"",a-+-"",-(-0),~-"",typeof +-"")
```
