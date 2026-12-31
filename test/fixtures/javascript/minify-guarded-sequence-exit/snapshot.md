## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] [[14,15] ][15,16] ;[16,17] function[18,26] name[27,33] ([33,34] name[34,39] )[39,40] {[41,42] switch[44,50] ([51,52] name[52,57] )[57,58] {[59,60] case[63,67] string[68,74|69,73]="keep" :[74,75] name[79,84] .[84,85] name[85,89] ([89,90] name[90,95] )[95,96] ;[96,97] break[101,106] ;[106,107] default[110,117] :[117,118] return[122,128] name[129,134] .[134,135] name[135,139] ([139,140] string[140,146|141,145]="skip" )[146,147] ,[147,148] null[149,153] ;[153,154] }[156,157] return[159,165] name[166,171] .[171,172] name[172,176] ([176,177] string[177,183|178,182]="done" )[183,184] ,[184,185] name[186,191] .[191,192] name[192,198] ;[198,199] }[200,201] name[202,209] .[209,210] name[210,213] ([213,214] name[214,220] ([220,221] string[221,227|222,226]="skip" )[227,228] ,[228,229] name[230,236] ([236,237] string[237,243|238,242]="keep" )[243,244] ,[244,245] name[246,251] .[251,252] name[252,256] ([256,257] )[257,258] )[258,259] ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,11] name="trace"
      init: ArrayExpression[14,16]
  body[1]: FunctionDeclaration[18,201]
    id: Identifier[27,33] name="select"
    params: Identifier[34,39] name="value"
    body: BlockStatement[41,201]
      body[0]: SwitchStatement[44,157]
        discriminant: Identifier[52,57] name="value"
        cases[0]: SwitchCase[63,107]
          test: Literal[68,74] value="keep" raw="\"keep\""
          consequent[0]: ExpressionStatement[79,97]
            expression: CallExpression[79,96]
              callee: MemberExpression[79,89]
                object: Identifier[79,84] name="trace"
                property: Identifier[85,89] name="push"
              arguments: Identifier[90,95] name="value"
          consequent[1]: BreakStatement[101,107]
        cases[1]: SwitchCase[110,154]
          consequent: ReturnStatement[122,154]
            argument: SequenceExpression[129,153]
              expressions[0]: CallExpression[129,147]
                callee: MemberExpression[129,139]
                  object: Identifier[129,134] name="trace"
                  property: Identifier[135,139] name="push"
                arguments: Literal[140,146] value="skip" raw="\"skip\""
              expressions[1]: Literal[149,153] raw="null"
      body[1]: ReturnStatement[159,199]
        argument: SequenceExpression[166,198]
          expressions[0]: CallExpression[166,184]
            callee: MemberExpression[166,176]
              object: Identifier[166,171] name="trace"
              property: Identifier[172,176] name="push"
            arguments: Literal[177,183] value="done" raw="\"done\""
          expressions[1]: MemberExpression[186,198]
            object: Identifier[186,191] name="trace"
            property: Identifier[192,198] name="length"
  body[2]: ExpressionStatement[202,260]
    expression: CallExpression[202,259]
      callee: MemberExpression[202,213]
        object: Identifier[202,209] name="console"
        property: Identifier[210,213] name="log"
      arguments[0]: CallExpression[214,228]
        callee: Identifier[214,220] name="select"
        arguments: Literal[221,227] value="skip" raw="\"skip\""
      arguments[1]: CallExpression[230,244]
        callee: Identifier[230,236] name="select"
        arguments: Literal[237,243] value="keep" raw="\"keep\""
      arguments[2]: CallExpression[246,258]
        callee: MemberExpression[246,256]
          object: Identifier[246,251] name="trace"
          property: Identifier[252,256] name="join"
```

## prints {"mode":"beautify"}: code

```
const trace = [];
function select(value) {
  switch (value) {
    case "keep":
      trace.push(value);
      break;
    default:
      return trace.push("skip"), null;
  }
  return trace.push("done"), trace.length;
}
console.log(select("skip"), select("keep"), trace.join());
```

## prints {"mode":"minify"}: code

```
const trace=[];function select(value){switch(value){case"keep":trace.push(value);break;default:return trace.push("skip"),null}return trace.push("done"),trace.length}console.log(select("skip"),select("keep"),trace.join());
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
let trace=[];function select(e){return e!=="keep"?(trace.push("skip"),null):(trace.push(e),trace.push("done"),trace.length)}console.log(select("skip"),select("keep"),trace.join());
```

## prints {"mode":"copy"}: code

```
const trace = [];
function select(value) {
	switch (value) {
		case "keep":
			trace.push(value);
			break;
		default:
			return trace.push("skip"), null;
	}
	return trace.push("done"), trace.length;
}
console.log(select("skip"), select("keep"), trace.join());

```
