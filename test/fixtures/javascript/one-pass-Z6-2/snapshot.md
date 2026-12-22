## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[17,25] name[26,31] ([31,32] name[32,37] )[37,38] {[39,40] if[42,44] ([45,46] !/~[46,47] name[47,52] )[52,53] return[54,60] ;[60,61] else[63,67] name[68,71] .[71,72] name[72,76] ([76,77] string[77,84|78,83]="event" )[84,85] ;[85,86] name[88,91] .[91,92] name[92,96] ([96,97] name[97,102] )[102,103] ;[103,104] }[105,106] function[108,116] name[117,122] ([122,123] name[123,128] )[128,129] {[130,131] if[133,135] ([136,137] name[137,142] .[142,143] name[143,149] ==/!=/===/!==[150,153] num[154,155] )[155,156] {[157,158] return[161,167] ;[167,168] }[170,171] else[172,176] {[177,178] name[181,184] .[184,185] name[185,189] ([189,190] string[190,197|191,196]="flush" )[197,198] ;[198,199] name[202,205] .[205,206] name[206,210] ([210,211] name[211,216] .[216,217] name[217,223] )[223,224] ;[224,225] }[227,228] name[230,235] .[235,236] name[236,242] =[243,244] num[245,246] ;[246,247] name[249,252] .[252,253] name[253,257] ([257,258] string[258,264|259,263]="done" )[264,265] ;[265,266] }[267,268] function[270,278] name[279,283] ([283,284] name[284,289] )[289,290] {[291,292] for[294,297] ([298,299] const[299,304] name[305,309] name[310,312] name[313,318] )[318,319] {[320,321] if[324,326] ([327,328] name[328,332] ==/!=/===/!==[333,336] num[337,338] )[338,339] continue[340,348] ;[348,349] else[352,356] name[357,360] .[360,361] name[361,365] ([365,366] string[366,372|367,371]="item" )[372,373] ;[373,374] name[377,380] .[380,381] name[381,385] ([385,386] name[386,390] )[390,391] ;[391,392] }[394,395] }[396,397] name[399,404] ([404,405] string[405,408|406,407]="a" )[408,409] ;[409,410] name[411,416] ([416,417] string[417,419|418,418]="" )[419,420] ;[420,421] name[422,427] ([427,428] [[428,429] num[429,430] ,[430,431] num[432,433] ][433,434] )[434,435] ;[435,436] name[437,442] ([442,443] [[443,444] ][444,445] )[445,446] ;[446,447] name[448,452] ([452,453] [[453,454] num[454,455] ,[455,456] num[457,458] ,[458,459] num[460,461] ][461,462] )[462,463] ;[463,464] name[465,472] .[472,473] name[473,476] ([476,477] name[477,480] .[480,481] name[481,485] ([485,486] )[486,487] )[487,488] ;[488,489] end=490
```

## parses: tree

```
Program[0,490] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[17,106]
    id: Identifier[26,31] name="track"
    params: Identifier[32,37] name="event"
    body: BlockStatement[39,106]
      body[0]: IfStatement[42,86]
        test: UnaryExpression[46,52] prefix operator="!"
          argument: Identifier[47,52] name="event"
        consequent: ReturnStatement[54,61]
        alternate: ExpressionStatement[68,86]
          expression: CallExpression[68,85]
            callee: MemberExpression[68,76]
              object: Identifier[68,71] name="log"
              property: Identifier[72,76] name="push"
            arguments: Literal[77,84] value="event" raw="\"event\""
      body[1]: ExpressionStatement[88,104]
        expression: CallExpression[88,103]
          callee: MemberExpression[88,96]
            object: Identifier[88,91] name="log"
            property: Identifier[92,96] name="push"
          arguments: Identifier[97,102] name="event"
  body[2]: FunctionDeclaration[108,268]
    id: Identifier[117,122] name="flush"
    params: Identifier[123,128] name="queue"
    body: BlockStatement[130,268]
      body[0]: IfStatement[133,228]
        test: BinaryExpression[137,155] operator="==="
          left: MemberExpression[137,149]
            object: Identifier[137,142] name="queue"
            property: Identifier[143,149] name="length"
          right: Literal[154,155] value=0 raw="0"
        consequent: BlockStatement[157,171]
          body: ReturnStatement[161,168]
        alternate: BlockStatement[177,228]
          body[0]: ExpressionStatement[181,199]
            expression: CallExpression[181,198]
              callee: MemberExpression[181,189]
                object: Identifier[181,184] name="log"
                property: Identifier[185,189] name="push"
              arguments: Literal[190,197] value="flush" raw="\"flush\""
          body[1]: ExpressionStatement[202,225]
            expression: CallExpression[202,224]
              callee: MemberExpression[202,210]
                object: Identifier[202,205] name="log"
                property: Identifier[206,210] name="push"
              arguments: MemberExpression[211,223]
                object: Identifier[211,216] name="queue"
                property: Identifier[217,223] name="length"
      body[1]: ExpressionStatement[230,247]
        expression: AssignmentExpression[230,246] operator="="
          left: MemberExpression[230,242]
            object: Identifier[230,235] name="queue"
            property: Identifier[236,242] name="length"
          right: Literal[245,246] value=0 raw="0"
      body[2]: ExpressionStatement[249,266]
        expression: CallExpression[249,265]
          callee: MemberExpression[249,257]
            object: Identifier[249,252] name="log"
            property: Identifier[253,257] name="push"
          arguments: Literal[258,264] value="done" raw="\"done\""
  body[3]: FunctionDeclaration[270,397]
    id: Identifier[279,283] name="each"
    params: Identifier[284,289] name="items"
    body: BlockStatement[291,397]
      body: ForOfStatement[294,395]
        left: VariableDeclaration[299,309] kind="const"
          declarations: VariableDeclarator[305,309]
            id: Identifier[305,309] name="item"
        right: Identifier[313,318] name="items"
        body: BlockStatement[320,395]
          body[0]: IfStatement[324,374]
            test: BinaryExpression[328,338] operator="==="
              left: Identifier[328,332] name="item"
              right: Literal[337,338] value=0 raw="0"
            consequent: ContinueStatement[340,349]
            alternate: ExpressionStatement[357,374]
              expression: CallExpression[357,373]
                callee: MemberExpression[357,365]
                  object: Identifier[357,360] name="log"
                  property: Identifier[361,365] name="push"
                arguments: Literal[366,372] value="item" raw="\"item\""
          body[1]: ExpressionStatement[377,392]
            expression: CallExpression[377,391]
              callee: MemberExpression[377,385]
                object: Identifier[377,380] name="log"
                property: Identifier[381,385] name="push"
              arguments: Identifier[386,390] name="item"
  body[4]: ExpressionStatement[399,410]
    expression: CallExpression[399,409]
      callee: Identifier[399,404] name="track"
      arguments: Literal[405,408] value="a" raw="\"a\""
  body[5]: ExpressionStatement[411,421]
    expression: CallExpression[411,420]
      callee: Identifier[411,416] name="track"
      arguments: Literal[417,419] raw="\"\""
  body[6]: ExpressionStatement[422,436]
    expression: CallExpression[422,435]
      callee: Identifier[422,427] name="flush"
      arguments: ArrayExpression[428,434]
        elements[0]: Literal[429,430] value=1 raw="1"
        elements[1]: Literal[432,433] value=2 raw="2"
  body[7]: ExpressionStatement[437,447]
    expression: CallExpression[437,446]
      callee: Identifier[437,442] name="flush"
      arguments: ArrayExpression[443,445]
  body[8]: ExpressionStatement[448,464]
    expression: CallExpression[448,463]
      callee: Identifier[448,452] name="each"
      arguments: ArrayExpression[453,462]
        elements[0]: Literal[454,455] value=1 raw="1"
        elements[1]: Literal[457,458] value=0 raw="0"
        elements[2]: Literal[460,461] value=2 raw="2"
  body[9]: ExpressionStatement[465,489]
    expression: CallExpression[465,488]
      callee: MemberExpression[465,476]
        object: Identifier[465,472] name="console"
        property: Identifier[473,476] name="log"
      arguments: CallExpression[477,487]
        callee: MemberExpression[477,485]
          object: Identifier[477,480] name="log"
          property: Identifier[481,485] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];

