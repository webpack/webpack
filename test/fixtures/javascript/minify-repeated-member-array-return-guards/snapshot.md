## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,27] =[28,29] {[30,31] name[33,36] name[37,42] ([42,43] )[43,44] {[45,46] name[47,53] .[53,54] name[54,58] ([58,59] string[59,64|60,63]="get" )[64,65] ;[65,66] return[67,73] num[74,75] ;[75,76] }[77,78] ,[78,79] name[81,84] name[85,90] ([90,91] name[91,96] )[96,97] {[98,99] name[100,106] .[106,107] name[107,111] ([111,112] string[112,118|113,117]="set:" +/-[119,120] name[121,126] )[126,127] ;[127,128] }[129,130] }[131,132] ;[132,133] function[134,142] name[143,146] ([146,147] )[147,148] {[149,150] name[151,157] .[157,158] name[158,162] ([162,163] string[163,168|164,167]="key" )[168,169] ;[169,170] return[171,177] string[178,185|179,184]="value" ;[185,186] }[187,188] function[189,197] name[198,205] ([205,206] name[206,212] )[212,213] {[214,215] name[217,223] [[223,224] name[224,227] ([227,228] )[228,229] ][229,230] =[231,232] num[233,234] ;[234,235] return[237,243] [[244,245] name[245,251] .[251,252] name[252,256] ([256,257] string[257,264|258,263]="array" )[264,265] ,[265,266] name[267,273] [[273,274] name[274,277] ([277,278] )[278,279] ][279,280] ][280,281] ;[281,282] }[283,284] function[285,293] name[294,303] ([303,304] name[304,310] )[310,311] {[312,313] name[315,321] .[321,322] name[322,327] =[328,329] num[330,331] ;[331,332] return[334,340] [[341,342] num[342,343] ,[343,344] num[345,346] ][346,347] ;[347,348] }[349,350] function[351,359] name[360,369] ([369,370] name[370,376] )[376,377] {[378,379] name[381,387] .[387,388] name[388,393] =[394,395] num[396,397] ;[397,398] comment[400,426|402,424|400,402]/* return[428,434] [[435,436] name[436,442] .[442,443] name[443,448] ,[448,449] name[450,456] .[456,457] name[457,462] ][462,463] ;[463,464] }[465,466] name[467,474] .[474,475] name[475,478] ([478,479] name[479,486] ([486,487] name[487,493] )[493,494] .[494,495] name[495,499] ([499,500] string[500,503|501,502]="," )[503,504] ,[504,505] name[506,512] .[512,513] name[513,517] ([517,518] string[518,521|519,520]="," )[521,522] )[522,523] ;[523,524] name[525,532] .[532,533] name[533,536] ([536,537] name[537,546] ([546,547] name[547,553] )[553,554] .[554,555] name[555,559] ([559,560] string[560,563|561,562]="," )[563,564] ,[564,565] name[566,575] ([575,576] name[576,582] )[582,583] .[583,584] name[584,588] ([588,589] string[589,592|590,591]="," )[592,593] )[593,594] ;[594,595] name[596,603] .[603,604] name[604,607] ([607,608] name[608,617] ([617,618] name[618,624] )[624,625] .[625,626] name[626,630] ([630,631] string[631,634|632,633]="," )[634,635] )[635,636] ;[636,637] end=638
```

## parses: tree

```
Program[0,638] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,133] kind="var"
    declarations: VariableDeclarator[21,132]
      id: Identifier[21,27] name="object"
      init: ObjectExpression[30,132]
        properties[0]: Property[33,78] kind="get"
          key: Identifier[37,42] name="value"
          value: FunctionExpression[42,78]
            body: BlockStatement[45,78]
              body[0]: ExpressionStatement[47,66]
                expression: CallExpression[47,65]
                  callee: MemberExpression[47,58]
                    object: Identifier[47,53] name="events"
                    property: Identifier[54,58] name="push"
                  arguments: Literal[59,64] value="get" raw="\"get\""
              body[1]: ReturnStatement[67,76]
                argument: Literal[74,75] value=3 raw="3"
        properties[1]: Property[81,130] kind="set"
          key: Identifier[85,90] name="value"
          value: FunctionExpression[90,130]
            params: Identifier[91,96] name="input"
            body: BlockStatement[98,130]
              body: ExpressionStatement[100,128]
                expression: CallExpression[100,127]
                  callee: MemberExpression[100,111]
                    object: Identifier[100,106] name="events"
                    property: Identifier[107,111] name="push"
                  arguments: BinaryExpression[112,126] operator="+"
                    left: Literal[112,118] value="set:" raw="\"set:\""
                    right: Identifier[121,126] name="input"
  body[2]: FunctionDeclaration[134,188]
    id: Identifier[143,146] name="key"
    body: BlockStatement[149,188]
      body[0]: ExpressionStatement[151,170]
        expression: CallExpression[151,169]
          callee: MemberExpression[151,162]
            object: Identifier[151,157] name="events"
            property: Identifier[158,162] name="push"
          arguments: Literal[163,168] value="key" raw="\"key\""
      body[1]: ReturnStatement[171,186]
        argument: Literal[178,185] value="value" raw="\"value\""
  body[3]: FunctionDeclaration[189,284]
    id: Identifier[198,205] name="generic"
    params: Identifier[206,212] name="record"
    body: BlockStatement[214,284]
      body[0]: ExpressionStatement[217,235]
        expression: AssignmentExpression[217,234] operator="="
          left: MemberExpression[217,230] computed
            object: Identifier[217,223] name="record"
            property: CallExpression[224,229]
              callee: Identifier[224,227] name="key"
          right: Literal[233,234] value=1 raw="1"
      body[1]: ReturnStatement[237,282]
        argument: ArrayExpression[244,281]
          elements[0]: CallExpression[245,265]
            callee: MemberExpression[245,256]
              object: Identifier[245,251] name="events"
              property: Identifier[252,256] name="push"
            arguments: Literal[257,264] value="array" raw="\"array\""
          elements[1]: MemberExpression[267,280] computed
            object: Identifier[267,273] name="record"
            property: CallExpression[274,279]
              callee: Identifier[274,277] name="key"
  body[4]: FunctionDeclaration[285,350]
    id: Identifier[294,303] name="unrelated"
    params: Identifier[304,310] name="record"
    body: BlockStatement[312,350]
      body[0]: ExpressionStatement[315,332]
        expression: AssignmentExpression[315,331] operator="="
          left: MemberExpression[315,327]
            object: Identifier[315,321] name="record"
            property: Identifier[322,327] name="value"
          right: Literal[330,331] value=1 raw="1"
      body[1]: ReturnStatement[334,348]
        argument: ArrayExpression[341,347]
          elements[0]: Literal[342,343] value=2 raw="2"
          elements[1]: Literal[345,346] value=3 raw="3"
  body[5]: FunctionDeclaration[351,466]
    id: Identifier[360,369] name="commented"
    params: Identifier[370,376] name="record"
    body: BlockStatement[378,466]
      body[0]: ExpressionStatement[381,398]
        expression: AssignmentExpression[381,397] operator="="
          left: MemberExpression[381,393]
            object: Identifier[381,387] name="record"
            property: Identifier[388,393] name="value"
          right: Literal[396,397] value=2 raw="2"
      body[1]: ReturnStatement[428,464]
        argument: ArrayExpression[435,463]
          elements[0]: MemberExpression[436,448]
            object: Identifier[436,442] name="record"
            property: Identifier[443,448] name="other"
          elements[1]: MemberExpression[450,462]
            object: Identifier[450,456] name="record"
            property: Identifier[457,462] name="value"
  body[6]: ExpressionStatement[467,524]
    expression: CallExpression[467,523]
      callee: MemberExpression[467,478]
        object: Identifier[467,474] name="console"
        property: Identifier[475,478] name="log"
      arguments[0]: CallExpression[479,504]
        callee: MemberExpression[479,499]
          object: CallExpression[479,494]
            callee: Identifier[479,486] name="generic"
            arguments: Identifier[487,493] name="object"
          property: Identifier[495,499] name="join"
        arguments: Literal[500,503] value="," raw="\",\""
      arguments[1]: CallExpression[506,522]
        callee: MemberExpression[506,517]
          object: Identifier[506,512] name="events"
          property: Identifier[513,517] name="join"
        arguments: Literal[518,521] value="," raw="\",\""
  body[7]: ExpressionStatement[525,595]
    expression: CallExpression[525,594]
      callee: MemberExpression[525,536]
        object: Identifier[525,532] name="console"
        property: Identifier[533,536] name="log"
      arguments[0]: CallExpression[537,564]
        callee: MemberExpression[537,559]
          object: CallExpression[537,554]
            callee: Identifier[537,546] name="unrelated"
            arguments: Identifier[547,553] name="object"
          property: Identifier[555,559] name="join"
        arguments: Literal[560,563] value="," raw="\",\""
      arguments[1]: CallExpression[566,593]
        callee: MemberExpression[566,588]
          object: CallExpression[566,583]
            callee: Identifier[566,575] name="unrelated"
            arguments: Identifier[576,582] name="object"
          property: Identifier[584,588] name="join"
        arguments: Literal[589,592] value="," raw="\",\""
  body[8]: ExpressionStatement[596,637]
    expression: CallExpression[596,636]
      callee: MemberExpression[596,607]
        object: Identifier[596,603] name="console"
        property: Identifier[604,607] name="log"
      arguments: CallExpression[608,635]
        callee: MemberExpression[608,630]
          object: CallExpression[608,625]
            callee: Identifier[608,617] name="commented"
            arguments: Identifier[618,624] name="object"
          property: Identifier[626,630] name="join"
        arguments: Literal[631,634] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
