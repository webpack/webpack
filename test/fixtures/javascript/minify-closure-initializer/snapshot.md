## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] )[21,22] {[23,24] return[26,32] ([33,34] function[34,42] ([43,44] )[44,45] {[46,47] const[50,55] name[56,61] =[62,63] [[64,65] num[65,66] ][66,67] ;[67,68] return[71,77] function[78,86] ([87,88] )[88,89] {[90,91] return[95,101] ++/--[102,104] name[104,109] [[109,110] num[110,111] ][111,112] ;[112,113] }[116,117] ;[117,118] }[120,121] )[121,122] ([122,123] )[123,124] ;[124,125] }[126,127] const[128,133] name[134,139] =[140,141] name[142,153] ([153,154] )[154,155] ;[155,156] const[157,162] name[163,169] =[170,171] name[172,183] ([183,184] )[184,185] ;[185,186] name[187,194] .[194,195] name[195,198] ([198,199] name[199,204] ([204,205] )[205,206] ,[206,207] name[208,213] ([213,214] )[214,215] ,[215,216] name[217,223] ([223,224] )[224,225] ,[225,226] name[227,232] .[232,233] name[233,237] )[237,238] ;[238,239] const[241,246] name[247,253] =[254,255] ([256,257] function[257,265] ([266,267] )[267,268] {[269,270] const[272,277] name[278,283] =[284,285] [[286,287] ][287,288] ;[288,289] return[291,297] function[298,306] ([307,308] )[308,309] {[310,311] name[314,319] =[320,321] [[322,323] ][323,324] ;[324,325] }[327,328] ;[328,329] }[330,331] )[331,332] ([332,333] )[333,334] ;[334,335] try[336,339] {[340,341] name[343,349] ([349,350] )[350,351] ;[351,352] }[353,354] catch[355,360] ([361,362] name[362,367] )[367,368] {[369,370] name[372,379] .[379,380] name[380,383] ([383,384] name[384,389] .[389,390] name[390,394] )[394,395] ;[395,396] }[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body[0]: FunctionDeclaration[0,127]
    id: Identifier[9,20] name="makeCounter"
    body: BlockStatement[23,127]
      body: ReturnStatement[26,125]
        argument: CallExpression[33,124]
          callee: FunctionExpression[34,121]
            body: BlockStatement[46,121]
              body[0]: VariableDeclaration[50,68] kind="const"
                declarations: VariableDeclarator[56,67]
                  id: Identifier[56,61] name="state"
                  init: ArrayExpression[64,67]
                    elements: Literal[65,66] value=0 raw="0"
              body[1]: ReturnStatement[71,118]
                argument: FunctionExpression[78,117]
                  body: BlockStatement[90,117]
                    body: ReturnStatement[95,113]
                      argument: UpdateExpression[102,112] prefix operator="++"
                        argument: MemberExpression[104,112] computed
                          object: Identifier[104,109] name="state"
                          property: Literal[110,111] value=0 raw="0"
  body[1]: VariableDeclaration[128,156] kind="const"
    declarations: VariableDeclarator[134,155]
      id: Identifier[134,139] name="first"
      init: CallExpression[142,155]
        callee: Identifier[142,153] name="makeCounter"
  body[2]: VariableDeclaration[157,186] kind="const"
    declarations: VariableDeclarator[163,185]
      id: Identifier[163,169] name="second"
      init: CallExpression[172,185]
        callee: Identifier[172,183] name="makeCounter"
  body[3]: ExpressionStatement[187,239]
    expression: CallExpression[187,238]
      callee: MemberExpression[187,198]
        object: Identifier[187,194] name="console"
        property: Identifier[195,198] name="log"
      arguments[0]: CallExpression[199,206]
        callee: Identifier[199,204] name="first"
      arguments[1]: CallExpression[208,215]
        callee: Identifier[208,213] name="first"
      arguments[2]: CallExpression[217,225]
        callee: Identifier[217,223] name="second"
      arguments[3]: MemberExpression[227,237]
        object: Identifier[227,232] name="first"
        property: Identifier[233,237] name="name"
  body[4]: VariableDeclaration[241,335] kind="const"
    declarations: VariableDeclarator[247,334]
      id: Identifier[247,253] name="assign"
      init: CallExpression[256,334]
        callee: FunctionExpression[257,331]
          body: BlockStatement[269,331]
            body[0]: VariableDeclaration[272,289] kind="const"
              declarations: VariableDeclarator[278,288]
                id: Identifier[278,283] name="state"
                init: ArrayExpression[286,288]
            body[1]: ReturnStatement[291,329]
              argument: FunctionExpression[298,328]
                body: BlockStatement[310,328]
                  body: ExpressionStatement[314,325]
                    expression: AssignmentExpression[314,324] operator="="
                      left: Identifier[314,319] name="state"
                      right: ArrayExpression[322,324]
  body[5]: TryStatement[336,398]
    block: BlockStatement[340,354]
      body: ExpressionStatement[343,352]
        expression: CallExpression[343,351]
          callee: Identifier[343,349] name="assign"
    handler: CatchClause[355,398]
      param: Identifier[362,367] name="error"
      body: BlockStatement[369,398]
        body: ExpressionStatement[372,396]
          expression: CallExpression[372,395]
            callee: MemberExpression[372,383]
              object: Identifier[372,379] name="console"
              property: Identifier[380,383] name="log"
            arguments: MemberExpression[384,394]
              object: Identifier[384,389] name="error"
              property: Identifier[390,394] name="name"
```

## prints {"mode":"beautify"}: code

```
function makeCounter() {
  return function () {
    const state = [0];
    return function () {
      return ++state[0];
    };
  }();
}
const first = makeCounter();
const second = makeCounter();
console.log(first(), first(), second(), first.name);

const assign =
  function () {
    const state = [];
    return function () {
      state = [];
    };
  }();
try {
  assign();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function makeCounter(){return function(){const state=[0];return function(){return++state[0]}}()}const first=makeCounter();const second=makeCounter();console.log(first(),first(),second(),first.name);const assign=function(){const state=[];return function(){state=[]}}();try{assign()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function makeCounter(){return function(state){return function(){return++state[0]}}([0])}const first=makeCounter(),second=makeCounter();console.log(first(),first(),second(),first.name);const assign=function(){const state=[];return function(){state=[]}}();try{assign()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false,"ecma":2020}: code

```
function makeCounter(){return(state=>function(){return++state[0]})([0])}const first=makeCounter(),second=makeCounter();console.log(first(),first(),second(),first.name);const assign=function(){const state=[];return function(){state=[]}}();try{assign()}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function makeCounter() {
	return (function () {
		const state = [0];
		return function () {
			return ++state[0];
		};
	})();
}
const first = makeCounter();
const second = makeCounter();
console.log(first(), first(), second(), first.name);

const assign = (function () {
	const state = [];
	return function () {
		state = [];
	};
})();
try {
	assign();
} catch (error) {
	console.log(error.name);
}

```
