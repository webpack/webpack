## tokenizes: tokens

```
function[0,8] name[9,21] ([21,22] name[22,25] )[25,26] {[27,28] if[30,32] ([33,34] name[34,37] </>/<=/>=[38,40] num[41,42] )[42,43] if[46,48] ([49,50] name[50,53] </>/<=/>=[54,56] num[57,67]=4294967295 )[67,68] return[69,75] this[76,80] .[80,81] name[81,84] ([84,85] name[85,88] )[88,89] ;[89,90] else[93,97] if[98,100] ([101,102] name[102,105] </>/<=/>=[106,107] +/-[108,109] num[109,119]=2147483648 )[119,120] return[121,127] this[128,132] .[132,133] name[133,136] ([136,137] name[137,140] )[140,141] ;[141,142] }[143,144] var[145,148] name[149,153] =[154,155] {[156,157] name[159,162] ([162,163] name[163,168] )[168,169] {[170,171] return[172,178] string[179,185|180,184]="u32:" +/-[186,187] typeof[188,194] name[195,200] ;[200,201] }[202,203] ,[203,204] name[206,209] ([209,210] name[210,215] )[215,216] {[217,218] return[219,225] string[226,232|227,231]="n32:" +/-[233,234] typeof[235,241] name[242,247] ;[247,248] }[249,250] }[251,252] ;[252,253] for[254,257] ([258,259] var[259,262] name[263,268] name[269,271] [[272,273] num[273,274] ,[274,275] num[276,286]=4294967295 ,[286,287] num[288,299]=4294967296 ,[299,300] +/-[301,302] num[302,312]=2147483648 ,[312,313] name[314,317] ,[317,318] name[319,327] ][327,328] )[328,329] {[330,331] name[333,340] .[340,341] name[341,344] ([344,345] name[345,357] .[357,358] name[358,362] ([362,363] name[363,367] ,[367,368] name[369,374] )[374,375] )[375,376] ;[376,377] }[378,379] var[380,383] name[384,389] =[390,391] num[392,393] ;[393,394] var[395,398] name[399,407] =[408,409] {[410,411] name[413,420] ([420,421] )[421,422] {[423,424] name[427,434] .[434,435] name[435,438] ([438,439] string[439,448|440,447]="convert" ,[448,449] ++/--[450,452] name[452,457] )[457,458] ;[458,459] return[462,468] [[469,470] num[470,471] ,[471,472] num[473,477]=100000000000000000000 ,[477,478] +/-[479,480] num[480,481] ][481,482] [[482,483] name[483,488] +/-[489,490] num[491,492] ][492,493] ;[493,494] }[496,497] }[498,499] ;[499,500] name[501,508] .[508,509] name[509,512] ([512,513] name[513,525] .[525,526] name[526,530] ([530,531] name[531,535] ,[535,536] name[537,545] )[545,546] )[546,547] ;[547,548] end=549
```

## parses: tree

