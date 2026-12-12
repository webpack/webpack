## tokenizes: tokens

```
comment[0,87|2,87|0,2]// function[88,96] name[97,102] ([102,103] )[103,104] {[105,106] var[108,111] name[112,113] =[114,115] ([116,117] )[117,118] =>[119,121] num[122,123] ;[123,124] return[126,132] name[133,134] ([134,135] )[135,136] +/-[137,138] name[139,140] ([140,141] )[141,142] ;[142,143] }[144,145] function[146,154] name[155,165] ([165,166] )[166,167] {[168,169] var[171,174] name[175,176] =[177,178] function[179,187] ([188,189] )[189,190] {[191,192] return[195,201] string[202,205|203,204]="x" ;[205,206] }[208,209] ;[209,210] return[212,218] name[219,220] ([220,221] )[221,222] +/-[223,224] name[225,226] ([226,227] )[227,228] ;[228,229] }[230,231] function[232,240] name[241,247] ([247,248] name[248,249] )[249,250] {[251,252] if[254,256] ([257,258] name[258,259] )[259,260] {[261,262] var[265,268] name[269,270] =[271,272] ([273,274] )[274,275] =>[276,278] num[279,280] ;[280,281] }[283,284] try[286,289] {[290,291] return[294,300] name[301,302] ([302,303] )[303,304] ;[304,305] }[307,308] catch[309,314] ([315,316] name[316,317] )[317,318] {[319,320] return[323,329] name[330,331] .[331,332] name[332,336] ;[336,337] }[339,340] }[341,342] function[343,351] name[352,358] ([358,359] )[359,360] {[361,362] try[364,367] {[368,369] return[372,378] name[379,380] ([380,381] )[381,382] ;[382,383] }[385,386] catch[387,392] ([393,394] name[394,395] )[395,396] {[397,398] return[401,407] name[408,409] .[409,410] name[410,414] ;[414,415] }[417,418] finally[419,426] {[427,428] var[431,434] name[435,436] =[437,438] ([439,440] )[440,441] =>[442,444] num[445,446] ;[446,447] }[449,450] }[451,452] function[453,461] name[462,467] ([467,468] )[468,469] {[470,471] var[473,476] name[477,478] =[479,480] ([481,482] )[482,483] =>[484,486] num[487,488] ;[488,489] name[491,492] =[493,494] ([495,496] )[496,497] =>[498,500] num[501,502] ;[502,503] return[505,511] name[512,513] ([513,514] )[514,515] ;[515,516] }[517,518] name[519,526] .[526,527] name[527,530] ([530,531] name[531,536] ([536,537] )[537,538] ,[538,539] name[540,550] ([550,551] )[551,552] ,[552,553] name[554,560] ([560,561] num[561,562] )[562,563] ,[563,564] name[565,571] ([571,572] num[572,573] )[573,574] ,[574,575] name[576,582] ([582,583] )[583,584] ,[584,585] name[586,591] ([591,592] )[592,593] )[593,594] ;[594,595] end=596
```

## parses: tree

