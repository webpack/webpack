## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,24] .[24,25] name[25,27] ;[27,28] export[29,35] const[36,41] name[42,47] =[48,49] name[50,55] ;[55,56] export[57,63] function[64,72] name[73,80] ([80,81] )[81,82] {[83,84] var[86,89] name[90,96] =[97,98] name[99,104] ;[104,105] return[107,113] name[114,120] ;[120,121] }[122,123] export[124,130] class[131,136] name[137,142] {[143,144] }[144,145] name[146,149] name[150,155] =[156,157] num[158,159] var[160,163] name[164,176] [[177,178] num[178,179] ][179,180] .[180,181] name[181,188] ([188,189] ([189,190] name[190,191] )[191,192] =>[193,195] {[196,197] name[199,204] _=[205,207] name[208,209] ;[209,210] }[211,212] )[212,213] ;[213,214] if[215,217] ([218,219] name[219,224] )[224,225] {[226,227] const[229,234] name[235,240] =[241,242] num[243,244] ;[244,245] var[247,250] name[251,257] =[258,259] name[260,265] ;[265,266] }[267,268] export[269,275] name[276,281] function[282,290] name[291,296] ([296,297] )[297,298] {[299,300] }[300,301] if[302,304] ([305,306] name[306,311] )[311,312] {[313,314] function[316,324] name[325,330] ([330,331] )[331,332] {[333,334] }[334,335] name[337,342] ([342,343] )[343,344] ;[344,345] }[346,347] for[348,351] ([352,353] name[353,358] =[359,360] num[361,362] ;[362,363] name[364,369] </>/<=/>=[370,371] num[372,373] ;[373,374] name[375,380] ++/--[380,382] )[382,383] name[384,389] ++/--[389,391] ;[391,392] try[393,396] {[397,398] name[400,405] ++/--[405,407] ;[407,408] }[409,410] finally[411,418] {[419,420] name[422,427] ++/--[427,429] ;[429,430] }[431,432] export[433,439] default[440,447] name[448,453] +/-[454,455] num[456,457] ;[457,458] end=459
```

## parses: tree

```
Program[0,459] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,11] name="value"
      init: MemberExpression[14,27]
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,27] name="v1"
  body[1]: ExportNamedDeclaration[29,56]
    declaration: VariableDeclaration[36,56] kind="const"
      declarations: VariableDeclarator[42,55]
        id: Identifier[42,47] name="first"
        init: Identifier[50,55] name="value"
  body[2]: ExportNamedDeclaration[57,123]
    declaration: FunctionDeclaration[64,123]
      id: Identifier[73,80] name="hoisted"
      body: BlockStatement[83,123]
        body[0]: VariableDeclaration[86,105] kind="var"
          declarations: VariableDeclarator[90,104]
            id: Identifier[90,96] name="scoped"
            init: Identifier[99,104] name="first"
        body[1]: ReturnStatement[107,121]
          argument: Identifier[114,120] name="scoped"
  body[3]: ExportNamedDeclaration[124,145]
    declaration: ClassDeclaration[131,145]
      id: Identifier[137,142] name="Point"
      body: ClassBody[143,145]
  body[4]: VariableDeclaration[146,159] kind="let"
    declarations: VariableDeclarator[150,159]
      id: Identifier[150,155] name="count"
      init: Literal[158,159] value=0 raw="0"
  body[5]: VariableDeclaration[160,176] kind="var"
    declarations: VariableDeclarator[164,176]
      id: Identifier[164,176] name="unterminated"
  body[6]: ExpressionStatement[177,214]
    expression: CallExpression[177,213]
      callee: MemberExpression[177,188]
        object: ArrayExpression[177,180]
          elements: Literal[178,179] value=1 raw="1"
        property: Identifier[181,188] name="forEach"
      arguments: ArrowFunctionExpression[189,212]
        params: Identifier[190,191] name="n"
        body: BlockStatement[196,212]
          body: ExpressionStatement[199,210]
            expression: AssignmentExpression[199,209] operator="+="
              left: Identifier[199,204] name="count"
              right: Identifier[208,209] name="n"
  body[7]: IfStatement[215,268]
    test: Identifier[219,224] name="count"
    consequent: BlockStatement[226,268]
      body[0]: VariableDeclaration[229,245] kind="const"
        declarations: VariableDeclarator[235,244]
          id: Identifier[235,240] name="local"
          init: Literal[243,244] value=1 raw="1"
      body[1]: VariableDeclaration[247,266] kind="var"
        declarations: VariableDeclarator[251,265]
          id: Identifier[251,257] name="nested"
          init: Identifier[260,265] name="local"
  body[8]: ExportNamedDeclaration[269,301]
    declaration: FunctionDeclaration[276,301] async
      id: Identifier[291,296] name="later"
      body: BlockStatement[299,301]
  body[9]: IfStatement[302,347]
    test: Identifier[306,311] name="count"
    consequent: BlockStatement[313,347]
      body[0]: FunctionDeclaration[316,335]
        id: Identifier[325,330] name="local"
        body: BlockStatement[333,335]
      body[1]: ExpressionStatement[337,345]
        expression: CallExpression[337,344]
          callee: Identifier[337,342] name="local"
  body[10]: ForStatement[348,392]
    init: AssignmentExpression[353,362] operator="="
      left: Identifier[353,358] name="index"
      right: Literal[361,362] value=0 raw="0"
    test: BinaryExpression[364,373] operator="<"
      left: Identifier[364,369] name="index"
      right: Literal[372,373] value=1 raw="1"
    update: UpdateExpression[375,382] operator="++"
      argument: Identifier[375,380] name="index"
    body: ExpressionStatement[384,392]
      expression: UpdateExpression[384,391] operator="++"
        argument: Identifier[384,389] name="count"
  body[11]: TryStatement[393,432]
    block: BlockStatement[397,410]
      body: ExpressionStatement[400,408]
        expression: UpdateExpression[400,407] operator="++"
          argument: Identifier[400,405] name="count"
    finalizer: BlockStatement[419,432]
      body: ExpressionStatement[422,430]
        expression: UpdateExpression[422,429] operator="++"
          argument: Identifier[422,427] name="count"
  body[12]: ExportDefaultDeclaration[433,458]
    declaration: BinaryExpression[448,457] operator="+"
      left: Identifier[448,453] name="count"
      right: Literal[456,457] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const value = globalThis.v1;
