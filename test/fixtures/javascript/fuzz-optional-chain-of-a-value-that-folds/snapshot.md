## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] )[14,15] =>[16,18] num[19,20] ;[20,21] const[22,27] name[28,32] =[33,34] ([35,36] )[36,37] =>[38,40] null[41,45] ;[45,46] function[47,55] name[56,59] ([59,60] name[60,65] )[65,66] {[67,68] name[70,77] .[77,78] name[78,81] ([81,82] name[82,87] )[87,88] ;[88,89] }[90,91] function[92,100] name[101,108] ([108,109] )[109,110] {[111,112] var[114,117] name[118,119] ;[119,120] return[122,128] ([129,130] name[130,131] =[132,133] [[134,135] ,[135,136] num[137,138] ][138,139] [[139,140] num[140,141] ][141,142] )[142,143] ==/!=/===/!==[144,147] null[148,152] ||[153,155] name[156,157] ==/!=/===/!==[158,161] void[162,166] num[167,168] ?[169,170] void[171,175] num[176,177] :[178,179] name[180,181] .[181,182] name[182,188] ;[188,189] }[190,191] function[192,200] name[201,210] ([210,211] )[211,212] {[213,214] var[216,219] name[220,221] ;[221,222] return[224,230] ([231,232] name[232,233] =[234,235] string[236,240|237,239]="ab" .[240,241] name[241,247] ([247,248] num[248,249] )[249,250] )[250,251] ==/!=/===/!==[252,254] null[255,259] ?[260,261] void[262,266] num[267,268] :[269,270] name[271,272] .[272,273] name[273,279] ;[279,280] }[281,282] function[283,291] name[292,300] ([300,301] )[301,302] {[303,304] var[306,309] name[310,311] ;[311,312] return[314,320] ([321,322] name[322,323] =[324,325] name[326,330] ([330,331] )[331,332] )[332,333] ==/!=/===/!==[334,336] null[337,341] ?[342,343] name[344,345] .[345,346] name[346,354] ([354,355] )[355,356] :[357,358] void[359,363] num[364,365] ;[365,366] }[367,368] function[369,377] name[378,385] ([385,386] )[386,387] {[388,389] var[391,394] name[395,396] ;[396,397] return[399,405] ([406,407] name[407,408] =[409,410] name[411,415] ([415,416] )[416,417] )[417,418] ==/!=/===/!==[419,421] null[422,426] ?[427,428] void[429,433] num[434,435] :[436,437] name[438,439] .[439,440] name[440,446] ;[446,447] }[448,449] name[450,453] ([453,454] name[454,461] ([461,462] )[462,463] )[463,464] ;[464,465] name[466,469] ([469,470] name[470,479] ([479,480] )[480,481] )[481,482] ;[482,483] name[484,487] ([487,488] name[488,496] ([496,497] )[497,498] )[498,499] ;[499,500] name[501,504] ([504,505] name[505,512] ([512,513] )[513,514] )[514,515] ;[515,516] end=517
```

## parses: tree

```
Program[0,517] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,10] name="zero"
      init: ArrowFunctionExpression[13,20] expression
        body: Literal[19,20] value=0 raw="0"
  body[1]: VariableDeclaration[22,46] kind="const"
    declarations: VariableDeclarator[28,45]
      id: Identifier[28,32] name="none"
      init: ArrowFunctionExpression[35,45] expression
        body: Literal[41,45] raw="null"
  body[2]: FunctionDeclaration[47,91]
    id: Identifier[56,59] name="log"
    params: Identifier[60,65] name="value"
    body: BlockStatement[67,91]
      body: ExpressionStatement[70,89]
        expression: CallExpression[70,88]
          callee: MemberExpression[70,81]
            object: Identifier[70,77] name="console"
            property: Identifier[78,81] name="log"
          arguments: Identifier[82,87] name="value"
  body[3]: FunctionDeclaration[92,191]
    id: Identifier[101,108] name="element"
    body: BlockStatement[111,191]
      body[0]: VariableDeclaration[114,120] kind="var"
        declarations: VariableDeclarator[118,119]
          id: Identifier[118,119] name="a"
      body[1]: ReturnStatement[122,189]
        argument: ConditionalExpression[129,188]
          test: LogicalExpression[129,168] operator="||"
            left: BinaryExpression[129,152] operator="==="
              left: AssignmentExpression[130,142] operator="="
                left: Identifier[130,131] name="a"
                right: MemberExpression[134,142] computed
                  object: ArrayExpression[134,139]
                    elements[0]: null
                    elements[1]: Literal[137,138] value=0 raw="0"
                  property: Literal[140,141] value=1 raw="1"
              right: Literal[148,152] raw="null"
            right: BinaryExpression[156,168] operator="==="
              left: Identifier[156,157] name="a"
              right: UnaryExpression[162,168] prefix operator="void"
                argument: Literal[167,168] value=0 raw="0"
          consequent: UnaryExpression[171,177] prefix operator="void"
            argument: Literal[176,177] value=0 raw="0"
          alternate: MemberExpression[180,188]
            object: Identifier[180,181] name="a"
            property: Identifier[182,188] name="length"
  body[4]: FunctionDeclaration[192,282]
    id: Identifier[201,210] name="character"
    body: BlockStatement[213,282]
      body[0]: VariableDeclaration[216,222] kind="var"
        declarations: VariableDeclarator[220,221]
          id: Identifier[220,221] name="a"
      body[1]: ReturnStatement[224,280]
        argument: ConditionalExpression[231,279]
          test: BinaryExpression[231,259] operator="=="
            left: AssignmentExpression[232,250] operator="="
              left: Identifier[232,233] name="a"
              right: CallExpression[236,250]
                callee: MemberExpression[236,247]
                  object: Literal[236,240] value="ab" raw="\"ab\""
                  property: Identifier[241,247] name="charAt"
                arguments: Literal[248,249] value=1 raw="1"
            right: Literal[255,259] raw="null"
          consequent: UnaryExpression[262,268] prefix operator="void"
            argument: Literal[267,268] value=0 raw="0"
          alternate: MemberExpression[271,279]
            object: Identifier[271,272] name="a"
            property: Identifier[273,279] name="length"
  body[5]: FunctionDeclaration[283,368]
    id: Identifier[292,300] name="returned"
    body: BlockStatement[303,368]
      body[0]: VariableDeclaration[306,312] kind="var"
        declarations: VariableDeclarator[310,311]
          id: Identifier[310,311] name="a"
      body[1]: ReturnStatement[314,366]
        argument: ConditionalExpression[321,365]
          test: BinaryExpression[321,341] operator="!="
            left: AssignmentExpression[322,332] operator="="
              left: Identifier[322,323] name="a"
              right: CallExpression[326,332]
                callee: Identifier[326,330] name="zero"
            right: Literal[337,341] raw="null"
          consequent: CallExpression[344,356]
            callee: MemberExpression[344,354]
              object: Identifier[344,345] name="a"
              property: Identifier[346,354] name="toString"
          alternate: UnaryExpression[359,365] prefix operator="void"
            argument: Literal[364,365] value=0 raw="0"
  body[6]: FunctionDeclaration[369,449]
    id: Identifier[378,385] name="nothing"
    body: BlockStatement[388,449]
      body[0]: VariableDeclaration[391,397] kind="var"
        declarations: VariableDeclarator[395,396]
          id: Identifier[395,396] name="a"
      body[1]: ReturnStatement[399,447]
        argument: ConditionalExpression[406,446]
          test: BinaryExpression[406,426] operator="=="
            left: AssignmentExpression[407,417] operator="="
              left: Identifier[407,408] name="a"
              right: CallExpression[411,417]
                callee: Identifier[411,415] name="none"
            right: Literal[422,426] raw="null"
          consequent: UnaryExpression[429,435] prefix operator="void"
            argument: Literal[434,435] value=0 raw="0"
          alternate: MemberExpression[438,446]
            object: Identifier[438,439] name="a"
            property: Identifier[440,446] name="length"
  body[7]: ExpressionStatement[450,465]
    expression: CallExpression[450,464]
      callee: Identifier[450,453] name="log"
      arguments: CallExpression[454,463]
        callee: Identifier[454,461] name="element"
  body[8]: ExpressionStatement[466,483]
    expression: CallExpression[466,482]
      callee: Identifier[466,469] name="log"
      arguments: CallExpression[470,481]
        callee: Identifier[470,479] name="character"
  body[9]: ExpressionStatement[484,500]
    expression: CallExpression[484,499]
      callee: Identifier[484,487] name="log"
      arguments: CallExpression[488,498]
        callee: Identifier[488,496] name="returned"
  body[10]: ExpressionStatement[501,516]
    expression: CallExpression[501,515]
      callee: Identifier[501,504] name="log"
      arguments: CallExpression[505,514]
        callee: Identifier[505,512] name="nothing"
