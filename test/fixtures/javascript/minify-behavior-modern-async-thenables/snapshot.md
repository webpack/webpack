## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[19,27] name[28,36] ([36,37] name[37,42] )[42,43] {[44,45] return[47,53] {[54,55] name[58,61] name[62,66] ([66,67] )[67,68] {[69,70] name[74,80] .[80,81] name[81,85] ([85,86] string[86,97|87,96]="get then:" +/-[98,99] name[100,105] )[105,106] ;[106,107] return[111,117] function[118,126] ([127,128] name[128,135] ,[135,136] name[137,143] )[143,144] {[145,146] name[151,157] .[157,158] name[158,162] ([162,163] string[163,175|164,174]="call then:" +/-[176,177] name[178,183] )[183,184] ;[184,185] name[190,197] ([197,198] name[198,203] )[203,204] ;[204,205] name[210,216] ([216,217] new[217,220] name[221,226] ([226,227] string[227,236|228,235]="ignored" )[236,237] )[237,238] ;[238,239] throw[244,249] new[250,253] name[254,259] ([259,260] string[260,269|261,268]="ignored" )[269,270] ;[270,271] }[275,276] ;[276,277] }[280,281] }[283,284] ;[284,285] }[286,287] name[288,293] function[294,302] name[303,306] ([306,307] )[307,308] {[309,310] try[312,315] {[316,317] name[320,326] .[326,327] name[327,331] ([331,332] string[332,339|333,338]="start" )[339,340] ;[340,341] const[344,349] name[350,355] =[356,357] name[358,363] name[364,372] ([372,373] num[373,374] )[374,375] ;[375,376] name[379,385] .[385,386] name[386,390] ([390,391] string[391,399|392,398]="await:" +/-[400,401] name[402,407] )[407,408] ;[408,409] return[412,418] name[419,427] ([427,428] num[428,429] )[429,430] ;[430,431] }[433,434] finally[435,442] {[443,444] name[445,451] .[451,452] name[452,456] ([456,457] string[457,466|458,465]="finally" )[466,467] ;[467,468] }[469,470] }[471,472] const[473,478] name[479,485] =[486,487] name[488,491] ([491,492] )[492,493] ;[493,494] name[495,501] .[501,502] name[502,506] ([506,507] string[507,519|508,518]="after call" )[519,520] ;[520,521] name[522,529] .[529,530] name[530,537] ([537,538] )[538,539] .[539,540] name[540,544] ([544,545] ([545,546] )[546,547] =>[548,550] name[551,557] .[557,558] name[558,562] ([562,563] string[563,569|564,568]="tick" )[569,570] )[570,571] ;[571,572] name[573,579] .[579,580] name[580,584] ([584,585] name[585,590] =>[591,593] name[594,601] .[601,602] name[602,605] ([605,606] name[606,611] ,[611,612] name[613,619] .[619,620] name[620,624] ([624,625] string[625,628|626,627]="|" )[628,629] )[629,630] )[630,631] ;[631,632] end=633
```

## parses: tree

```
Program[0,633] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[19,287]
    id: Identifier[28,36] name="thenable"
    params: Identifier[37,42] name="value"
    body: BlockStatement[44,287]
      body: ReturnStatement[47,285]
        argument: ObjectExpression[54,284]
          properties: Property[58,281] kind="get"
            key: Identifier[62,66] name="then"
            value: FunctionExpression[66,281]
              body: BlockStatement[69,281]
                body[0]: ExpressionStatement[74,107]
                  expression: CallExpression[74,106]
                    callee: MemberExpression[74,85]
                      object: Identifier[74,80] name="events"
                      property: Identifier[81,85] name="push"
                    arguments: BinaryExpression[86,105] operator="+"
                      left: Literal[86,97] value="get then:" raw="\"get then:\""
                      right: Identifier[100,105] name="value"
                body[1]: ReturnStatement[111,277]
                  argument: FunctionExpression[118,276]
                    params[0]: Identifier[128,135] name="resolve"
                    params[1]: Identifier[137,143] name="reject"
                    body: BlockStatement[145,276]
                      body[0]: ExpressionStatement[151,185]
                        expression: CallExpression[151,184]
                          callee: MemberExpression[151,162]
                            object: Identifier[151,157] name="events"
                            property: Identifier[158,162] name="push"
                          arguments: BinaryExpression[163,183] operator="+"
                            left: Literal[163,175] value="call then:" raw="\"call then:\""
                            right: Identifier[178,183] name="value"
                      body[1]: ExpressionStatement[190,205]
                        expression: CallExpression[190,204]
                          callee: Identifier[190,197] name="resolve"
                          arguments: Identifier[198,203] name="value"
                      body[2]: ExpressionStatement[210,239]
                        expression: CallExpression[210,238]
                          callee: Identifier[210,216] name="reject"
                          arguments: NewExpression[217,237]
                            callee: Identifier[221,226] name="Error"
                            arguments: Literal[227,236] value="ignored" raw="\"ignored\""
                      body[3]: ThrowStatement[244,271]
                        argument: NewExpression[250,270]
                          callee: Identifier[254,259] name="Error"
                          arguments: Literal[260,269] value="ignored" raw="\"ignored\""
  body[2]: FunctionDeclaration[288,472] async
    id: Identifier[303,306] name="run"
    body: BlockStatement[309,472]
      body: TryStatement[312,470]
        block: BlockStatement[316,434]
          body[0]: ExpressionStatement[320,341]
            expression: CallExpression[320,340]
              callee: MemberExpression[320,331]
                object: Identifier[320,326] name="events"
                property: Identifier[327,331] name="push"
              arguments: Literal[332,339] value="start" raw="\"start\""
          body[1]: VariableDeclaration[344,376] kind="const"
            declarations: VariableDeclarator[350,375]
              id: Identifier[350,355] name="value"
              init: AwaitExpression[358,375]
                argument: CallExpression[364,375]
                  callee: Identifier[364,372] name="thenable"
                  arguments: Literal[373,374] value=2 raw="2"
          body[2]: ExpressionStatement[379,409]
            expression: CallExpression[379,408]
              callee: MemberExpression[379,390]
                object: Identifier[379,385] name="events"
                property: Identifier[386,390] name="push"
              arguments: BinaryExpression[391,407] operator="+"
                left: Literal[391,399] value="await:" raw="\"await:\""
                right: Identifier[402,407] name="value"
          body[3]: ReturnStatement[412,431]
            argument: CallExpression[419,430]
              callee: Identifier[419,427] name="thenable"
              arguments: Literal[428,429] value=3 raw="3"
        finalizer: BlockStatement[443,470]
          body: ExpressionStatement[445,468]
            expression: CallExpression[445,467]
              callee: MemberExpression[445,456]
                object: Identifier[445,451] name="events"
                property: Identifier[452,456] name="push"
              arguments: Literal[457,466] value="finally" raw="\"finally\""
  body[3]: VariableDeclaration[473,494] kind="const"
    declarations: VariableDeclarator[479,493]
      id: Identifier[479,485] name="result"
      init: CallExpression[488,493]
        callee: Identifier[488,491] name="run"
  body[4]: ExpressionStatement[495,521]
    expression: CallExpression[495,520]
      callee: MemberExpression[495,506]
        object: Identifier[495,501] name="events"
        property: Identifier[502,506] name="push"
      arguments: Literal[507,519] value="after call" raw="\"after call\""
  body[5]: ExpressionStatement[522,572]
    expression: CallExpression[522,571]
      callee: MemberExpression[522,544]
        object: CallExpression[522,539]
          callee: MemberExpression[522,537]
            object: Identifier[522,529] name="Promise"
            property: Identifier[530,537] name="resolve"
        property: Identifier[540,544] name="then"
      arguments: ArrowFunctionExpression[545,570] expression
        body: CallExpression[551,570]
          callee: MemberExpression[551,562]
            object: Identifier[551,557] name="events"
            property: Identifier[558,562] name="push"
          arguments: Literal[563,569] value="tick" raw="\"tick\""
  body[6]: ExpressionStatement[573,632]
    expression: CallExpression[573,631]
      callee: MemberExpression[573,584]
        object: Identifier[573,579] name="result"
        property: Identifier[580,584] name="then"
      arguments: ArrowFunctionExpression[585,630] expression
        params: Identifier[585,590] name="value"
        body: CallExpression[594,630]
          callee: MemberExpression[594,605]
            object: Identifier[594,601] name="console"
            property: Identifier[602,605] name="log"
          arguments[0]: Identifier[606,611] name="value"
          arguments[1]: CallExpression[613,629]
            callee: MemberExpression[613,624]
              object: Identifier[613,619] name="events"
              property: Identifier[620,624] name="join"
            arguments: Literal[625,628] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
