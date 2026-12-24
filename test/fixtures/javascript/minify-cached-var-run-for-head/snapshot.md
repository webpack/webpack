## tokenizes: tokens

```
export[0,6] function[7,15] name[16,22] ([22,23] name[23,28] ,[28,29] name[30,35] )[35,36] {[37,38] var[40,43] name[44,49] =[50,51] name[52,57] .[57,58] name[58,63] ;[63,64] comment[66,83|68,83|66,68]// var[85,88] name[89,94] =[95,96] name[97,102] [[102,103] num[103,104] ][104,105] ;[105,106] var[108,111] name[112,118] =[119,120] name[121,126] [[126,127] num[127,128] ][128,129] ;[129,130] comment[132,144|134,144|132,134]// for[146,149] ([150,151] var[151,154] name[155,160] =[161,162] num[163,164] ;[164,165] name[166,171] </>/<=/>=[172,173] name[174,179] .[179,180] name[180,186] ;[186,187] name[188,193] ++/--[193,195] )[195,196] {[197,198] name[201,206] =[207,208] name[209,214] [[214,215] name[215,220] ][220,221] +/-[222,223] name[224,229] ;[229,230] name[233,239] =[240,241] name[242,248] +/-[249,250] name[251,256] ;[256,257] }[259,260] name[262,267] [[267,268] num[268,269] ][269,270] =[271,272] name[273,278] ;[278,279] name[281,286] [[286,287] num[287,288] ][288,289] =[290,291] name[292,298] ;[298,299] return[301,307] name[308,313] ;[313,314] }[315,316] end=317
```

## parses: tree

```
Program[0,317] sourceType="module"
  body: ExportNamedDeclaration[0,316]
    declaration: FunctionDeclaration[7,316]
      id: Identifier[16,22] name="update"
      params[0]: Identifier[23,28] name="state"
      params[1]: Identifier[30,35] name="input"
      body: BlockStatement[37,316]
        body[0]: VariableDeclaration[40,64] kind="var"
          declarations: VariableDeclarator[44,63]
            id: Identifier[44,49] name="words"
            init: MemberExpression[52,63]
              object: Identifier[52,57] name="state"
              property: Identifier[58,63] name="words"
        body[1]: VariableDeclaration[85,106] kind="var"
          declarations: VariableDeclarator[89,105]
            id: Identifier[89,94] name="first"
            init: MemberExpression[97,105] computed
              object: Identifier[97,102] name="words"
              property: Literal[103,104] value=0 raw="0"
        body[2]: VariableDeclaration[108,130] kind="var"
          declarations: VariableDeclarator[112,129]
            id: Identifier[112,118] name="second"
            init: MemberExpression[121,129] computed
              object: Identifier[121,126] name="words"
              property: Literal[127,128] value=1 raw="1"
        body[3]: ForStatement[146,260]
          init: VariableDeclaration[151,164] kind="var"
            declarations: VariableDeclarator[155,164]
              id: Identifier[155,160] name="index"
              init: Literal[163,164] value=0 raw="0"
          test: BinaryExpression[166,186] operator="<"
            left: Identifier[166,171] name="index"
            right: MemberExpression[174,186]
              object: Identifier[174,179] name="input"
              property: Identifier[180,186] name="length"
          update: UpdateExpression[188,195] operator="++"
            argument: Identifier[188,193] name="index"
          body: BlockStatement[197,260]
            body[0]: ExpressionStatement[201,230]
              expression: AssignmentExpression[201,229] operator="="
                left: Identifier[201,206] name="first"
                right: BinaryExpression[209,229] operator="+"
                  left: MemberExpression[209,221] computed
                    object: Identifier[209,214] name="input"
                    property: Identifier[215,220] name="index"
                  right: Identifier[224,229] name="first"
            body[1]: ExpressionStatement[233,257]
              expression: AssignmentExpression[233,256] operator="="
                left: Identifier[233,239] name="second"
                right: BinaryExpression[242,256] operator="+"
                  left: Identifier[242,248] name="second"
                  right: Identifier[251,256] name="first"
        body[4]: ExpressionStatement[262,279]
          expression: AssignmentExpression[262,278] operator="="
            left: MemberExpression[262,270] computed
              object: Identifier[262,267] name="words"
              property: Literal[268,269] value=0 raw="0"
            right: Identifier[273,278] name="first"
        body[5]: ExpressionStatement[281,299]
          expression: AssignmentExpression[281,298] operator="="
            left: MemberExpression[281,289] computed
              object: Identifier[281,286] name="words"
              property: Literal[287,288] value=1 raw="1"
            right: Identifier[292,298] name="second"
        body[6]: ReturnStatement[301,314]
          argument: Identifier[308,313] name="words"
```

## prints {"mode":"beautify"}: code

```
export function update(state, input) {
  var words = state.words;
  var first = words[0];
  var second = words[1];
  for (var index = 0; index < input.length; index++) {
    first = input[index] + first;
    second = second + first;
  }
  words[0] = first;
  words[1] = second;
  return words;
}
```

## prints {"mode":"minify"}: code

```
export function update(state,input){var words=state.words;var first=words[0];var second=words[1];for(var index=0;index<input.length;index++){first=input[index]+first;second=second+first}words[0]=first;words[1]=second;return words}
```

## prints {"mode":"minify","module":true,"compress":{"passes":10},"mangle":true}: code

```
export function update(r,s){for(var t=r.words,d=t[0],n=t[1],e=0;e<s.length;e++)d=s[e]+d,n+=d;return t[0]=d,t[1]=n,t}
```

## prints {"mode":"minify","module":true,"compress":{"passes":10,"join_vars":false},"mangle":true}: code

```
export function update(r,s){var t=r.words;var d=t[0];var n=t[1];for(var e=0;e<s.length;e++)d=s[e]+d,n+=d;return t[0]=d,t[1]=n,t}
```

## prints {"mode":"minify","module":true,"compress":{"passes":10},"mangle":false,"format":{"comments":"all"}}: code

```
export function update(state,input){var words=state.words;
// Working values
var first=words[0],second=words[1];
// Iteration
for(var index=0;index<input.length;index++)first=input[index]+first,second+=first;return words[0]=first,words[1]=second,words}
```

## prints {"mode":"copy"}: code

```
export function update(state, input) {
	var words = state.words;
	// Working values
	var first = words[0];
	var second = words[1];
	// Iteration
	for (var index = 0; index < input.length; index++) {
		first = input[index] + first;
		second = second + first;
	}
	words[0] = first;
	words[1] = second;
	return words;
}

```

## prints {"mode":"minify","module":true,"compress":{"passes":10},"mangle":false}: code

```
export function update(state,input){for(var words=state.words,first=words[0],second=words[1],index=0;index<input.length;index++)first=input[index]+first,second+=first;return words[0]=first,words[1]=second,words}
```