```

## prints {"mode":"beautify"}: code

```
const zero = () => 0;
const none = () => null;
function log(value) {
  console.log(value);
}
function element() {
  var a;
  return (a = [, 0][1]) === null || a === void 0 ? void 0 : a.length;
}
function character() {
  var a;
  return (a = "ab".charAt(1)) == null ? void 0 : a.length;
}
function returned() {
  var a;
  return (a = zero()) != null ? a.toString() : void 0;
}
function nothing() {
  var a;
  return (a = none()) == null ? void 0 : a.length;
}
log(element());
log(character());
log(returned());
log(nothing());
```

## prints {"mode":"minify"}: code

```
const zero=()=>0;const none=()=>null;function log(value){console.log(value)}function element(){var a;return(a=[,0][1])===null||a===void 0?void 0:a.length}function character(){var a;return(a="ab".charAt(1))==null?void 0:a.length}function returned(){var a;return(a=zero())!=null?a.toString():void 0}function nothing(){var a;return(a=none())==null?void 0:a.length}log(element());log(character());log(returned());log(nothing());
```

## prints {"mode":"minify","compress":{"ecma":2026},"mangle":true,"module":true,"ecma":2026}: code

```
function n(n){console.log(n)}n((0).length),n(`b`.length),n(`0`),n(void 0);
```

## prints {"mode":"copy"}: code

```
const zero = () => 0;
const none = () => null;
function log(value) {
	console.log(value);
}
function element() {
	var a;
	return (a = [, 0][1]) === null || a === void 0 ? void 0 : a.length;
}
function character() {
	var a;
	return (a = "ab".charAt(1)) == null ? void 0 : a.length;
}
function returned() {
	var a;
	return (a = zero()) != null ? a.toString() : void 0;
}
function nothing() {
	var a;
	return (a = none()) == null ? void 0 : a.length;
}
log(element());
log(character());
log(returned());
log(nothing());

```
