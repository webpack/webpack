## tokenizes: tokens

```
name[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] name[17,27] .[27,28] name[28,39] =[40,41] {[42,43] name[44,49] :[49,50] true[51,55] ,[55,56] false[57,62] :[62,63] num[64,65] ,[65,66] true[67,71] :[71,72] false[73,78] }[79,80] ;[80,81] name[82,92] .[92,93] name[93,101] =[102,103] {[104,105] [[107,108] string[108,114|109,113]="true" ][114,115] :[115,116] true[117,121] ,[121,122] [[124,125] ([125,126] name[126,132] .[132,133] name[133,137] ([137,138] string[138,143|139,142]="key" )[143,144] ,[144,145] string[146,153|147,152]="false" )[153,154] ][154,155] :[155,156] false[157,162] }[163,164] ;[164,165] name[166,176] .[176,177] name[177,184] =[185,186] {[187,188] name[189,192] true[193,197] ([197,198] )[198,199] {[200,201] return[202,208] true[209,213] ;[213,214] }[215,216] ,[216,217] false[218,223] ([223,224] )[224,225] {[226,227] return[228,234] false[235,240] ;[240,241] }[242,243] }[244,245] ;[245,246] name[247,254] .[254,255] name[255,258] ([258,259] name[259,270] .[270,271] name[271,276] ,[276,277] name[278,289] .[289,290] false[290,295] ,[295,296] name[297,308] .[308,309] true[309,313] )[313,314] ;[314,315] name[316,323] .[323,324] name[324,327] ([327,328] name[328,336] .[336,337] true[337,341] ,[341,342] name[343,351] .[351,352] false[352,357] ,[357,358] name[359,365] .[365,366] name[366,370] ([370,371] string[371,374|372,373]="," )[374,375] )[375,376] ;[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,397] .[397,398] true[398,402] ,[402,403] name[404,411] .[411,412] false[412,417] ([417,418] )[418,419] )[419,420] ;[420,421] end=422
```

## parses: tree

```
Program[0,422] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: ExpressionStatement[17,81]
    expression: AssignmentExpression[17,80] operator="="
      left: MemberExpression[17,39]
        object: Identifier[17,27] name="globalThis"
        property: Identifier[28,39] name="nonmatching"
      right: ObjectExpression[42,80]
        properties[0]: Property[44,55] kind="init"
          key: Identifier[44,49] name="right"
          value: Literal[51,55] value=true raw="true"
        properties[1]: Property[57,65] kind="init"
          key: Identifier[57,62] name="false"
          value: Literal[64,65] value=1 raw="1"
        properties[2]: Property[67,78] kind="init"
          key: Identifier[67,71] name="true"
          value: Literal[73,78] value=false raw="false"
  body[2]: ExpressionStatement[82,165]
    expression: AssignmentExpression[82,164] operator="="
      left: MemberExpression[82,101]
        object: Identifier[82,92] name="globalThis"
        property: Identifier[93,101] name="computed"
      right: ObjectExpression[104,164]
        properties[0]: Property[107,121] computed kind="init"
          key: Literal[108,114] value="true" raw="\"true\""
          value: Literal[117,121] value=true raw="true"
        properties[1]: Property[124,162] computed kind="init"
          key: SequenceExpression[126,153]
            expressions[0]: CallExpression[126,144]
              callee: MemberExpression[126,137]
                object: Identifier[126,132] name="events"
                property: Identifier[133,137] name="push"
              arguments: Literal[138,143] value="key" raw="\"key\""
            expressions[1]: Literal[146,153] value="false" raw="\"false\""
          value: Literal[157,162] value=false raw="false"
  body[3]: ExpressionStatement[166,246]
    expression: AssignmentExpression[166,245] operator="="
      left: MemberExpression[166,184]
        object: Identifier[166,176] name="globalThis"
        property: Identifier[177,184] name="methods"
      right: ObjectExpression[187,245]
        properties[0]: Property[189,216] kind="get"
          key: Identifier[193,197] name="true"
          value: FunctionExpression[197,216]
            body: BlockStatement[200,216]
              body: ReturnStatement[202,214]
                argument: Literal[209,213] value=true raw="true"
        properties[1]: Property[218,243] method kind="init"
          key: Identifier[218,223] name="false"
          value: FunctionExpression[223,243]
            body: BlockStatement[226,243]
              body: ReturnStatement[228,241]
                argument: Literal[235,240] value=false raw="false"
  body[4]: ExpressionStatement[247,315]
    expression: CallExpression[247,314]
      callee: MemberExpression[247,258]
        object: Identifier[247,254] name="console"
        property: Identifier[255,258] name="log"
      arguments[0]: MemberExpression[259,276]
        object: Identifier[259,270] name="nonmatching"
        property: Identifier[271,276] name="right"
      arguments[1]: MemberExpression[278,295]
        object: Identifier[278,289] name="nonmatching"
        property: Identifier[290,295] name="false"
      arguments[2]: MemberExpression[297,313]
        object: Identifier[297,308] name="nonmatching"
        property: Identifier[309,313] name="true"
  body[5]: ExpressionStatement[316,377]
    expression: CallExpression[316,376]
      callee: MemberExpression[316,327]
        object: Identifier[316,323] name="console"
        property: Identifier[324,327] name="log"
      arguments[0]: MemberExpression[328,341]
        object: Identifier[328,336] name="computed"
        property: Identifier[337,341] name="true"
      arguments[1]: MemberExpression[343,357]
        object: Identifier[343,351] name="computed"
        property: Identifier[352,357] name="false"
      arguments[2]: CallExpression[359,375]
        callee: MemberExpression[359,370]
          object: Identifier[359,365] name="events"
          property: Identifier[366,370] name="join"
        arguments: Literal[371,374] value="," raw="\",\""
  body[6]: ExpressionStatement[378,421]
    expression: CallExpression[378,420]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments[0]: MemberExpression[390,402]
        object: Identifier[390,397] name="methods"
        property: Identifier[398,402] name="true"
      arguments[1]: CallExpression[404,419]
        callee: MemberExpression[404,417]
          object: Identifier[404,411] name="methods"
          property: Identifier[412,417] name="false"
```

