## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] ,[21,22] name[23,28] )[28,29] {[30,31] if[33,35] ([36,37] !/~[37,38] name[38,44] ||[45,47] !/~[48,49] name[49,54] )[54,55] return[56,62] ;[62,63] name[65,70] .[70,71] name[71,75] ([75,76] num[76,77] )[77,78] ;[78,79] if[81,83] ([84,85] name[85,90] .[90,91] name[91,97] )[97,98] name[99,104] .[104,105] name[105,109] ([109,110] num[110,111] )[111,112] ;[112,113] else[114,118] name[119,124] .[124,125] name[125,129] ([129,130] num[130,131] )[131,132] ;[132,133] if[135,137] ([138,139] name[139,144] .[144,145] name[145,151] )[151,152] name[153,160] .[160,161] name[161,164] ([164,165] name[165,170] .[170,171] name[171,175] ([175,176] )[176,177] )[177,178] ;[178,179] }[180,181] name[182,187] ([187,188] false[188,193] ,[193,194] [[195,196] ][196,197] )[197,198] ;[198,199] name[200,205] ([205,206] true[206,210] ,[210,211] null[212,216] )[216,217] ;[217,218] name[219,224] ([224,225] true[225,229] ,[229,230] [[231,232] ][232,233] )[233,234] ;[234,235] function[237,245] name[246,252] ([252,253] name[253,258] )[258,259] {[260,261] if[263,265] ([266,267] name[267,272] .[272,273] name[273,277] )[277,278] name[279,286] .[286,287] name[287,290] ([290,291] string[291,297|292,296]="open" )[297,298] ;[298,299] if[301,303] ([304,305] name[305,310] .[310,311] name[311,318] )[318,319] name[320,327] .[327,328] name[328,331] ([331,332] string[332,341|333,340]="loading" )[341,342] ;[342,343] if[345,347] ([348,349] name[349,354] .[354,355] name[355,361] )[361,362] name[363,370] .[370,371] name[371,374] ([374,375] string[375,383|376,382]="failed" )[383,384] ;[384,385] if[387,389] ([390,391] name[391,396] .[396,397] name[397,402] )[402,403] name[404,411] .[411,412] name[412,415] ([415,416] string[416,423|417,422]="ready" )[423,424] ;[424,425] if[427,429] ([430,431] name[431,436] .[436,437] name[437,443] )[443,444] name[445,452] .[452,453] name[453,456] ([456,457] string[457,465|458,464]="closed" )[465,466] ;[466,467] }[468,469] name[470,476] ([476,477] {[477,478] name[479,483] :[483,484] true[485,489] }[490,491] )[491,492] ;[492,493] name[494,500] ([500,501] {[501,502] name[503,508] :[508,509] true[510,514] }[515,516] )[516,517] ;[517,518] end=519
```

## parses: tree

```
Program[0,519] sourceType="module"
  body[0]: FunctionDeclaration[0,181]
    id: Identifier[9,14] name="clean"
    params[0]: Identifier[15,21] name="active"
    params[1]: Identifier[23,28] name="queue"
    body: BlockStatement[30,181]
      body[0]: IfStatement[33,63]
        test: LogicalExpression[37,54] operator="||"
          left: UnaryExpression[37,44] prefix operator="!"
            argument: Identifier[38,44] name="active"
          right: UnaryExpression[48,54] prefix operator="!"
            argument: Identifier[49,54] name="queue"
        consequent: ReturnStatement[56,63]
      body[1]: ExpressionStatement[65,79]
        expression: CallExpression[65,78]
          callee: MemberExpression[65,75]
            object: Identifier[65,70] name="queue"
            property: Identifier[71,75] name="push"
          arguments: Literal[76,77] value=1 raw="1"
      body[2]: IfStatement[81,133]
        test: MemberExpression[85,97]
          object: Identifier[85,90] name="queue"
          property: Identifier[91,97] name="length"
        consequent: ExpressionStatement[99,113]
          expression: CallExpression[99,112]
            callee: MemberExpression[99,109]
              object: Identifier[99,104] name="queue"
              property: Identifier[105,109] name="push"
            arguments: Literal[110,111] value=2 raw="2"
        alternate: ExpressionStatement[119,133]
          expression: CallExpression[119,132]
            callee: MemberExpression[119,129]
              object: Identifier[119,124] name="queue"
              property: Identifier[125,129] name="push"
            arguments: Literal[130,131] value=3 raw="3"
      body[3]: IfStatement[135,179]
        test: MemberExpression[139,151]
          object: Identifier[139,144] name="queue"
          property: Identifier[145,151] name="length"
        consequent: ExpressionStatement[153,179]
          expression: CallExpression[153,178]
            callee: MemberExpression[153,164]
              object: Identifier[153,160] name="console"
              property: Identifier[161,164] name="log"
            arguments: CallExpression[165,177]
              callee: MemberExpression[165,175]
                object: Identifier[165,170] name="queue"
                property: Identifier[171,175] name="join"
  body[1]: ExpressionStatement[182,199]
    expression: CallExpression[182,198]
      callee: Identifier[182,187] name="clean"
      arguments[0]: Literal[188,193] value=false raw="false"
      arguments[1]: ArrayExpression[195,197]
  body[2]: ExpressionStatement[200,218]
    expression: CallExpression[200,217]
      callee: Identifier[200,205] name="clean"
      arguments[0]: Literal[206,210] value=true raw="true"
      arguments[1]: Literal[212,216] raw="null"
  body[3]: ExpressionStatement[219,235]
    expression: CallExpression[219,234]
      callee: Identifier[219,224] name="clean"
      arguments[0]: Literal[225,229] value=true raw="true"
      arguments[1]: ArrayExpression[231,233]
  body[4]: FunctionDeclaration[237,469]
    id: Identifier[246,252] name="report"
    params: Identifier[253,258] name="state"
    body: BlockStatement[260,469]
      body[0]: IfStatement[263,299]
        test: MemberExpression[267,277]
          object: Identifier[267,272] name="state"
          property: Identifier[273,277] name="open"
        consequent: ExpressionStatement[279,299]
          expression: CallExpression[279,298]
            callee: MemberExpression[279,290]
              object: Identifier[279,286] name="console"
              property: Identifier[287,290] name="log"
            arguments: Literal[291,297] value="open" raw="\"open\""
      body[1]: IfStatement[301,343]
        test: MemberExpression[305,318]
          object: Identifier[305,310] name="state"
          property: Identifier[311,318] name="loading"
        consequent: ExpressionStatement[320,343]
          expression: CallExpression[320,342]
            callee: MemberExpression[320,331]
              object: Identifier[320,327] name="console"
              property: Identifier[328,331] name="log"
            arguments: Literal[332,341] value="loading" raw="\"loading\""
      body[2]: IfStatement[345,385]
        test: MemberExpression[349,361]
          object: Identifier[349,354] name="state"
          property: Identifier[355,361] name="failed"
        consequent: ExpressionStatement[363,385]
          expression: CallExpression[363,384]
            callee: MemberExpression[363,374]
              object: Identifier[363,370] name="console"
              property: Identifier[371,374] name="log"
            arguments: Literal[375,383] value="failed" raw="\"failed\""
      body[3]: IfStatement[387,425]
        test: MemberExpression[391,402]
          object: Identifier[391,396] name="state"
          property: Identifier[397,402] name="ready"
        consequent: ExpressionStatement[404,425]
          expression: CallExpression[404,424]
            callee: MemberExpression[404,415]
              object: Identifier[404,411] name="console"
              property: Identifier[412,415] name="log"
            arguments: Literal[416,423] value="ready" raw="\"ready\""
      body[4]: IfStatement[427,467]
        test: MemberExpression[431,443]
          object: Identifier[431,436] name="state"
          property: Identifier[437,443] name="closed"
        consequent: ExpressionStatement[445,467]
          expression: CallExpression[445,466]
            callee: MemberExpression[445,456]
              object: Identifier[445,452] name="console"
              property: Identifier[453,456] name="log"
            arguments: Literal[457,465] value="closed" raw="\"closed\""
  body[5]: ExpressionStatement[470,493]
    expression: CallExpression[470,492]
      callee: Identifier[470,476] name="report"
      arguments: ObjectExpression[477,491]
        properties: Property[479,489] kind="init"
          key: Identifier[479,483] name="open"
          value: Literal[485,489] value=true raw="true"
  body[6]: ExpressionStatement[494,518]
    expression: CallExpression[494,517]
      callee: Identifier[494,500] name="report"
      arguments: ObjectExpression[501,516]
        properties: Property[503,514] kind="init"
          key: Identifier[503,508] name="ready"
          value: Literal[510,514] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function clean(active, queue) {
  if (!active || !queue) return;
  queue.push(1);
  if (queue.length) queue.push(2); else queue.push(3);
  if (queue.length) console.log(queue.join());
}
clean(false, []);
clean(true, null);
clean(true, []);

