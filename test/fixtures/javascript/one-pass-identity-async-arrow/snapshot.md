## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] ([11,12] name[12,13] )[13,14] =>[15,17] name[18,19] ;[19,20] name[21,23] ([23,24] name[24,29] ([30,31] )[31,32] =>[33,35] {[36,37] name[39,46] .[46,47] name[47,50] ([50,51] string[51,58|52,57]="arrow" )[58,59] ;[59,60] }[61,62] )[62,63] ([63,64] )[64,65] ;[65,66] name[67,69] ([69,70] name[70,75] function[76,84] ([85,86] )[86,87] {[88,89] name[91,98] .[98,99] name[99,102] ([102,103] string[103,113|104,112]="function" )[113,114] ;[114,115] }[116,117] )[117,118] ([118,119] )[119,120] ;[120,121] name[122,124] ([124,125] name[125,130] ([131,132] )[132,133] =>[134,136] num[137,138] )[138,139] ([139,140] )[140,141] .[141,142] name[142,146] ([146,147] ([147,148] name[148,149] )[149,150] =>[151,153] name[154,161] .[161,162] name[162,165] ([165,166] string[166,173|167,172]="value" ,[173,174] name[175,176] )[176,177] )[177,178] ;[178,179] function[180,188] name[189,193] ([193,194] )[194,195] {[196,197] return[199,205] name[206,208] ([208,209] name[209,214] ([215,216] )[216,217] =>[218,220] typeof[221,227] this[228,232] )[232,233] ([233,234] )[234,235] ;[235,236] }[237,238] name[239,243] .[243,244] name[244,248] ([248,249] num[249,250] )[250,251] .[251,252] name[252,256] ([256,257] ([257,258] name[258,259] )[259,260] =>[261,263] name[264,271] .[271,272] name[272,275] ([275,276] string[276,282|277,281]="this" ,[282,283] name[284,285] )[285,286] )[286,287] ;[287,288] end=289
```

## parses: tree

```
Program[0,289] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,19] expression
        params: Identifier[12,13] name="x"
        body: Identifier[18,19] name="x"
  body[1]: ExpressionStatement[21,66]
    expression: CallExpression[21,65]
      callee: CallExpression[21,63]
        callee: Identifier[21,23] name="id"
        arguments: ArrowFunctionExpression[24,62] async
          body: BlockStatement[36,62]
            body: ExpressionStatement[39,60]
              expression: CallExpression[39,59]
                callee: MemberExpression[39,50]
                  object: Identifier[39,46] name="console"
                  property: Identifier[47,50] name="log"
                arguments: Literal[51,58] value="arrow" raw="\"arrow\""
  body[2]: ExpressionStatement[67,121]
    expression: CallExpression[67,120]
      callee: CallExpression[67,118]
        callee: Identifier[67,69] name="id"
        arguments: FunctionExpression[70,117] async
          body: BlockStatement[88,117]
            body: ExpressionStatement[91,115]
              expression: CallExpression[91,114]
                callee: MemberExpression[91,102]
                  object: Identifier[91,98] name="console"
                  property: Identifier[99,102] name="log"
                arguments: Literal[103,113] value="function" raw="\"function\""
  body[3]: ExpressionStatement[122,179]
    expression: CallExpression[122,178]
      callee: MemberExpression[122,146]
        object: CallExpression[122,141]
          callee: CallExpression[122,139]
            callee: Identifier[122,124] name="id"
            arguments: ArrowFunctionExpression[125,138] expression async
              body: Literal[137,138] value=7 raw="7"
        property: Identifier[142,146] name="then"
      arguments: ArrowFunctionExpression[147,177] expression
        params: Identifier[148,149] name="v"
        body: CallExpression[154,177]
          callee: MemberExpression[154,165]
            object: Identifier[154,161] name="console"
            property: Identifier[162,165] name="log"
          arguments[0]: Literal[166,173] value="value" raw="\"value\""
          arguments[1]: Identifier[175,176] name="v"
  body[4]: FunctionDeclaration[180,238]
    id: Identifier[189,193] name="read"
    body: BlockStatement[196,238]
      body: ReturnStatement[199,236]
        argument: CallExpression[206,235]
          callee: CallExpression[206,233]
            callee: Identifier[206,208] name="id"
            arguments: ArrowFunctionExpression[209,232] expression async
              body: UnaryExpression[221,232] prefix operator="typeof"
                argument: ThisExpression[228,232]
  body[5]: ExpressionStatement[239,288]
    expression: CallExpression[239,287]
      callee: MemberExpression[239,256]
        object: CallExpression[239,251]
          callee: MemberExpression[239,248]
            object: Identifier[239,243] name="read"
            property: Identifier[244,248] name="call"
          arguments: Literal[249,250] value=1 raw="1"
        property: Identifier[252,256] name="then"
      arguments: ArrowFunctionExpression[257,286] expression
        params: Identifier[258,259] name="v"
        body: CallExpression[264,286]
          callee: MemberExpression[264,275]
            object: Identifier[264,271] name="console"
            property: Identifier[272,275] name="log"
          arguments[0]: Literal[276,282] value="this" raw="\"this\""
          arguments[1]: Identifier[284,285] name="v"
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
id(
  async () => {
    console.log("arrow");
  }
)();
id(
  async function() {
    console.log("function");
  }
)();
id(async () => 7)().then(v => console.log("value", v));
function read() {
  return id(async () => typeof this)();
}
read.call(1).then(v => console.log("this", v));
```

## prints {"mode":"minify"}: code

```
const id=x=>x;id(async()=>{console.log("arrow")})();id(async function(){console.log("function")})();id(async()=>7)().then(v=>console.log("value",v));function read(){return id(async()=>typeof this)()}read.call(1).then(v=>console.log("this",v));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let id=x=>x;(async()=>{console.log("arrow")})(),id(async function(){console.log("function")})(),(async()=>7)().then(v=>console.log("value",v)),function(){return id(async()=>typeof this)()}.call(1).then(v=>console.log("this",v));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const id=x=>x;id(async()=>{console.log("arrow")})(),id(async function(){console.log("function")})(),id(async()=>7)().then(v=>console.log("value",v));function read(){return id(async()=>typeof this)()}read.call(1).then(v=>console.log("this",v));
```

## prints {"mode":"copy"}: code

```
const id = (x) => x;
id(async () => {
	console.log("arrow");
})();
id(async function () {
	console.log("function");
})();
id(async () => 7)().then((v) => console.log("value", v));
function read() {
	return id(async () => typeof this)();
}
read.call(1).then((v) => console.log("this", v));

```
