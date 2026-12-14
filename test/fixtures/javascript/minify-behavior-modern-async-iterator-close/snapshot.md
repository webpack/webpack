## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] const[19,24] name[25,33] =[34,35] {[36,37] [[39,40] name[40,46] .[46,47] name[47,60] ][60,61] ([61,62] )[62,63] {[64,65] name[68,71] name[72,77] =[78,79] num[80,81] ;[81,82] return[85,91] {[92,93] name[97,102] name[103,107] ([107,108] )[108,109] {[110,111] name[112,118] .[118,119] name[119,123] ([123,124] string[124,130|125,129]="next" )[130,131] ;[131,132] return[133,139] {[140,141] name[142,147] :[147,148] ++/--[149,151] name[151,156] ,[156,157] name[158,162] :[162,163] false[164,169] }[170,171] ;[171,172] }[173,174] ,[174,175] return[179,185] ([185,186] )[186,187] {[188,189] name[194,200] .[200,201] name[201,205] ([205,206] string[206,214|207,213]="return" )[214,215] ;[215,216] return[221,227] {[228,229] name[230,234] ([234,235] name[235,242] )[242,243] {[244,245] name[246,252] .[252,253] name[253,257] ([257,258] string[258,270|259,269]="close then" )[270,271] ;[271,272] name[273,280] ([280,281] {[281,282] name[283,287] :[287,288] true[289,293] }[294,295] )[295,296] ;[296,297] }[298,299] }[300,301] ;[301,302] }[306,307] }[310,311] ;[311,312] }[314,315] }[316,317] ;[317,318] ([319,320] name[320,325] ([326,327] )[327,328] =>[329,331] {[332,333] try[335,338] {[339,340] for[343,346] name[347,352] ([353,354] const[354,359] name[360,365] name[366,368] name[369,377] )[377,378] {[379,380] name[381,387] .[387,388] name[388,392] ([392,393] string[393,400|394,399]="body:" +/-[401,402] name[403,408] )[408,409] ;[409,410] break[411,416] ;[416,417] }[418,419] name[422,428] .[428,429] name[429,433] ([433,434] string[434,446|435,445]="after loop" )[446,447] ;[447,448] }[450,451] finally[452,459] {[460,461] name[462,468] .[468,469] name[469,473] ([473,474] string[474,483|475,482]="finally" )[483,484] ;[484,485] }[486,487] name[489,496] .[496,497] name[497,500] ([500,501] name[501,507] .[507,508] name[508,512] ([512,513] string[513,516|514,515]="|" )[516,517] )[517,518] ;[518,519] }[520,521] )[521,522] ([522,523] )[523,524] ;[524,525] end=526
```

## parses: tree

```
Program[0,526] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: VariableDeclaration[19,318] kind="const"
    declarations: VariableDeclarator[25,317]
      id: Identifier[25,33] name="iterable"
      init: ObjectExpression[36,317]
        properties: Property[39,315] computed method kind="init"
          key: MemberExpression[40,60]
            object: Identifier[40,46] name="Symbol"
            property: Identifier[47,60] name="asyncIterator"
          value: FunctionExpression[61,315]
            body: BlockStatement[64,315]
              body[0]: VariableDeclaration[68,82] kind="let"
                declarations: VariableDeclarator[72,81]
                  id: Identifier[72,77] name="value"
                  init: Literal[80,81] value=0 raw="0"
              body[1]: ReturnStatement[85,312]
                argument: ObjectExpression[92,311]
                  properties[0]: Property[97,174] method kind="init"
                    key: Identifier[103,107] name="next"
                    value: FunctionExpression[107,174] async
                      body: BlockStatement[110,174]
                        body[0]: ExpressionStatement[112,132]
                          expression: CallExpression[112,131]
                            callee: MemberExpression[112,123]
                              object: Identifier[112,118] name="events"
                              property: Identifier[119,123] name="push"
                            arguments: Literal[124,130] value="next" raw="\"next\""
                        body[1]: ReturnStatement[133,172]
                          argument: ObjectExpression[140,171]
                            properties[0]: Property[142,156] kind="init"
                              key: Identifier[142,147] name="value"
                              value: UpdateExpression[149,156] prefix operator="++"
                                argument: Identifier[151,156] name="value"
                            properties[1]: Property[158,169] kind="init"
                              key: Identifier[158,162] name="done"
                              value: Literal[164,169] value=false raw="false"
                  properties[1]: Property[179,307] method kind="init"
                    key: Identifier[179,185] name="return"
                    value: FunctionExpression[185,307]
                      body: BlockStatement[188,307]
                        body[0]: ExpressionStatement[194,216]
                          expression: CallExpression[194,215]
                            callee: MemberExpression[194,205]
                              object: Identifier[194,200] name="events"
                              property: Identifier[201,205] name="push"
                            arguments: Literal[206,214] value="return" raw="\"return\""
                        body[1]: ReturnStatement[221,302]
                          argument: ObjectExpression[228,301]
                            properties: Property[230,299] method kind="init"
                              key: Identifier[230,234] name="then"
                              value: FunctionExpression[234,299]
                                params: Identifier[235,242] name="resolve"
                                body: BlockStatement[244,299]
                                  body[0]: ExpressionStatement[246,272]
                                    expression: CallExpression[246,271]
                                      callee: MemberExpression[246,257]
                                        object: Identifier[246,252] name="events"
                                        property: Identifier[253,257] name="push"
                                      arguments: Literal[258,270] value="close then" raw="\"close then\""
                                  body[1]: ExpressionStatement[273,297]
                                    expression: CallExpression[273,296]
                                      callee: Identifier[273,280] name="resolve"
                                      arguments: ObjectExpression[281,295]
                                        properties: Property[283,293] kind="init"
                                          key: Identifier[283,287] name="done"
                                          value: Literal[289,293] value=true raw="true"
  body[2]: ExpressionStatement[319,525]
    expression: CallExpression[319,524]
      callee: ArrowFunctionExpression[320,521] async
        body: BlockStatement[332,521]
          body[0]: TryStatement[335,487]
            block: BlockStatement[339,451]
              body[0]: ForOfStatement[343,419] await
                left: VariableDeclaration[354,365] kind="const"
                  declarations: VariableDeclarator[360,365]
                    id: Identifier[360,365] name="value"
                right: Identifier[369,377] name="iterable"
                body: BlockStatement[379,419]
                  body[0]: ExpressionStatement[381,410]
                    expression: CallExpression[381,409]
                      callee: MemberExpression[381,392]
                        object: Identifier[381,387] name="events"
                        property: Identifier[388,392] name="push"
                      arguments: BinaryExpression[393,408] operator="+"
                        left: Literal[393,400] value="body:" raw="\"body:\""
                        right: Identifier[403,408] name="value"
                  body[1]: BreakStatement[411,417]
              body[1]: ExpressionStatement[422,448]
                expression: CallExpression[422,447]
                  callee: MemberExpression[422,433]
                    object: Identifier[422,428] name="events"
                    property: Identifier[429,433] name="push"
                  arguments: Literal[434,446] value="after loop" raw="\"after loop\""
            finalizer: BlockStatement[460,487]
              body: ExpressionStatement[462,485]
                expression: CallExpression[462,484]
                  callee: MemberExpression[462,473]
                    object: Identifier[462,468] name="events"
                    property: Identifier[469,473] name="push"
                  arguments: Literal[474,483] value="finally" raw="\"finally\""
          body[1]: ExpressionStatement[489,519]
            expression: CallExpression[489,518]
              callee: MemberExpression[489,500]
                object: Identifier[489,496] name="console"
                property: Identifier[497,500] name="log"
              arguments: CallExpression[501,517]
                callee: MemberExpression[501,512]
                  object: Identifier[501,507] name="events"
                  property: Identifier[508,512] name="join"
                arguments: Literal[513,516] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
