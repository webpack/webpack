## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] var[17,20] name[21,31] =[31,32] string[32,51|33,50]="abcdefghijklmnopq" ;[51,52] new[52,55] name[56,62] ([62,63] string[63,66|64,65]="[" +/-[66,67] name[67,77] +/-[77,78] string[78,81|79,80]="]" )[81,82] ;[82,83] new[83,86] name[87,93] ([93,94] string[94,97|95,96]="[" +/-[97,98] name[98,108] +/-[108,109] string[109,115|110,114]="0-9]" ,[115,116] string[116,119|117,118]="g" )[119,120] }[120,121] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body: FunctionDeclaration[0,121]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,121]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="f"
      body[1]: VariableDeclaration[17,52] kind="var"
        declarations: VariableDeclarator[21,51]
          id: Identifier[21,31] name="rangeChars"
          init: Literal[32,51] value="abcdefghijklmnopq" raw="\"abcdefghijklmnopq\""
      body[2]: ExpressionStatement[52,83]
        expression: NewExpression[52,82]
          callee: Identifier[56,62] name="RegExp"
          arguments: BinaryExpression[63,81] operator="+"
            left: BinaryExpression[63,77] operator="+"
              left: Literal[63,66] value="[" raw="\"[\""
              right: Identifier[67,77] name="rangeChars"
            right: Literal[78,81] value="]" raw="\"]\""
      body[3]: ExpressionStatement[83,120]
        expression: NewExpression[83,120]
          callee: Identifier[87,93] name="RegExp"
          arguments[0]: BinaryExpression[94,115] operator="+"
            left: BinaryExpression[94,108] operator="+"
              left: Literal[94,97] value="[" raw="\"[\""
              right: Identifier[98,108] name="rangeChars"
            right: Literal[109,115] value="0-9]" raw="\"0-9]\""
          arguments[1]: Literal[116,119] value="g" raw="\"g\""
```

## prints {"mode":"beautify"}: code

```
function m() {
  f();
  var rangeChars = "abcdefghijklmnopq";
  new RegExp("[" + rangeChars + "]");
  new RegExp("[" + rangeChars + "0-9]", "g");
}
```

## prints {"mode":"minify"}: code

```
function m(){f();var rangeChars="abcdefghijklmnopq";new RegExp("["+rangeChars+"]");new RegExp("["+rangeChars+"0-9]","g")}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){f()}
```

## prints {"mode":"copy"}: code

```
function m(){f();var rangeChars="abcdefghijklmnopq";new RegExp("["+rangeChars+"]");new RegExp("["+rangeChars+"0-9]","g")}
```