```
Program[0,596] sourceType="module"
  body[0]: FunctionDeclaration[88,145]
    id: Identifier[97,102] name="arrow"
    body: BlockStatement[105,145]
      body[0]: VariableDeclaration[108,124] kind="var"
        declarations: VariableDeclarator[112,123]
          id: Identifier[112,113] name="h"
          init: ArrowFunctionExpression[116,123] expression
            body: Literal[122,123] value=0 raw="0"
      body[1]: ReturnStatement[126,143]
        argument: BinaryExpression[133,142] operator="+"
          left: CallExpression[133,136]
            callee: Identifier[133,134] name="h"
          right: CallExpression[139,142]
            callee: Identifier[139,140] name="h"
  body[1]: FunctionDeclaration[146,231]
    id: Identifier[155,165] name="expression"
    body: BlockStatement[168,231]
      body[0]: VariableDeclaration[171,210] kind="var"
        declarations: VariableDeclarator[175,209]
          id: Identifier[175,176] name="h"
          init: FunctionExpression[179,209]
            body: BlockStatement[191,209]
              body: ReturnStatement[195,206]
                argument: Literal[202,205] value="x" raw="\"x\""
      body[1]: ReturnStatement[212,229]
        argument: BinaryExpression[219,228] operator="+"
          left: CallExpression[219,222]
            callee: Identifier[219,220] name="h"
          right: CallExpression[225,228]
            callee: Identifier[225,226] name="h"
  body[2]: FunctionDeclaration[232,342]
    id: Identifier[241,247] name="branch"
    params: Identifier[248,249] name="c"
    body: BlockStatement[251,342]
      body[0]: IfStatement[254,284]
        test: Identifier[258,259] name="c"
        consequent: BlockStatement[261,284]
          body: VariableDeclaration[265,281] kind="var"
            declarations: VariableDeclarator[269,280]
              id: Identifier[269,270] name="h"
              init: ArrowFunctionExpression[273,280] expression
                body: Literal[279,280] value=0 raw="0"
      body[1]: TryStatement[286,340]
        block: BlockStatement[290,308]
          body: ReturnStatement[294,305]
            argument: CallExpression[301,304]
              callee: Identifier[301,302] name="h"
        handler: CatchClause[309,340]
          param: Identifier[316,317] name="e"
          body: BlockStatement[319,340]
            body: ReturnStatement[323,337]
              argument: MemberExpression[330,336]
                object: Identifier[330,331] name="e"
                property: Identifier[332,336] name="name"
  body[3]: FunctionDeclaration[343,452]
    id: Identifier[352,358] name="before"
    body: BlockStatement[361,452]
      body: TryStatement[364,450]
        block: BlockStatement[368,386]
          body: ReturnStatement[372,383]
            argument: CallExpression[379,382]
              callee: Identifier[379,380] name="h"
        handler: CatchClause[387,418]
          param: Identifier[394,395] name="e"
          body: BlockStatement[397,418]
            body: ReturnStatement[401,415]
              argument: MemberExpression[408,414]
                object: Identifier[408,409] name="e"
                property: Identifier[410,414] name="name"
        finalizer: BlockStatement[427,450]
          body: VariableDeclaration[431,447] kind="var"
            declarations: VariableDeclarator[435,446]
              id: Identifier[435,436] name="h"
              init: ArrowFunctionExpression[439,446] expression
                body: Literal[445,446] value=0 raw="0"
  body[4]: FunctionDeclaration[453,518]
    id: Identifier[462,467] name="reset"
    body: BlockStatement[470,518]
      body[0]: VariableDeclaration[473,489] kind="var"
        declarations: VariableDeclarator[477,488]
          id: Identifier[477,478] name="h"
          init: ArrowFunctionExpression[481,488] expression
            body: Literal[487,488] value=0 raw="0"
      body[1]: ExpressionStatement[491,503]
        expression: AssignmentExpression[491,502] operator="="
          left: Identifier[491,492] name="h"
          right: ArrowFunctionExpression[495,502] expression
            body: Literal[501,502] value=1 raw="1"
      body[2]: ReturnStatement[505,516]
        argument: CallExpression[512,515]
          callee: Identifier[512,513] name="h"
  body[5]: ExpressionStatement[519,595]
    expression: CallExpression[519,594]
      callee: MemberExpression[519,530]
        object: Identifier[519,526] name="console"
        property: Identifier[527,530] name="log"
      arguments[0]: CallExpression[531,538]
        callee: Identifier[531,536] name="arrow"
      arguments[1]: CallExpression[540,552]
        callee: Identifier[540,550] name="expression"
      arguments[2]: CallExpression[554,563]
        callee: Identifier[554,560] name="branch"
        arguments: Literal[561,562] value=1 raw="1"
      arguments[3]: CallExpression[565,574]
        callee: Identifier[565,571] name="branch"
        arguments: Literal[572,573] value=0 raw="0"
      arguments[4]: CallExpression[576,584]
        callee: Identifier[576,582] name="before"
      arguments[5]: CallExpression[586,593]
        callee: Identifier[586,591] name="reset"
```

## prints {"mode":"beautify"}: code

```
function arrow() {
  var h = () => 0;
  return h() + h();
}
function expression() {
  var h =
    function() {
      return "x";
    };
  return h() + h();
}
function branch(c) {
  if (c) {
    var h = () => 0;
  }
  try {
    return h();
  } catch (e) {
    return e.name;
  }
}
function before() {
  try {
    return h();
  } catch (e) {
    return e.name;
  } finally {
    var h = () => 0;
  }
}
function reset() {
  var h = () => 0;
  h = () => 1;
  return h();
}
console.log(arrow(), expression(), branch(1), branch(0), before(), reset());
```

## prints {"mode":"minify"}: code

```
function arrow(){var h=()=>0;return h()+h()}function expression(){var h=function(){return"x"};return h()+h()}function branch(c){if(c){var h=()=>0}try{return h()}catch(e){return e.name}}function before(){try{return h()}catch(e){return e.name}finally{var h=()=>0}}function reset(){var h=()=>0;h=()=>1;return h()}console.log(arrow(),expression(),branch(1),branch(0),before(),reset());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function arrow(){return 0}function expression(){return"xx"}function branch(c){if(c)var h=()=>0;try{return h()}catch(e){return e.name}}function before(){try{return h()}catch(e){return e.name}finally{var h=()=>0}}function reset(){return 1}console.log(arrow(),expression(),branch(1),branch(0),before(),reset());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
function branch(r){if(r)var n=()=>0;try{return n()}catch(r){return r.name}}console.log(0,"xx",branch(1),branch(0),function(){try{return r()}catch(r){return r.name}finally{var r=()=>0}}(),1);
```

## prints {"mode":"copy"}: code

```
// A `var` set at its function's top to a function returning a literal folds its calls.
function arrow() {
	var h = () => 0;
	return h() + h();
}
function expression() {
	var h = function () {
		return "x";
	};
	return h() + h();
}
function branch(c) {
	if (c) {
		var h = () => 0;
	}
	try {
		return h();
	} catch (e) {
		return e.name;
	}
}
function before() {
	try {
		return h();
	} catch (e) {
		return e.name;
	} finally {
		var h = () => 0;
	}
}
function reset() {
	var h = () => 0;
	h = () => 1;
	return h();
}
console.log(arrow(), expression(), branch(1), branch(0), before(), reset());

```