var object = {
  get value() {
    events.push("get");
    return 3;
  },
  set value(input) {
    events.push("set:" + input);
  },
};
function key() {
  events.push("key");
  return "value";
}
function generic(record) {
  record[key()] = 1;
  return [events.push("array"), record[key()]];
}
function unrelated(record) {
  record.value = 1;
  return [2, 3];
}
function commented(record) {
  record.value = 2;
  return [record.other, record.value];
}
console.log(generic(object).join(","), events.join(","));
console.log(unrelated(object).join(","), unrelated(object).join(","));
console.log(commented(object).join(","));
```

## prints {"mode":"minify"}: code

```
var events=[];var object={get value(){events.push("get");return 3},set value(input){events.push("set:"+input)}};function key(){events.push("key");return"value"}function generic(record){record[key()]=1;return[events.push("array"),record[key()]]}function unrelated(record){record.value=1;return[2,3]}function commented(record){record.value=2;return[record.other,record.value]}console.log(generic(object).join(","),events.join(","));console.log(unrelated(object).join(","),unrelated(object).join(","));console.log(commented(object).join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"if_return":true},"mangle":false,"format":{"comments":"all"}}: code

```
var events=[],object={get value(){events.push("get");return 3},set value(input){events.push("set:"+input)}};function key(){events.push("key");return"value"}function generic(record){record[key()]=1;return[events.push("array"),record[key()]]}function unrelated(record){record.value=1;return[2,3]}function commented(record){record.value=2;
/* keep repeated return */
return[record.other,record.value]}console.log(generic(object).join(","),events.join(","));console.log(unrelated(object).join(","),unrelated(object).join(","));console.log(commented(object).join(","));
```

## prints {"mode":"copy"}: code

```
var events = [];
var object = {
 get value() { events.push("get"); return 3; },
 set value(input) { events.push("set:" + input); }
};
function key() { events.push("key"); return "value"; }
function generic(record) {
 record[key()] = 1;
 return [events.push("array"), record[key()]];
}
function unrelated(record) {
 record.value = 1;
 return [2, 3];
}
function commented(record) {
 record.value = 2;
 /* keep repeated return */
 return [record.other, record.value];
}
console.log(generic(object).join(","), events.join(","));
console.log(unrelated(object).join(","), unrelated(object).join(","));
console.log(commented(object).join(","));

```
