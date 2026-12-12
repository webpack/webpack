## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] var[19,22] name[23,24] =[25,26] string[27,32|28,31]="(?:" +/-[33,34] name[35,36] +/-[37,38] string[39,42|40,41]="|" +/-[43,44] name[45,46] +/-[47,48] string[49,52|50,51]=")" ,[52,53] name[54,56] =[57,58] name[59,60] +/-[61,62] string[63,66|64,65]="?" ;[66,67] return[68,74] [[75,76] name[76,78] +/-[79,80] name[81,83] ,[83,84] name[85,86] +/-[87,88] num[89,90] +/-[91,92] string[93,97|94,96]="a " +/-[98,99] true[100,104] ,[104,105] ([106,107] name[107,108] +/-[109,110] string[111,114|112,113]="a" )[114,115] +/-[116,117] num[118,119] ][119,120] }[121,122] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body: FunctionDeclaration[0,122]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[14,15] name="c"
    body: BlockStatement[17,122]
      body[0]: VariableDeclaration[19,67] kind="var"
        declarations[0]: VariableDeclarator[23,52]
          id: Identifier[23,24] name="j"
          init: BinaryExpression[27,52] operator="+"
            left: BinaryExpression[27,46] operator="+"
              left: BinaryExpression[27,42] operator="+"
                left: BinaryExpression[27,36] operator="+"
                  left: Literal[27,32] value="(?:" raw="\"(?:\""
                  right: Identifier[35,36] name="b"
                right: Literal[39,42] value="|" raw="\"|\""
              right: Identifier[45,46] name="c"
            right: Literal[49,52] value=")" raw="\")\""
        declarations[1]: VariableDeclarator[54,66]
          id: Identifier[54,56] name="re"
          init: BinaryExpression[59,66] operator="+"
            left: Identifier[59,60] name="j"
            right: Literal[63,66] value="?" raw="\"?\""
      body[1]: ReturnStatement[68,120]
        argument: ArrayExpression[75,120]
          elements[0]: BinaryExpression[76,83] operator="+"
            left: Identifier[76,78] name="re"
            right: Identifier[81,83] name="re"
          elements[1]: BinaryExpression[85,104] operator="+"
            left: BinaryExpression[85,97] operator="+"
              left: BinaryExpression[85,90] operator="+"
                left: Identifier[85,86] name="b"
                right: Literal[89,90] value=1 raw="1"
              right: Literal[93,97] value="a " raw="\"a \""
            right: Literal[100,104] value=true raw="true"
          elements[2]: BinaryExpression[106,119] operator="+"
            left: BinaryExpression[107,114] operator="+"
              left: Identifier[107,108] name="b"
              right: Literal[111,114] value="a" raw="\"a\""
            right: Literal[118,119] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(b, c) {
  var j = "(?:" + b + "|" + c + ")", re = j + "?";
  return [re + re, b + 1 + "a " + true, b + "a" + 1];
}
```

## prints {"mode":"minify"}: code

```
function f(b,c){var j="(?:"+b+"|"+c+")",re=j+"?";return[re+re,b+1+"a "+true,b+"a"+1]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r,e){var b="(?:"+r+"|"+e+")"+"?";return[b+b,r+1+"a true",r+"a1"]}
```

## prints {"mode":"copy"}: code

```
function f(b, c) { var j = "(?:" + b + "|" + c + ")", re = j + "?"; return [re + re, b + 1 + "a " + true, (b + "a") + 1] }
```
