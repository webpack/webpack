## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] name[19,22] name[23,29] =[30,31] true[32,36] ;[36,37] name[38,41] name[42,47] =[48,49] num[50,51] ;[51,52] name[53,59] .[59,60] name[60,74] ([74,75] name[75,85] ,[85,86] string[87,90|88,89]="a" ,[90,91] {[92,93] name[95,107] :[107,108] true[109,113] ,[113,114] name[116,119] ([119,120] )[120,121] {[122,123] name[124,130] .[130,131] name[131,135] ([135,136] string[136,144|137,143]="read a" )[144,145] ;[145,146] return[147,153] name[154,160] ?[161,162] ++/--[163,165] name[165,170] :[171,172] num[173,174] ;[174,175] }[176,177] ,[177,178] name[180,183] ([183,184] name[184,189] )[189,190] {[191,192] name[193,199] .[199,200] name[200,204] ([204,205] string[205,213|206,212]="set a " +/-[214,215] name[216,221] )[221,222] ;[222,223] }[224,225] }[226,227] )[227,228] ;[228,229] name[230,236] .[236,237] name[237,251] ([251,252] name[252,262] ,[262,263] string[264,267|265,266]="b" ,[267,268] {[269,270] name[272,284] :[284,285] true[286,290] ,[290,291] name[293,296] ([296,297] )[297,298] {[299,300] name[301,307] .[307,308] name[308,312] ([312,313] string[313,321|314,320]="read b" )[321,322] ;[322,323] return[324,330] num[331,332] ;[332,333] }[334,335] }[336,337] )[337,338] ;[338,339] name[340,346] .[346,347] name[347,361] ([361,362] name[362,372] ,[372,373] string[374,377|375,376]="c" ,[377,378] {[379,380] name[382,394] :[394,395] true[396,400] ,[400,401] name[403,406] ([406,407] )[407,408] {[409,410] name[411,417] .[417,418] name[418,422] ([422,423] string[423,431|424,430]="read c" )[431,432] ;[432,433] return[434,440] num[441,442] ;[442,443] }[444,445] ,[445,446] name[448,451] ([451,452] name[452,457] )[457,458] {[459,460] name[461,467] .[467,468] name[468,472] ([472,473] string[473,481|474,480]="set c " +/-[482,483] name[484,489] )[489,490] ;[490,491] }[492,493] }[494,495] )[495,496] ;[496,497] function[498,506] name[507,511] ([511,512] )[512,513] {[514,515] name[517,518] =[519,520] name[521,522] ;[522,523] if[525,527] ([528,529] name[529,530] )[530,531] return[532,538] name[539,540] ;[540,541] if[543,545] ([546,547] name[547,548] )[548,549] name[550,551] =[552,553] name[554,555] ;[555,556] return[558,564] name[565,566] ;[566,567] }[568,569] name[570,577] .[577,578] name[578,581] ([581,582] name[582,586] ([586,587] )[587,588] ,[588,589] name[590,596] .[596,597] name[597,601] ([601,602] string[602,605|603,604]="," )[605,606] )[606,607] ;[607,608] name[609,615] =[616,617] false[618,623] ;[623,624] name[625,631] .[631,632] name[632,638] =[639,640] num[641,642] ;[642,643] name[644,651] .[651,652] name[652,655] ([655,656] name[656,660] ([660,661] )[661,662] ,[662,663] name[664,670] .[670,671] name[671,675] ([675,676] string[676,679|677,678]="," )[679,680] )[680,681] ;[681,682] end=683
```

## parses: tree

```
Program[0,683] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: VariableDeclaration[19,37] kind="let"
    declarations: VariableDeclarator[23,36]
      id: Identifier[23,29] name="truthy"
      init: Literal[32,36] value=true raw="true"
  body[2]: VariableDeclaration[38,52] kind="let"
    declarations: VariableDeclarator[42,51]
      id: Identifier[42,47] name="reads"
      init: Literal[50,51] value=0 raw="0"
  body[3]: ExpressionStatement[53,229]
    expression: CallExpression[53,228]
      callee: MemberExpression[53,74]
        object: Identifier[53,59] name="Object"
        property: Identifier[60,74] name="defineProperty"
      arguments[0]: Identifier[75,85] name="globalThis"
      arguments[1]: Literal[87,90] value="a" raw="\"a\""
      arguments[2]: ObjectExpression[92,227]
        properties[0]: Property[95,113] kind="init"
          key: Identifier[95,107] name="configurable"
          value: Literal[109,113] value=true raw="true"
        properties[1]: Property[116,177] method kind="init"
          key: Identifier[116,119] name="get"
          value: FunctionExpression[119,177]
            body: BlockStatement[122,177]
              body[0]: ExpressionStatement[124,146]
                expression: CallExpression[124,145]
                  callee: MemberExpression[124,135]
                    object: Identifier[124,130] name="events"
                    property: Identifier[131,135] name="push"
                  arguments: Literal[136,144] value="read a" raw="\"read a\""
              body[1]: ReturnStatement[147,175]
                argument: ConditionalExpression[154,174]
                  test: Identifier[154,160] name="truthy"
                  consequent: UpdateExpression[163,170] prefix operator="++"
                    argument: Identifier[165,170] name="reads"
                  alternate: Literal[173,174] value=0 raw="0"
        properties[2]: Property[180,225] method kind="init"
          key: Identifier[180,183] name="set"
          value: FunctionExpression[183,225]
            params: Identifier[184,189] name="value"
            body: BlockStatement[191,225]
              body: ExpressionStatement[193,223]
                expression: CallExpression[193,222]
                  callee: MemberExpression[193,204]
                    object: Identifier[193,199] name="events"
                    property: Identifier[200,204] name="push"
                  arguments: BinaryExpression[205,221] operator="+"
                    left: Literal[205,213] value="set a " raw="\"set a \""
                    right: Identifier[216,221] name="value"
  body[4]: ExpressionStatement[230,339]
    expression: CallExpression[230,338]
      callee: MemberExpression[230,251]
        object: Identifier[230,236] name="Object"
        property: Identifier[237,251] name="defineProperty"
      arguments[0]: Identifier[252,262] name="globalThis"
      arguments[1]: Literal[264,267] value="b" raw="\"b\""
      arguments[2]: ObjectExpression[269,337]
        properties[0]: Property[272,290] kind="init"
          key: Identifier[272,284] name="configurable"
          value: Literal[286,290] value=true raw="true"
        properties[1]: Property[293,335] method kind="init"
          key: Identifier[293,296] name="get"
          value: FunctionExpression[296,335]
            body: BlockStatement[299,335]
              body[0]: ExpressionStatement[301,323]
                expression: CallExpression[301,322]
                  callee: MemberExpression[301,312]
                    object: Identifier[301,307] name="events"
                    property: Identifier[308,312] name="push"
                  arguments: Literal[313,321] value="read b" raw="\"read b\""
              body[1]: ReturnStatement[324,333]
                argument: Literal[331,332] value=3 raw="3"
  body[5]: ExpressionStatement[340,497]
    expression: CallExpression[340,496]
      callee: MemberExpression[340,361]
        object: Identifier[340,346] name="Object"
        property: Identifier[347,361] name="defineProperty"
      arguments[0]: Identifier[362,372] name="globalThis"
      arguments[1]: Literal[374,377] value="c" raw="\"c\""
      arguments[2]: ObjectExpression[379,495]
        properties[0]: Property[382,400] kind="init"
          key: Identifier[382,394] name="configurable"
          value: Literal[396,400] value=true raw="true"
        properties[1]: Property[403,445] method kind="init"
          key: Identifier[403,406] name="get"
          value: FunctionExpression[406,445]
            body: BlockStatement[409,445]
              body[0]: ExpressionStatement[411,433]
                expression: CallExpression[411,432]
                  callee: MemberExpression[411,422]
                    object: Identifier[411,417] name="events"
                    property: Identifier[418,422] name="push"
                  arguments: Literal[423,431] value="read c" raw="\"read c\""
              body[1]: ReturnStatement[434,443]
                argument: Literal[441,442] value=7 raw="7"
        properties[2]: Property[448,493] method kind="init"
          key: Identifier[448,451] name="set"
          value: FunctionExpression[451,493]
            params: Identifier[452,457] name="value"
            body: BlockStatement[459,493]
              body: ExpressionStatement[461,491]
                expression: CallExpression[461,490]
                  callee: MemberExpression[461,472]
                    object: Identifier[461,467] name="events"
                    property: Identifier[468,472] name="push"
                  arguments: BinaryExpression[473,489] operator="+"
                    left: Literal[473,481] value="set c " raw="\"set c \""
                    right: Identifier[484,489] name="value"
  body[6]: FunctionDeclaration[498,569]
    id: Identifier[507,511] name="read"
    body: BlockStatement[514,569]
      body[0]: ExpressionStatement[517,523]
        expression: AssignmentExpression[517,522] operator="="
          left: Identifier[517,518] name="a"
          right: Identifier[521,522] name="b"
      body[1]: IfStatement[525,541]
        test: Identifier[529,530] name="a"
        consequent: ReturnStatement[532,541]
          argument: Identifier[539,540] name="a"
      body[2]: IfStatement[543,556]
        test: Identifier[547,548] name="b"
        consequent: ExpressionStatement[550,556]
          expression: AssignmentExpression[550,555] operator="="
            left: Identifier[550,551] name="c"
            right: Identifier[554,555] name="b"
      body[3]: ReturnStatement[558,567]
        argument: Identifier[565,566] name="c"
  body[7]: ExpressionStatement[570,608]
    expression: CallExpression[570,607]
      callee: MemberExpression[570,581]
        object: Identifier[570,577] name="console"
        property: Identifier[578,581] name="log"
      arguments[0]: CallExpression[582,588]
        callee: Identifier[582,586] name="read"
      arguments[1]: CallExpression[590,606]
        callee: MemberExpression[590,601]
          object: Identifier[590,596] name="events"
          property: Identifier[597,601] name="join"
        arguments: Literal[602,605] value="," raw="\",\""
  body[8]: ExpressionStatement[609,624]
    expression: AssignmentExpression[609,623] operator="="
      left: Identifier[609,615] name="truthy"
      right: Literal[618,623] value=false raw="false"
  body[9]: ExpressionStatement[625,643]
    expression: AssignmentExpression[625,642] operator="="
      left: MemberExpression[625,638]
        object: Identifier[625,631] name="events"
        property: Identifier[632,638] name="length"
      right: Literal[641,642] value=0 raw="0"
  body[10]: ExpressionStatement[644,682]
    expression: CallExpression[644,681]
      callee: MemberExpression[644,655]
        object: Identifier[644,651] name="console"
        property: Identifier[652,655] name="log"
      arguments[0]: CallExpression[656,662]
        callee: Identifier[656,660] name="read"
      arguments[1]: CallExpression[664,680]
        callee: MemberExpression[664,675]
          object: Identifier[664,670] name="events"
          property: Identifier[671,675] name="join"
        arguments: Literal[676,679] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