const iterable =
  {
    [Symbol.asyncIterator]() {
      let value = 0;
      return {
        async next() {
          events.push("next");
          return { value: ++value, done: false };
        },
        return() {
          events.push("return");
          return {
            then(resolve) {
              events.push("close then");
              resolve({ done: true });
            }
          };
        }
      };
    }
  };
(
  async () => {
    try {
      for await (const value of iterable) {
        events.push("body:" + value);
        break;
      }
      events.push("after loop");
    } finally {
      events.push("finally");
    }
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
const events=[];const iterable={[Symbol.asyncIterator](){let value=0;return{async next(){events.push("next");return{value:++value,done:false}},return(){events.push("return");return{then(resolve){events.push("close then");resolve({done:true})}}}}}};(async()=>{try{for await(const value of iterable){events.push("body:"+value);break}events.push("after loop")}finally{events.push("finally")}console.log(events.join("|"))})();
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];const iterable={[Symbol.asyncIterator](){let value=0;return{async next(){events.push("next");return{value:++value,done:false}},return(){events.push("return");return{then(resolve){events.push("close then");resolve({done:true})}}}}}};(async()=>{try{for await(const value of iterable){events.push("body:"+value);break}events.push("after loop")}finally{events.push("finally")}console.log(events.join("|"))})();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[],iterable={[Symbol.asyncIterator](){let value=0;return{async next(){events.push("next");return{value:++value,done:!1}},return(){events.push("return");return{then(resolve){events.push("close then"),resolve({done:!0})}}}}}};(async()=>{try{for await(let value of iterable){events.push("body:"+value);break}events.push("after loop")}finally{events.push("finally")}console.log(events.join("|"))})();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=[],n={[Symbol.asyncIterator](){let n=0;return{async next(){e.push("next");return{value:++n,done:!1}},return(){e.push("return");return{then(n){e.push("close then"),n({done:!0})}}}}}};(async()=>{try{for await(let t of n){e.push("body:"+t);break}e.push("after loop")}finally{e.push("finally")}console.log(e.join("|"))})();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[],iterable={[Symbol.asyncIterator](){let value=0;return{async next(){events.push("next");return{value:++value,done:!1}},return(){events.push("return");return{then(resolve){events.push("close then"),resolve({done:!0})}}}}}};(async()=>{try{for await(let value of iterable){events.push("body:"+value);break}events.push("after loop")}finally{events.push("finally")}console.log(events.join("|"))})();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[],iterable={[Symbol.asyncIterator](){let e=0
return{async next(){events.push("next")
return{value:++e,done:!1}},return(){events.push("return")
return{then(e){events.push("close then")
e({done:!0})}}}}}};(async()=>{try{for await(let e of iterable){events.push("body:"+e)
break}events.push("after loop")}finally{events.push("finally")}console.log(events.join("|"))})()

```

## prints {"mode":"copy"}: code

```
const events = [];
const iterable = {
	[Symbol.asyncIterator]() {
		let value = 0;
		return {
			async next() { events.push("next"); return { value: ++value, done: false }; },
			return() {
				events.push("return");
				return { then(resolve) { events.push("close then"); resolve({ done: true }); } };
			}
		};
	}
};
(async () => {
	try {
		for await (const value of iterable) { events.push("body:" + value); break; }
		events.push("after loop");
	} finally { events.push("finally"); }
	console.log(events.join("|"));
})();

```