function report(state) {
  if (state.open) console.log("open");
  if (state.loading) console.log("loading");
  if (state.failed) console.log("failed");
  if (state.ready) console.log("ready");
  if (state.closed) console.log("closed");
}
report({ open: true });
report({ ready: true });
```

## prints {"mode":"minify"}: code

```
function clean(active,queue){if(!active||!queue)return;queue.push(1);if(queue.length)queue.push(2);else queue.push(3);if(queue.length)console.log(queue.join())}clean(false,[]);clean(true,null);clean(true,[]);function report(state){if(state.open)console.log("open");if(state.loading)console.log("loading");if(state.failed)console.log("failed");if(state.ready)console.log("ready");if(state.closed)console.log("closed")}report({open:true});report({ready:true});
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function clean(active,queue){if(active&&queue)queue.push(1),queue.length?queue.push(2):queue.push(3),queue.length&&console.log(queue.join())}clean(!1,[]),clean(!0,null),clean(!0,[]);function report(state){if(state.open)console.log(`open`);if(state.loading)console.log(`loading`);if(state.failed)console.log(`failed`);if(state.ready)console.log(`ready`);if(state.closed)console.log(`closed`)}report({open:!0}),report({ready:!0});
```

## prints {"mode":"minify","compress":{},"ecma":2020}: code

```
function clean(e,o){if(e&&o)o.push(1),o.length?o.push(2):o.push(3),o.length&&console.log(o.join())}clean(!1,[]),clean(!0,null),clean(!0,[]);function report(e){if(e.open)console.log(`open`);if(e.loading)console.log(`loading`);if(e.failed)console.log(`failed`);if(e.ready)console.log(`ready`);if(e.closed)console.log(`closed`)}report({open:!0}),report({ready:!0});
```

## prints {"mode":"copy"}: code

```
function clean(active, queue) {
	if (!active || !queue) return;
	queue.push(1);
	if (queue.length) queue.push(2); else queue.push(3);
	if (queue.length) console.log(queue.join());
}
clean(false, []);
clean(true, null);
clean(true, []);

function report(state) {
	if (state.open) console.log("open");
	if (state.loading) console.log("loading");
	if (state.failed) console.log("failed");
	if (state.ready) console.log("ready");
	if (state.closed) console.log("closed");
}
report({ open: true });
report({ ready: true });

```