## prints {"mode":"beautify"}: code

```
let events = [];
globalThis.nonmatching = { right: true, false: 1, true: false };
globalThis.computed = {
  ["true"]: true,
  [(events.push("key"), "false")]: false,
};
globalThis.methods = {
  get true() {
    return true;
  },
  false() {
    return false;
  },
};
console.log(nonmatching.right, nonmatching.false, nonmatching.true);
console.log(computed.true, computed.false, events.join(","));
console.log(methods.true, methods.false());
```

## prints {"mode":"minify"}: code

```
let events=[];globalThis.nonmatching={right:true,false:1,true:false};globalThis.computed={["true"]:true,[(events.push("key"),"false")]:false};globalThis.methods={get true(){return true},false(){return false}};console.log(nonmatching.right,nonmatching.false,nonmatching.true);console.log(computed.true,computed.false,events.join(","));console.log(methods.true,methods.false());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
let events=[];globalThis.nonmatching={right:!0,false:1,true:!1},globalThis.computed={true:true,[(events.push(`key`),`false`)]:!1},globalThis.methods={get true(){return!0},false(){return!1}},console.log(nonmatching.right,nonmatching.false,nonmatching.true),console.log(computed.true,computed.false,events.join(`,`)),console.log(methods.true,methods.false());
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false,"ecma":2020}: code

```
let events=[];globalThis.nonmatching={right:true,false:1,true:false};globalThis.computed={["true"]:true,[(events.push("key"),"false")]:false};globalThis.methods={get true(){return true},false(){return false}};console.log(nonmatching.right,nonmatching.false,nonmatching.true);console.log(computed.true,computed.false,events.join(","));console.log(methods.true,methods.false());
```

## prints {"mode":"copy"}: code

```
let events = [];
globalThis.nonmatching = { right: true, false: 1, true: false };
globalThis.computed = {
	["true"]: true,
	[(events.push("key"), "false")]: false
};
globalThis.methods = { get true() { return true; }, false() { return false; } };
console.log(nonmatching.right, nonmatching.false, nonmatching.true);
console.log(computed.true, computed.false, events.join(","));
console.log(methods.true, methods.false());

```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^(true|false)$"}}},"module":false,"ecma":2020}: code

```
let events=[];globalThis.nonmatching={right:!0,false:1,true:!1},globalThis.computed={[`true`]:!0,[(events.push(`key`),`false`)]:!1},globalThis.methods={get true(){return!0},false(){return!1}},console.log(nonmatching.right,nonmatching.false,nonmatching.true),console.log(computed.true,computed.false,events.join(`,`)),console.log(methods.true,methods.false());
```