let truthy = true;
let reads = 0;
Object.defineProperty(
  globalThis,
  "a",
  {
    configurable: true,
    get() {
      events.push("read a");
      return truthy ? ++reads : 0;
    },
    set(value) {
      events.push("set a " + value);
    },
  }
);
Object.defineProperty(
  globalThis,
  "b",
  {
    configurable: true,
    get() {
      events.push("read b");
      return 3;
    },
  }
);
Object.defineProperty(
  globalThis,
  "c",
  {
    configurable: true,
    get() {
      events.push("read c");
      return 7;
    },
    set(value) {
      events.push("set c " + value);
    },
  }
);
function read() {
  a = b;
  if (a) return a;
  if (b) c = b;
  return c;
}
console.log(read(), events.join(","));
truthy = false;
events.length = 0;
console.log(read(), events.join(","));
```

## prints {"mode":"minify"}: code

```
const events=[];let truthy=true;let reads=0;Object.defineProperty(globalThis,"a",{configurable:true,get(){events.push("read a");return truthy?++reads:0},set(value){events.push("set a "+value)}});Object.defineProperty(globalThis,"b",{configurable:true,get(){events.push("read b");return 3}});Object.defineProperty(globalThis,"c",{configurable:true,get(){events.push("read c");return 7},set(value){events.push("set c "+value)}});function read(){a=b;if(a)return a;if(b)c=b;return c}console.log(read(),events.join(","));truthy=false;events.length=0;console.log(read(),events.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
const events=[];let truthy=!0,reads=0;Object.defineProperty(globalThis,"a",{configurable:!0,get(){return events.push("read a"),truthy?++reads:0},set(value){events.push("set a "+value)}}),Object.defineProperty(globalThis,"b",{configurable:!0,get(){return events.push("read b"),3}}),Object.defineProperty(globalThis,"c",{configurable:!0,get(){return events.push("read c"),7},set(value){events.push("set c "+value)}});function read(){return a=b,a?a:(b?c=b:0,c)}console.log(read(),events.join(",")),truthy=!1,events.length=0,console.log(read(),events.join(","));
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false,"module":false,"ecma":2020}: code