export const first = value;
export function hoisted() {
  var scoped = first;
  return scoped;
}
export class Point {}
let count = 0;
var unterminated;
[1].forEach((n) => {
  count += n;
});
if (count) {
  const local = 1;
  var nested = local;
}
export async function later() {}
if (count) {
  function local() {}
  local();
}
for (index = 0; index < 1; index++) count++;
try {
  count++;
} finally {
  count++;
}
export default count + 1;
```

## prints {"mode":"minify"}: code

```
const value=globalThis.v1;export const first=value;export function hoisted(){var scoped=first;return scoped}export class Point{}let count=0;var unterminated;[1].forEach(n=>{count+=n});if(count){const local=1;var nested=local}export async function later(){}if(count){function local(){}local()}for(index=0;index<1;index++)count++;try{count++}finally{count++}export default count+1;
```

## prints {"mode":"copy"}: code

```
const value = globalThis.v1;
export const first = value;
export function hoisted() {
	var scoped = first;
	return scoped;
}
export class Point {}
let count = 0
var unterminated
[1].forEach((n) => {
	count += n;
});
if (count) {
	const local = 1;
	var nested = local;
}
export async function later() {}
if (count) {
	function local() {}
	local();
}
for (index = 0; index < 1; index++) count++;
try {
	count++;
} finally {
	count++;
}
export default count + 1;

```