```
Program[0,549] sourceType="module"
  body[0]: FunctionDeclaration[0,144]
    id: Identifier[9,21] name="writeInteger"
    params: Identifier[22,25] name="int"
    body: BlockStatement[27,144]
      body: IfStatement[30,142]
        test: BinaryExpression[34,42] operator=">="
          left: Identifier[34,37] name="int"
          right: Literal[41,42] value=0 raw="0"
        consequent: IfStatement[46,142]
          test: BinaryExpression[50,67] operator="<="
            left: Identifier[50,53] name="int"
            right: Literal[57,67] value=4294967295 raw="0xffffffff"
          consequent: ReturnStatement[69,90]
            argument: CallExpression[76,89]
              callee: MemberExpression[76,84]
                object: ThisExpression[76,80]
                property: Identifier[81,84] name="u32"
              arguments: Identifier[85,88] name="int"
          alternate: IfStatement[98,142]
            test: BinaryExpression[102,119] operator=">"
              left: Identifier[102,105] name="int"
              right: UnaryExpression[108,119] prefix operator="-"
                argument: Literal[109,119] value=2147483648 raw="0x80000000"
            consequent: ReturnStatement[121,142]
              argument: CallExpression[128,141]
                callee: MemberExpression[128,136]
                  object: ThisExpression[128,132]
                  property: Identifier[133,136] name="n32"
                arguments: Identifier[137,140] name="int"
  body[1]: VariableDeclaration[145,253] kind="var"
    declarations: VariableDeclarator[149,252]
      id: Identifier[149,153] name="sink"
      init: ObjectExpression[156,252]
        properties[0]: Property[159,203] method kind="init"
          key: Identifier[159,162] name="u32"
          value: FunctionExpression[162,203]
            params: Identifier[163,168] name="value"
            body: BlockStatement[170,203]
              body: ReturnStatement[172,201]
                argument: BinaryExpression[179,200] operator="+"
                  left: Literal[179,185] value="u32:" raw="\"u32:\""
                  right: UnaryExpression[188,200] prefix operator="typeof"
                    argument: Identifier[195,200] name="value"
        properties[1]: Property[206,250] method kind="init"
          key: Identifier[206,209] name="n32"
          value: FunctionExpression[209,250]
            params: Identifier[210,215] name="value"
            body: BlockStatement[217,250]
              body: ReturnStatement[219,248]
                argument: BinaryExpression[226,247] operator="+"
                  left: Literal[226,232] value="n32:" raw="\"n32:\""
                  right: UnaryExpression[235,247] prefix operator="typeof"
                    argument: Identifier[242,247] name="value"
  body[2]: ForOfStatement[254,379]
    left: VariableDeclaration[259,268] kind="var"
      declarations: VariableDeclarator[263,268]
        id: Identifier[263,268] name="value"
    right: ArrayExpression[272,328]
      elements[0]: Literal[273,274] value=0 raw="0"
      elements[1]: Literal[276,286] value=4294967295 raw="0xffffffff"
      elements[2]: Literal[288,299] value=4294967296 raw="0x100000000"
      elements[3]: UnaryExpression[301,312] prefix operator="-"
        argument: Literal[302,312] value=2147483648 raw="0x80000000"
      elements[4]: Identifier[314,317] name="NaN"
      elements[5]: Identifier[319,327] name="Infinity"
    body: BlockStatement[330,379]
      body: ExpressionStatement[333,377]
        expression: CallExpression[333,376]
          callee: MemberExpression[333,344]
            object: Identifier[333,340] name="console"
            property: Identifier[341,344] name="log"
          arguments: CallExpression[345,375]
            callee: MemberExpression[345,362]
              object: Identifier[345,357] name="writeInteger"
              property: Identifier[358,362] name="call"
            arguments[0]: Identifier[363,367] name="sink"
            arguments[1]: Identifier[369,374] name="value"
  body[3]: VariableDeclaration[380,394] kind="var"
    declarations: VariableDeclarator[384,393]
      id: Identifier[384,389] name="reads"
      init: Literal[392,393] value=0 raw="0"
  body[4]: VariableDeclaration[395,500] kind="var"
    declarations: VariableDeclarator[399,499]
      id: Identifier[399,407] name="changing"
      init: ObjectExpression[410,499]
        properties: Property[413,497] method kind="init"
          key: Identifier[413,420] name="valueOf"
          value: FunctionExpression[420,497]
            body: BlockStatement[423,497]
              body[0]: ExpressionStatement[427,459]
                expression: CallExpression[427,458]
                  callee: MemberExpression[427,438]
                    object: Identifier[427,434] name="console"
                    property: Identifier[435,438] name="log"
                  arguments[0]: Literal[439,448] value="convert" raw="\"convert\""
                  arguments[1]: UpdateExpression[450,457] prefix operator="++"
                    argument: Identifier[452,457] name="reads"
              body[1]: ReturnStatement[462,494]
                argument: MemberExpression[469,493] computed
                  object: ArrayExpression[469,482]
                    elements[0]: Literal[470,471] value=1 raw="1"
                    elements[1]: Literal[473,477] value=100000000000000000000 raw="1e20"
                    elements[2]: UnaryExpression[479,481] prefix operator="-"
                      argument: Literal[480,481] value=1 raw="1"
                  property: BinaryExpression[483,492] operator="-"
                    left: Identifier[483,488] name="reads"
                    right: Literal[491,492] value=1 raw="1"
  body[5]: ExpressionStatement[501,548]
    expression: CallExpression[501,547]
      callee: MemberExpression[501,512]
        object: Identifier[501,508] name="console"
        property: Identifier[509,512] name="log"
      arguments: CallExpression[513,546]
        callee: MemberExpression[513,530]
          object: Identifier[513,525] name="writeInteger"
          property: Identifier[526,530] name="call"
        arguments[0]: Identifier[531,535] name="sink"
        arguments[1]: Identifier[537,545] name="changing"
```