function thenable(value) {
  return {
    get then() {
      events.push("get then:" + value);
      return function (resolve, reject) {
        events.push("call then:" + value);
        resolve(value);
        reject(new Error("ignored"));
        throw new Error("ignored");
      };
    },
  };
}
async function run() {
  try {
    events.push("start");
    const value = await thenable(2);
    events.push("await:" + value);
    return thenable(3);
  } finally {
    events.push("finally");
  }
}
const result = run();
events.push("after call");
Promise.resolve().then(() => events.push("tick"));
result.then((value) => console.log(value, events.join("|")));
```

## prints {"mode":"minify"}: code

```
const events=[];function thenable(value){return{get then(){events.push("get then:"+value);return function(resolve,reject){events.push("call then:"+value);resolve(value);reject(new Error("ignored"));throw new Error("ignored")}}}}async function run(){try{events.push("start");const value=await thenable(2);events.push("await:"+value);return thenable(3)}finally{events.push("finally")}}const result=run();events.push("after call");Promise.resolve().then(()=>events.push("tick"));result.then(value=>console.log(value,events.join("|")));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];function thenable(value){return{get then(){events.push("get then:"+value);return function(resolve,reject){events.push("call then:"+value);resolve(value);reject(new Error("ignored"));throw new Error("ignored")}}}}async function run(){try{events.push("start");const value=await thenable(2);events.push("await:"+value);return thenable(3)}finally{events.push("finally")}}const result=run();events.push("after call");Promise.resolve().then(()=>events.push("tick"));result.then(value=>console.log(value,events.join("|")));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[];function thenable(value){return{get then(){return events.push("get then:"+value),function(resolve,reject){throw events.push("call then:"+value),resolve(value),reject(Error("ignored")),Error("ignored")}}}}async function run(){try{events.push("start");let value=await thenable(2);return events.push("await:"+value),thenable(3)}finally{events.push("finally")}}const result=run();events.push("after call"),Promise.resolve().then(()=>events.push("tick")),result.then(value=>console.log(value,events.join("|")));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[];function n(n){return{get then(){return e.push("get then:"+n),function(t,r){throw e.push("call then:"+n),t(n),r(Error("ignored")),Error("ignored")}}}}let t=async function(){try{e.push("start");let t=await n(2);return e.push("await:"+t),n(3)}finally{e.push("finally")}}();e.push("after call"),Promise.resolve().then(()=>e.push("tick")),t.then(n=>console.log(n,e.join("|")));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[];function thenable(value){return{get then(){return events.push("get then:"+value),function(resolve,reject){throw events.push("call then:"+value),resolve(value),reject(Error("ignored")),Error("ignored")}}}}async function run(){try{events.push("start");let value=await thenable(2);return events.push("await:"+value),thenable(3)}finally{events.push("finally")}}const result=run();events.push("after call"),Promise.resolve().then(()=>events.push("tick")),result.then(value=>console.log(value,events.join("|")));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[]
function thenable(e){return{get then(){events.push("get then:"+e)
return function(n,t){events.push("call then:"+e)
n(e)
t(Error("ignored"))
throw Error("ignored")}}}}async function run(){try{events.push("start")
let e=await thenable(2)
events.push("await:"+e)
return thenable(3)}finally{events.push("finally")}}const result=run()
events.push("after call")
Promise.resolve().then(()=>events.push("tick"))
result.then(e=>console.log(e,events.join("|")))

```

## prints {"mode":"copy"}: code

```
const events = [];
function thenable(value) {
	return {
		get then() {
			events.push("get then:" + value);
			return function (resolve, reject) {
				events.push("call then:" + value);
				resolve(value);
				reject(new Error("ignored"));
				throw new Error("ignored");
			};
		}
	};
}
async function run() {
	try {
		events.push("start");
		const value = await thenable(2);
		events.push("await:" + value);
		return thenable(3);
	} finally { events.push("finally"); }
}
const result = run();
events.push("after call");
Promise.resolve().then(() => events.push("tick"));
result.then(value => console.log(value, events.join("|")));

```
