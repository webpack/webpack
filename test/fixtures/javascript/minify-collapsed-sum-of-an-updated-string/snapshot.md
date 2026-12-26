## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] name[25,29] =[30,31] ([32,33] num[33,34] )[34,35] .[35,36] name[36,43] ([43,44] )[44,45] +/-[46,47] ([48,49] ([49,50] name[50,54] _=[55,57] string[58,60|59,59]="" )[60,61] +/-[62,63] num[64,65] )[65,66] ;[66,67] return[69,75] [[76,77] name[77,81] ][81,82] ;[82,83] }[84,85] function[86,94] name[95,102] ([102,103] )[103,104] {[105,106] name[108,111] name[112,116] ;[116,117] name[119,123] =[124,125] string[126,129|127,128]="a" +/-[130,131] ([132,133] ([133,134] name[134,138] _=[139,141] string[142,144|143,143]="" )[144,145] +/-[146,147] string[148,151|149,150]="b" )[151,152] ;[152,153] return[155,161] [[162,163] name[163,167] ][167,168] ;[168,169] }[170,171] name[172,179] .[179,180] name[180,183] ([183,184] name[184,190] ([190,191] string[191,194|192,193]="x" )[194,195] [[195,196] num[196,197] ][197,198] ,[198,199] name[200,206] ([206,207] )[207,208] [[208,209] num[209,210] ][210,211] ,[211,212] name[213,220] ([220,221] )[221,222] [[222,223] num[223,224] ][224,225] )[225,226] ;[226,227] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body[0]: FunctionDeclaration[0,85]
    id: Identifier[9,15] name="digits"
    params: Identifier[16,20] name="text"
    body: BlockStatement[22,85]
      body[0]: ExpressionStatement[25,67]
        expression: AssignmentExpression[25,66] operator="="
          left: Identifier[25,29] name="text"
          right: BinaryExpression[32,66] operator="+"
            left: CallExpression[32,45]
              callee: MemberExpression[32,43]
                object: Literal[33,34] value=1 raw="1"
                property: Identifier[36,43] name="toFixed"
            right: BinaryExpression[49,65] operator="+"
              left: AssignmentExpression[50,60] operator="+="
                left: Identifier[50,54] name="text"
                right: Literal[58,60] raw="\"\""
              right: Literal[64,65] value=1 raw="1"
      body[1]: ReturnStatement[69,83]
        argument: ArrayExpression[76,82]
          elements: Identifier[77,81] name="text"
  body[1]: FunctionDeclaration[86,171]
    id: Identifier[95,102] name="letters"
    body: BlockStatement[105,171]
      body[0]: VariableDeclaration[108,117] kind="let"
        declarations: VariableDeclarator[112,116]
          id: Identifier[112,116] name="text"
      body[1]: ExpressionStatement[119,153]
        expression: AssignmentExpression[119,152] operator="="
          left: Identifier[119,123] name="text"
          right: BinaryExpression[126,152] operator="+"
            left: Literal[126,129] value="a" raw="\"a\""
            right: BinaryExpression[133,151] operator="+"
              left: AssignmentExpression[134,144] operator="+="
                left: Identifier[134,138] name="text"
                right: Literal[142,144] raw="\"\""
              right: Literal[148,151] value="b" raw="\"b\""
      body[2]: ReturnStatement[155,169]
        argument: ArrayExpression[162,168]
          elements: Identifier[163,167] name="text"
  body[2]: ExpressionStatement[172,227]
    expression: CallExpression[172,226]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments[0]: MemberExpression[184,198] computed
        object: CallExpression[184,195]
          callee: Identifier[184,190] name="digits"
          arguments: Literal[191,194] value="x" raw="\"x\""
        property: Literal[196,197] value=0 raw="0"
      arguments[1]: MemberExpression[200,211] computed
        object: CallExpression[200,208]
          callee: Identifier[200,206] name="digits"
        property: Literal[209,210] value=0 raw="0"
      arguments[2]: MemberExpression[213,225] computed
        object: CallExpression[213,222]
          callee: Identifier[213,220] name="letters"
        property: Literal[223,224] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function digits(text) {
  text = 1..toFixed() + ((text += "") + 1);
  return [text];
}
function letters() {
  let text;
  text = "a" + ((text += "") + "b");
  return [text];
}
console.log(digits("x")[0], digits()[0], letters()[0]);
```

## prints {"mode":"minify"}: code

```
function digits(text){text=1..toFixed()+((text+="")+1);return[text]}function letters(){let text;text="a"+((text+="")+"b");return[text]}console.log(digits("x")[0],digits()[0],letters()[0]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function digits(text){return["1"+(text+="")+1]}function letters(){let text;return["a"+(text+="")+"b"]}console.log(digits("x")[0],digits()[0],letters()[0]);
```

## prints {"mode":"copy"}: code

```
function digits(text) {
	text = (1).toFixed() + ((text += "") + 1);
	return [text];
}
function letters() {
	let text;
	text = "a" + ((text += "") + "b");
	return [text];
}
console.log(digits("x")[0], digits()[0], letters()[0]);

```
