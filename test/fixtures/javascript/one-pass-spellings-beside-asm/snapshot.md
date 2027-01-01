## tokenizes: tokens

```
comment[0,69|2,69|0,2]// function[70,78] name[79,85] ([85,86] )[86,87] {[88,89] string[91,100|92,99]="use asm" ;[100,101] function[103,111] name[112,115] ([115,116] name[116,117] ,[117,118] name[119,120] )[120,121] {[122,123] name[126,127] =[128,129] +/-[130,131] name[131,132] ;[132,133] name[136,137] =[138,139] +/-[140,141] name[141,142] ;[142,143] return[146,152] +/-[153,154] ([154,155] name[155,156] +/-[157,158] name[159,160] )[160,161] ;[161,162] }[164,165] return[167,173] {[174,175] name[176,179] :[179,180] name[181,184] }[185,186] ;[186,187] }[188,189] var[190,193] name[194,197] =[198,199] [[200,201] ][201,202] ;[202,203] function[204,212] name[213,220] ([220,221] name[221,222] ,[222,223] name[224,225] )[225,226] {[227,228] name[230,231] =[232,233] name[234,235] *[236,237] num[238,239] ;[239,240] name[242,243] [[243,244] string[244,249|245,248]="key" ][249,250] =[251,252] name[253,254] ;[254,255] return[257,263] [[264,265] ([265,266] name[266,269] .[269,270] name[270,274] ([274,275] string[275,283|276,282]="before" )[283,284] ,[284,285] num[286,287] ,[287,288] name[289,290] )[290,291] ,[291,292] name[293,294] [[294,295] string[295,300|296,299]="key" ][300,301] +/-[302,303] num[304,305] ][305,306] ;[306,307] }[308,309] name[310,317] .[317,318] name[318,321] ([321,322] name[322,328] ([328,329] )[329,330] .[330,331] name[331,334] ([334,335] num[335,336] ,[336,337] num[338,339] )[339,340] ,[340,341] name[342,349] ([349,350] {[350,351] }[351,352] ,[352,353] num[354,355] )[355,356] .[356,357] name[357,361] ([361,362] )[362,363] ,[363,364] name[365,368] .[368,369] name[369,373] ([373,374] )[374,375] )[375,376] ;[376,377] end=378
```

## parses: tree

