## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,51] )[51,52] ;[52,53] return[55,61] name[62,67] ;[67,68] }[69,70] function[71,79] name[80,86] ([86,87] name[87,88] ,[88,89] name[90,91] )[91,92] {[93,94] name[96,97] =[98,99] name[100,101] ;[101,102] name[104,105] =[106,107] name[108,109] ;[109,110] name[112,113] _=[114,116] name[117,118] ;[118,119] return[121,127] [[128,129] name[129,130] ,[130,131] name[132,133] ][133,134] ;[134,135] }[136,137] function[138,146] name[147,153] ([153,154] name[154,155] ,[155,156] name[157,158] )[158,159] {[160,161] name[163,164] =[165,166] name[167,170] ([170,171] num[171,172] )[172,173] ;[173,174] name[176,177] =[178,179] name[180,183] ([183,184] name[184,185] )[185,186] ;[186,187] name[189,190] _=[191,193] name[194,195] ;[195,196] return[198,204] [[205,206] name[206,207] ,[207,208] name[209,210] ][210,211] ;[211,212] }[213,214] function[215,223] name[224,230] ([230,231] name[231,232] ,[232,233] name[234,235] )[235,236] {[237,238] name[240,241] =[242,243] name[244,245] +/-[246,247] num[248,249] ;[249,250] name[252,253] =[254,255] name[256,257] ==/!=/===/!==[258,260] null[261,265] ?[266,267] name[268,269] :[270,271] num[272,273] ;[273,274] name[276,277] _=[278,280] name[281,282] ;[282,283] return[285,291] [[292,293] name[293,294] ,[294,295] name[296,297] ][297,298] ;[298,299] }[300,301] name[302,309] .[309,310] name[310,313] ([313,314] name[314,320] ([320,321] num[321,322] ,[322,323] num[324,325] )[325,326] ,[326,327] name[328,334] ([334,335] num[335,336] ,[336,337] num[338,339] )[339,340] ,[340,341] name[342,348] ([348,349] num[349,350] ,[350,351] num[352,353] )[353,354] ,[354,355] name[356,359] )[359,360] ;[360,361] end=362
```

## parses: tree

```
Program[0,362] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,70]
    id: Identifier[23,26] name="get"
    params: Identifier[27,32] name="value"
    body: BlockStatement[34,70]
      body[0]: ExpressionStatement[37,53]
        expression: CallExpression[37,52]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,51] name="value"
      body[1]: ReturnStatement[55,68]
        argument: Identifier[62,67] name="value"
  body[2]: FunctionDeclaration[71,137]
    id: Identifier[80,86] name="copied"
    params[0]: Identifier[87,88] name="x"
    params[1]: Identifier[90,91] name="y"
    body: BlockStatement[93,137]
      body[0]: ExpressionStatement[96,102]
        expression: AssignmentExpression[96,101] operator="="
          left: Identifier[96,97] name="y"
          right: Identifier[100,101] name="x"
      body[1]: ExpressionStatement[104,110]
        expression: AssignmentExpression[104,109] operator="="
          left: Identifier[104,105] name="x"
          right: Identifier[108,109] name="y"
      body[2]: ExpressionStatement[112,119]
        expression: AssignmentExpression[112,118] operator="+="
          left: Identifier[112,113] name="y"
          right: Identifier[117,118] name="x"
      body[3]: ReturnStatement[121,135]
        argument: ArrayExpression[128,134]
          elements[0]: Identifier[129,130] name="x"
          elements[1]: Identifier[132,133] name="y"
  body[3]: FunctionDeclaration[138,214]
    id: Identifier[147,153] name="called"
    params[0]: Identifier[154,155] name="x"
    params[1]: Identifier[157,158] name="y"
    body: BlockStatement[160,214]
      body[0]: ExpressionStatement[163,174]
        expression: AssignmentExpression[163,173] operator="="
          left: Identifier[163,164] name="y"
          right: CallExpression[167,173]
            callee: Identifier[167,170] name="get"
            arguments: Literal[171,172] value=4 raw="4"
      body[1]: ExpressionStatement[176,187]
        expression: AssignmentExpression[176,186] operator="="
          left: Identifier[176,177] name="x"
          right: CallExpression[180,186]
            callee: Identifier[180,183] name="get"
            arguments: Identifier[184,185] name="y"
      body[2]: ExpressionStatement[189,196]
        expression: AssignmentExpression[189,195] operator="+="
          left: Identifier[189,190] name="y"
          right: Identifier[194,195] name="x"
      body[3]: ReturnStatement[198,212]
        argument: ArrayExpression[205,211]
          elements[0]: Identifier[206,207] name="x"
          elements[1]: Identifier[209,210] name="y"
  body[4]: FunctionDeclaration[215,301]
    id: Identifier[224,230] name="chosen"
    params[0]: Identifier[231,232] name="x"
    params[1]: Identifier[234,235] name="y"
    body: BlockStatement[237,301]
      body[0]: ExpressionStatement[240,250]
        expression: AssignmentExpression[240,249] operator="="
          left: Identifier[240,241] name="y"
          right: BinaryExpression[244,249] operator="+"
            left: Identifier[244,245] name="x"
            right: Literal[248,249] value=1 raw="1"
      body[1]: ExpressionStatement[252,274]
        expression: AssignmentExpression[252,273] operator="="
          left: Identifier[252,253] name="x"
          right: ConditionalExpression[256,273]
            test: BinaryExpression[256,265] operator="!="
              left: Identifier[256,257] name="y"
              right: Literal[261,265] raw="null"
            consequent: Identifier[268,269] name="y"
            alternate: Literal[272,273] value=1 raw="1"
      body[2]: ExpressionStatement[276,283]
        expression: AssignmentExpression[276,282] operator="-="
          left: Identifier[276,277] name="y"
          right: Identifier[281,282] name="x"
      body[3]: ReturnStatement[285,299]
        argument: ArrayExpression[292,298]
          elements[0]: Identifier[293,294] name="x"
          elements[1]: Identifier[296,297] name="y"
  body[5]: ExpressionStatement[302,361]
    expression: CallExpression[302,360]
      callee: MemberExpression[302,313]
        object: Identifier[302,309] name="console"
        property: Identifier[310,313] name="log"
      arguments[0]: CallExpression[314,326]
        callee: Identifier[314,320] name="copied"
        arguments[0]: Literal[321,322] value=2 raw="2"
        arguments[1]: Literal[324,325] value=3 raw="3"
      arguments[1]: CallExpression[328,340]
        callee: Identifier[328,334] name="called"
        arguments[0]: Literal[335,336] value=2 raw="2"
        arguments[1]: Literal[338,339] value=3 raw="3"
      arguments[2]: CallExpression[342,354]
        callee: Identifier[342,348] name="chosen"
        arguments[0]: Literal[349,350] value=5 raw="5"
        arguments[1]: Literal[352,353] value=9 raw="9"
      arguments[3]: Identifier[356,359] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function get(value) {
  log.push(value);
  return value;
}
function copied(x, y) {
  y = x;
  x = y;
  y += x;
  return [x, y];
}
function called(x, y) {
  y = get(4);
  x = get(y);
  y += x;
  return [x, y];
}
function chosen(x, y) {
  y = x + 1;
  x = y != null ? y : 1;
  y -= x;
  return [x, y];
}
console.log(copied(2, 3), called(2, 3), chosen(5, 9), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function get(value){log.push(value);return value}function copied(x,y){y=x;x=y;y+=x;return[x,y]}function called(x,y){y=get(4);x=get(y);y+=x;return[x,y]}function chosen(x,y){y=x+1;x=y!=null?y:1;y-=x;return[x,y]}console.log(copied(2,3),called(2,3),chosen(5,9),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function get(e){return log.push(e),e}function copied(e,n){return e=n=e,n+=e,[e,n]}function called(e,n){return n=get(4),n+=e=get(n),[e,n]}function chosen(e,n){return e=(n=e+1)==null?1:n,n-=e,[e,n]}console.log(copied(2,3),called(2,3),chosen(5,9),log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
var log=[];function get(value){return log.push(value),value}console.log(function(x,y){return x=y=x,y+=x,[x,y]}(2,3),function(x,y){return x=get(y=get(4)),y+=x,[x,y]}(2,3),function(x,y){return x=(y=x+1)==null?1:y,y-=x,[x,y]}(5,9),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function get(value) {
	log.push(value);
	return value;
}
function copied(x, y) {
	y = x;
	x = y;
	y += x;
	return [x, y];
}
function called(x, y) {
	y = get(4);
	x = get(y);
	y += x;
	return [x, y];
}
function chosen(x, y) {
	y = x + 1;
	x = y != null ? y : 1;
	y -= x;
	return [x, y];
}
console.log(copied(2, 3), called(2, 3), chosen(5, 9), log);

```
