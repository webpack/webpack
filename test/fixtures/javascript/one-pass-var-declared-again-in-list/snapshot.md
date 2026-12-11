## tokenizes: tokens

```
comment[0,83|2,83|0,2]// function[84,92] name[93,98] ([98,99] name[99,100] )[100,101] {[102,103] var[105,108] name[109,110] ,[110,111] name[114,115] =[116,117] name[118,119] ,[119,120] name[123,124] =[125,126] name[127,128] +/-[129,130] num[131,132] ;[132,133] return[135,141] [[142,143] name[143,144] ,[144,145] name[146,147] ][147,148] ;[148,149] }[150,151] function[152,160] name[161,165] ([165,166] name[166,167] )[167,168] {[169,170] for[172,175] ([176,177] var[177,180] name[181,182] ,[182,183] name[184,185] =[186,187] num[188,189] ;[189,190] name[191,192] </>/<=/>=[193,194] name[195,196] ;[196,197] name[198,199] ++/--[199,201] )[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[215,216] )[216,217] ;[217,218] }[219,220] function[221,229] name[230,234] ([234,235] name[235,236] )[236,237] {[238,239] var[241,244] name[245,246] ,[246,247] name[248,249] ;[249,250] name[252,259] .[259,260] name[260,263] ([263,264] name[264,265] ,[265,266] name[267,268] )[268,269] ;[269,270] }[271,272] name[273,280] .[280,281] name[281,284] ([284,285] name[285,290] ([290,291] num[291,292] )[292,293] ,[293,294] name[295,300] ([300,301] num[301,302] )[302,303] )[303,304] ;[304,305] name[306,310] ([310,311] num[311,312] )[312,313] ;[313,314] name[315,319] ([319,320] num[320,321] )[321,322] ;[322,323] name[324,328] ([328,329] num[329,330] )[330,331] ;[331,332] name[333,337] ([337,338] num[338,339] )[339,340] ;[340,341] end=342
```

## parses: tree

```
Program[0,342] sourceType="module"
  body[0]: FunctionDeclaration[84,151]
    id: Identifier[93,98] name="again"
    params: Identifier[99,100] name="x"
    body: BlockStatement[102,151]
      body[0]: VariableDeclaration[105,133] kind="var"
        declarations[0]: VariableDeclarator[109,110]
          id: Identifier[109,110] name="a"
        declarations[1]: VariableDeclarator[114,119]
          id: Identifier[114,115] name="b"
          init: Identifier[118,119] name="x"
        declarations[2]: VariableDeclarator[123,132]
          id: Identifier[123,124] name="a"
          init: BinaryExpression[127,132] operator="+"
            left: Identifier[127,128] name="b"
            right: Literal[131,132] value=1 raw="1"
      body[1]: ReturnStatement[135,149]
        argument: ArrayExpression[142,148]
          elements[0]: Identifier[143,144] name="a"
          elements[1]: Identifier[146,147] name="b"
  body[1]: FunctionDeclaration[152,220]
    id: Identifier[161,165] name="head"
    params: Identifier[166,167] name="x"
    body: BlockStatement[169,220]
      body: ForStatement[172,218]
        init: VariableDeclaration[177,189] kind="var"
          declarations[0]: VariableDeclarator[181,182]
            id: Identifier[181,182] name="i"
          declarations[1]: VariableDeclarator[184,189]
            id: Identifier[184,185] name="i"
            init: Literal[188,189] value=0 raw="0"
        test: BinaryExpression[191,196] operator="<"
          left: Identifier[191,192] name="i"
          right: Identifier[195,196] name="x"
        update: UpdateExpression[198,201] operator="++"
          argument: Identifier[198,199] name="i"
        body: ExpressionStatement[203,218]
          expression: CallExpression[203,217]
            callee: MemberExpression[203,214]
              object: Identifier[203,210] name="console"
              property: Identifier[211,214] name="log"
            arguments: Identifier[215,216] name="i"
  body[2]: FunctionDeclaration[221,272]
    id: Identifier[230,234] name="kept"
    params: Identifier[235,236] name="x"
    body: BlockStatement[238,272]
      body[0]: VariableDeclaration[241,250] kind="var"
        declarations[0]: VariableDeclarator[245,246]
          id: Identifier[245,246] name="a"
        declarations[1]: VariableDeclarator[248,249]
          id: Identifier[248,249] name="a"
      body[1]: ExpressionStatement[252,270]
        expression: CallExpression[252,269]
          callee: MemberExpression[252,263]
            object: Identifier[252,259] name="console"
            property: Identifier[260,263] name="log"
          arguments[0]: Identifier[264,265] name="a"
          arguments[1]: Identifier[267,268] name="x"
  body[3]: ExpressionStatement[273,305]
    expression: CallExpression[273,304]
      callee: MemberExpression[273,284]
        object: Identifier[273,280] name="console"
        property: Identifier[281,284] name="log"
      arguments[0]: CallExpression[285,293]
        callee: Identifier[285,290] name="again"
        arguments: Literal[291,292] value=1 raw="1"
      arguments[1]: CallExpression[295,303]
        callee: Identifier[295,300] name="again"
        arguments: Literal[301,302] value=2 raw="2"
  body[4]: ExpressionStatement[306,314]
    expression: CallExpression[306,313]
      callee: Identifier[306,310] name="kept"
      arguments: Literal[311,312] value=3 raw="3"
  body[5]: ExpressionStatement[315,323]
    expression: CallExpression[315,322]
      callee: Identifier[315,319] name="kept"
      arguments: Literal[320,321] value=4 raw="4"
  body[6]: ExpressionStatement[324,332]
    expression: CallExpression[324,331]
      callee: Identifier[324,328] name="head"
      arguments: Literal[329,330] value=2 raw="2"
  body[7]: ExpressionStatement[333,341]
    expression: CallExpression[333,340]
      callee: Identifier[333,337] name="head"
      arguments: Literal[338,339] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function again(x) {
  var a, b = x, a = b + 1;
  return [a, b];
}
function head(x) {
  for (var i, i = 0; i < x; i++) console.log(i);
}
function kept(x) {
  var a, a;
  console.log(a, x);
}
console.log(again(1), again(2));
kept(3);
kept(4);
head(2);
head(1);
```

## prints {"mode":"minify"}: code

```
function again(x){var a,b=x,a=b+1;return[a,b]}function head(x){for(var i,i=0;i<x;i++)console.log(i)}function kept(x){var a,a;console.log(a,x)}console.log(again(1),again(2));kept(3);kept(4);head(2);head(1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function again(x){return[x+1,x]}function head(x){for(var i=0;i<x;i++)console.log(i)}function kept(x){console.log(void 0,x)}console.log(again(1),again(2)),kept(3),kept(4),head(2),head(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function again(x){return[x+1,x]}function head(x){for(var i=0;i<x;i++)console.log(i)}function kept(x){console.log(void 0,x)}console.log(again(1),again(2)),kept(3),kept(4),head(2),head(1);
```

## prints {"mode":"copy"}: code

```
// A `var` declarator setting nothing goes where the same list sets the name later.
function again(x) {
	var a,
		b = x,
		a = b + 1;
	return [a, b];
}
function head(x) {
	for (var i, i = 0; i < x; i++) console.log(i);
}
function kept(x) {
	var a, a;
	console.log(a, x);
}
console.log(again(1), again(2));
kept(3);
kept(4);
head(2);
head(1);

```