```
Program[0,378] sourceType="module"
  body[0]: FunctionDeclaration[70,189]
    id: Identifier[79,85] name="Module"
    body: BlockStatement[88,189]
      body[0]: ExpressionStatement[91,101] directive="use asm"
        expression: Literal[91,100] value="use asm" raw="\"use asm\""
      body[1]: FunctionDeclaration[103,165]
        id: Identifier[112,115] name="add"
        params[0]: Identifier[116,117] name="x"
        params[1]: Identifier[119,120] name="y"
        body: BlockStatement[122,165]
          body[0]: ExpressionStatement[126,133]
            expression: AssignmentExpression[126,132] operator="="
              left: Identifier[126,127] name="x"
              right: UnaryExpression[130,132] prefix operator="+"
                argument: Identifier[131,132] name="x"
          body[1]: ExpressionStatement[136,143]
            expression: AssignmentExpression[136,142] operator="="
              left: Identifier[136,137] name="y"
              right: UnaryExpression[140,142] prefix operator="+"
                argument: Identifier[141,142] name="y"
          body[2]: ReturnStatement[146,162]
            argument: UnaryExpression[153,161] prefix operator="+"
              argument: BinaryExpression[155,160] operator="+"
                left: Identifier[155,156] name="x"
                right: Identifier[159,160] name="y"
      body[2]: ReturnStatement[167,187]
        argument: ObjectExpression[174,186]
          properties: Property[176,184] kind="init"
            key: Identifier[176,179] name="add"
            value: Identifier[181,184] name="add"
  body[1]: VariableDeclaration[190,203] kind="var"
    declarations: VariableDeclarator[194,202]
      id: Identifier[194,197] name="log"
      init: ArrayExpression[200,202]
  body[2]: FunctionDeclaration[204,309]
    id: Identifier[213,220] name="spelled"
    params[0]: Identifier[221,222] name="o"
    params[1]: Identifier[224,225] name="x"
    body: BlockStatement[227,309]
      body[0]: ExpressionStatement[230,240]
        expression: AssignmentExpression[230,239] operator="="
          left: Identifier[230,231] name="x"
          right: BinaryExpression[234,239] operator="*"
            left: Identifier[234,235] name="x"
            right: Literal[238,239] value=2 raw="2"
      body[1]: ExpressionStatement[242,255]
        expression: AssignmentExpression[242,254] operator="="
          left: MemberExpression[242,250] computed
            object: Identifier[242,243] name="o"
            property: Literal[244,249] value="key" raw="\"key\""
          right: Identifier[253,254] name="x"
      body[2]: ReturnStatement[257,307]
        argument: ArrayExpression[264,306]
          elements[0]: SequenceExpression[266,290]
            expressions[0]: CallExpression[266,284]
              callee: MemberExpression[266,274]
                object: Identifier[266,269] name="log"
                property: Identifier[270,274] name="push"
              arguments: Literal[275,283] value="before" raw="\"before\""
            expressions[1]: Literal[286,287] value=0 raw="0"
            expressions[2]: Identifier[289,290] name="x"
          elements[1]: BinaryExpression[293,305] operator="-"
            left: MemberExpression[293,301] computed
              object: Identifier[293,294] name="o"
              property: Literal[295,300] value="key" raw="\"key\""
            right: Literal[304,305] value=1 raw="1"
  body[3]: ExpressionStatement[310,377]
    expression: CallExpression[310,376]
      callee: MemberExpression[310,321]
        object: Identifier[310,317] name="console"
        property: Identifier[318,321] name="log"
      arguments[0]: CallExpression[322,340]
        callee: MemberExpression[322,334]
          object: CallExpression[322,330]
            callee: Identifier[322,328] name="Module"
          property: Identifier[331,334] name="add"
        arguments[0]: Literal[335,336] value=1 raw="1"
        arguments[1]: Literal[338,339] value=2 raw="2"
      arguments[1]: CallExpression[342,363]
        callee: MemberExpression[342,361]
          object: CallExpression[342,356]
            callee: Identifier[342,349] name="spelled"
            arguments[0]: ObjectExpression[350,352]
            arguments[1]: Literal[354,355] value=3 raw="3"
          property: Identifier[357,361] name="join"
      arguments[2]: CallExpression[365,375]
        callee: MemberExpression[365,373]
          object: Identifier[365,368] name="log"
          property: Identifier[369,373] name="join"
```

## prints {"mode":"beautify"}: code

```
function Module() {
  "use asm";
  function add(x, y) {
    x = +x;
    y = +y;
    return +(x + y);
  }
  return { add: add };
}
var log = [];
function spelled(o, x) {
  x = x * 2;
  o["key"] = x;
  return [(log.push("before"), 0, x), o["key"] - 1];
}
console.log(Module().add(1, 2), spelled({}, 3).join(), log.join());
```

## prints {"mode":"minify"}: code

```
function Module(){"use asm";function add(x,y){x=+x;y=+y;return+(x+y)}return{add:add}}var log=[];function spelled(o,x){x=x*2;o["key"]=x;return[(log.push("before"),0,x),o["key"]-1]}console.log(Module().add(1,2),spelled({},3).join(),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function Module(){"use asm";return{add:function(x,y){x=+x;y=+y;return+(x+y)}}}var log=[];function spelled(o,x){return o.key=x*=2,[(log.push("before"),x),o.key-1]}console.log(Module().add(1,2),spelled({},3).join(),log.join());
```

## prints {"mode":"copy"}: code

```
// A program holding asm.js spells the rest of its code as any other.
function Module() {
	"use asm";
	function add(x, y) {
		x = +x;
		y = +y;
		return +(x + y);
	}
	return { add: add };
}
var log = [];
function spelled(o, x) {
	x = x * 2;
	o["key"] = x;
	return [(log.push("before"), 0, x), o["key"] - 1];
}
console.log(Module().add(1, 2), spelled({}, 3).join(), log.join());

```