```
const events=[];let truthy=!0,reads=0;Object.defineProperty(globalThis,"a",{configurable:!0,get(){return events.push("read a"),truthy?++reads:0},set(value){events.push("set a "+value)}}),Object.defineProperty(globalThis,"b",{configurable:!0,get(){return events.push("read b"),3}}),Object.defineProperty(globalThis,"c",{configurable:!0,get(){return events.push("read c"),7},set(value){events.push("set c "+value)}});function read(){a=b;if(a)return a;return b&&(c=b),c}console.log(read(),events.join(",")),truthy=!1,events.length=0,console.log(read(),events.join(","));
```

## prints {"mode":"minify","compress":{"if_return":false},"mangle":false,"module":false,"ecma":2020}: code

```
const events=[];let truthy=!0,reads=0;Object.defineProperty(globalThis,"a",{configurable:!0,get(){return events.push("read a"),truthy?++reads:0},set(value){events.push("set a "+value)}}),Object.defineProperty(globalThis,"b",{configurable:!0,get(){return events.push("read b"),3}}),Object.defineProperty(globalThis,"c",{configurable:!0,get(){return events.push("read c"),7},set(value){events.push("set c "+value)}});function read(){a=b;if(a)return a;return b&&(c=b),c}console.log(read(),events.join(",")),truthy=!1,events.length=0,console.log(read(),events.join(","));
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false,"module":false,"ecma":2020}: code

```
const events=[];let truthy=!0,reads=0;Object.defineProperty(globalThis,"a",{configurable:!0,get(){events.push("read a");return truthy?++reads:0},set(value){events.push("set a "+value)}});Object.defineProperty(globalThis,"b",{configurable:!0,get(){events.push("read b");return 3}});Object.defineProperty(globalThis,"c",{configurable:!0,get(){events.push("read c");return 7},set(value){events.push("set c "+value)}});function read(){a=b;if(a)return a;b&&(c=b);return c}console.log(read(),events.join(","));truthy=!1;events.length=0;console.log(read(),events.join(","));
```

## prints {"mode":"copy"}: code

```
const events = [];
let truthy = true;
let reads = 0;
Object.defineProperty(globalThis, "a", {
	configurable: true,
	get() { events.push("read a"); return truthy ? ++reads : 0; },
	set(value) { events.push("set a " + value); }
});
Object.defineProperty(globalThis, "b", {
	configurable: true,
	get() { events.push("read b"); return 3; }
});
Object.defineProperty(globalThis, "c", {
	configurable: true,
	get() { events.push("read c"); return 7; },
	set(value) { events.push("set c " + value); }
});
function read() {
	a = b;
	if (a) return a;
	if (b) c = b;
	return c;
}
console.log(read(), events.join(","));
truthy = false;
events.length = 0;
console.log(read(), events.join(","));

```