function track(event) {
  if (!event) return; else log.push("event");
  log.push(event);
}

function flush(queue) {
  if (queue.length === 0) {
    return;
  } else {
    log.push("flush");
    log.push(queue.length);
  }
  queue.length = 0;
  log.push("done");
}

function each(items) {
  for (const item of items) {
    if (item === 0) continue; else log.push("item");
    log.push(item);
  }
}

track("a");
track("");
flush([1, 2]);
flush([]);
each([1, 0, 2]);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];function track(event){if(!event)return;else log.push("event");log.push(event)}function flush(queue){if(queue.length===0){return}else{log.push("flush");log.push(queue.length)}queue.length=0;log.push("done")}function each(items){for(const item of items){if(item===0)continue;else log.push("item");log.push(item)}}track("a");track("");flush([1,2]);flush([]);each([1,0,2]);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];

function track(event) {
	if (!event) return;
	else log.push("event");
	log.push(event);
}

function flush(queue) {
	if (queue.length === 0) {
		return;
	} else {
		log.push("flush");
		log.push(queue.length);
	}
	queue.length = 0;
	log.push("done");
}

function each(items) {
	for (const item of items) {
		if (item === 0) continue;
		else log.push("item");
		log.push(item);
	}
}

track("a");
track("");
flush([1, 2]);
flush([]);
each([1, 0, 2]);
console.log(log.join());

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];function track(event){if(event)log.push("event"),log.push(event)}function flush(queue){if(queue.length!==0)log.push("flush"),log.push(queue.length),queue.length=0,log.push("done")}function each(items){for(let item of items)if(item!==0)log.push("item"),log.push(item)}track("a"),track(""),flush([1,2]),flush([]),each([1,0,2]),console.log(log.join());
```