## prints {"mode":"beautify"}: code

```
function writeInteger(int) {
  if (int >= 0) if (int <= 4294967295) return this.u32(int); else if (
    int > -2147483648
  ) return this.n32(int);
}
var sink =
  {
    u32(value) {
      return "u32:" + typeof value;
    },
    n32(value) {
      return "n32:" + typeof value;
    }
  };
for (var value of [0, 4294967295, 4294967296, -2147483648, NaN, Infinity]) {
  console.log(writeInteger.call(sink, value));
}
var reads = 0;
var changing =
  {
    valueOf() {
      console.log("convert", ++reads);
      return [1, 1e20, -1][reads - 1];
    }
  };
console.log(writeInteger.call(sink, changing));
```

## prints {"mode":"minify"}: code

```
function writeInteger(int){if(int>=0)if(int<=0xffffffff)return this.u32(int);else if(int>-0x80000000)return this.n32(int)}var sink={u32(value){return"u32:"+typeof value},n32(value){return"n32:"+typeof value}};for(var value of[0,0xffffffff,4294967296,-0x80000000,NaN,Infinity]){console.log(writeInteger.call(sink,value))}var reads=0;var changing={valueOf(){console.log("convert",++reads);return[1,1e20,-1][reads-1]}};console.log(writeInteger.call(sink,changing));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":false}: code

```
function writeInteger(int){if(int>=0){if(int<=0xffffffff)return this.u32(int);if(int>-0x80000000)return this.n32(int)}}var sink={u32(value){return`u32:`+typeof value},n32(value){return`n32:`+typeof value}};for(var value of[0,0xffffffff,4294967296,-0x80000000,NaN,1/0])console.log(writeInteger.call(sink,value));var reads=0,changing={valueOf:()=>(console.log(`convert`,++reads),[1,1e20,-1][reads-1])};console.log(writeInteger.call(sink,changing));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{},"mangle":true}: code

```
function writeInteger(e){if(e>=0){if(e<=0xffffffff)return this.u32(e);if(e>-0x80000000)return this.n32(e)}}var sink={u32(e){return`u32:`+typeof e},n32(e){return`n32:`+typeof e}};for(var value of[0,0xffffffff,4294967296,-0x80000000,NaN,1/0])console.log(writeInteger.call(sink,value));var reads=0,changing={valueOf:()=>(console.log(`convert`,++reads),[1,1e20,-1][reads-1])};console.log(writeInteger.call(sink,changing));
```

## prints {"mode":"copy"}: code

```
function writeInteger(int) {
	if (int >= 0)
		if (int <= 0xffffffff) return this.u32(int);
		else if (int > -0x80000000) return this.n32(int);
}
var sink = {
	u32(value) { return "u32:" + typeof value; },
	n32(value) { return "n32:" + typeof value; }
};
for (var value of [0, 0xffffffff, 0x100000000, -0x80000000, NaN, Infinity]) {
	console.log(writeInteger.call(sink, value));
}
var reads = 0;
var changing = {
	valueOf() {
		console.log("convert", ++reads);
		return [1, 1e20, -1][reads - 1];
	}
};
console.log(writeInteger.call(sink, changing));

```
