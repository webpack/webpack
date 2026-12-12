## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] ;[9,10] name[10,17] .[17,18] name[18,21] ([21,22] string[22,24|23,23]="" +/-[24,25] ([25,26] name[26,27] _=[27,29] string[29,34|30,33]="foo" )[34,35] ,[35,36] ([36,37] name[37,38] =[38,39] string[39,42|40,41]="a" )[42,43] +/-[43,44] string[44,46|45,45]="" ,[46,47] name[47,48] )[48,49] ;[49,50] name[50,57] .[57,58] name[58,61] ([61,62] ([62,63] string[63,65|64,64]="" +/-[65,66] ([66,67] name[67,68] _=[68,70] string[70,73|71,72]="b" )[73,74] )[74,75] ?[75,76] num[76,77] :[77,78] num[78,79] ,[79,80] num[80,81] +/-[81,82] ([82,83] string[83,85|84,84]="" +/-[85,86] ([86,87] name[87,88] _=[88,90] string[90,93|91,92]="c" )[93,94] )[94,95] ,[95,96] name[96,97] )[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,9]
      id: Identifier[8,9] name="y"
  body[1]: ExpressionStatement[10,50]
    expression: CallExpression[10,49]
      callee: MemberExpression[10,21]
        object: Identifier[10,17] name="console"
        property: Identifier[18,21] name="log"
      arguments[0]: BinaryExpression[22,35] operator="+"
        left: Literal[22,24] raw="\"\""
        right: AssignmentExpression[26,34] operator="+="
          left: Identifier[26,27] name="x"
          right: Literal[29,34] value="foo" raw="\"foo\""
      arguments[1]: BinaryExpression[36,46] operator="+"
        left: AssignmentExpression[37,42] operator="="
          left: Identifier[37,38] name="y"
          right: Literal[39,42] value="a" raw="\"a\""
        right: Literal[44,46] raw="\"\""
      arguments[2]: Identifier[47,48] name="x"
  body[2]: ExpressionStatement[50,98]
    expression: CallExpression[50,98]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments[0]: ConditionalExpression[62,79]
        test: BinaryExpression[63,74] operator="+"
          left: Literal[63,65] raw="\"\""
          right: AssignmentExpression[67,73] operator="+="
            left: Identifier[67,68] name="x"
            right: Literal[70,73] value="b" raw="\"b\""
        consequent: Literal[76,77] value=1 raw="1"
        alternate: Literal[78,79] value=2 raw="2"
      arguments[1]: BinaryExpression[80,95] operator="+"
        left: Literal[80,81] value=1 raw="1"
        right: BinaryExpression[83,94] operator="+"
          left: Literal[83,85] raw="\"\""
          right: AssignmentExpression[87,93] operator="+="
            left: Identifier[87,88] name="x"
            right: Literal[90,93] value="c" raw="\"c\""
      arguments[2]: Identifier[96,97] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 1, y;
console.log("" + (x += "foo"), (y = "a") + "", x);
console.log("" + (x += "b") ? 1 : 2, 1 + ("" + (x += "c")), x);
```

## prints {"mode":"minify"}: code

```
var x=1,y;console.log(""+(x+="foo"),(y="a")+"",x);console.log(""+(x+="b")?1:2,1+(""+(x+="c")),x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1,y;console.log(x+="foo",y="a",x),console.log((x+="b")?1:2,1+(""+(x+="c")),x);
```

## prints {"mode":"copy"}: code

```
var x=1,y;console.log(""+(x+="foo"),(y="a")+"",x);console.log((""+(x+="b"))?1:2,1+(""+(x+="c")),x)
```
