## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,32] ([32,33] )[33,34] {[35,36] name[37,42] ++/--[42,44] ;[44,45] return[46,52] num[53,54] ;[54,55] }[56,57] const[58,63] name[64,70] =[71,72] {[73,74] name[76,81] :[81,82] num[83,84] ,[84,85] name[87,93] ([93,94] name[94,99] )[99,100] {[101,102] string[103,115|104,114]="use strict" ;[115,116] return[117,123] this[124,128] ==/!=/===/!==[129,132] name[133,142] ?[143,144] string[145,155|146,154]="detached" :[156,157] this[158,162] .[162,163] name[163,168] +/-[169,170] name[171,176] ;[176,177] }[178,179] }[180,181] ;[181,182] const[183,188] name[189,195] =[196,197] null[198,202] ;[202,203] name[204,211] .[211,212] name[212,215] ([215,216] name[216,222] ?.[222,224] name[224,230] ([230,231] name[231,239] ([239,240] )[240,241] )[241,242] ,[242,243] name[244,250] ?.[250,252] [[252,253] name[253,261] ([261,262] )[262,263] ][263,264] ,[264,265] name[266,271] )[271,272] ;[272,273] name[274,281] .[281,282] name[282,285] ([285,286] name[286,292] ?.[292,294] name[294,300] ([300,301] name[301,309] ([309,310] )[310,311] )[311,312] ,[312,313] name[314,320] .[320,321] name[321,327] ?.[327,329] ([329,330] name[330,338] ([338,339] )[339,340] )[340,341] ,[341,342] ([343,344] name[344,350] ?.[350,352] name[352,358] )[358,359] ([359,360] name[360,368] ([368,369] )[369,370] )[370,371] ,[371,372] name[373,378] )[378,379] ;[379,380] name[381,388] .[388,389] name[389,392] ([392,393] ([393,394] num[394,395] ,[395,396] name[397,403] ?.[403,405] name[405,411] )[411,412] ([412,413] name[413,421] ([421,422] )[422,423] )[423,424] ,[424,425] name[426,431] )[431,432] ;[432,433] name[434,441] .[441,442] name[442,445] ([445,446] name[446,452] .[452,453] name[453,460] ?.[460,462] ([462,463] name[463,471] ([471,472] )[472,473] )[473,474] ,[474,475] name[476,481] )[481,482] ;[482,483] name[484,491] .[491,492] name[492,495] ([495,496] delete[496,502] name[503,509] ?.[509,511] [[511,512] name[512,520] ([520,521] )[521,522] ][522,523] ,[523,524] name[525,530] )[530,531] ;[531,532] name[533,540] .[540,541] name[541,544] ([544,545] delete[545,551] name[552,558] ?.[558,560] [[560,561] name[561,566] ++/--[566,568] ][568,569] ,[569,570] name[571,576] ,[576,577] name[578,584] .[584,585] name[585,590] )[590,591] ;[591,592] name[593,596] name[597,608] =[609,610] num[611,612] ;[612,613] const[614,619] name[620,626] =[627,628] {[629,630] name[631,634] name[635,641] ([641,642] )[642,643] {[644,645] name[646,657] ++/--[657,659] ;[659,660] return[661,667] name[668,674] .[674,675] name[675,681] ;[681,682] }[683,684] ,[684,685] name[686,691] :[691,692] num[693,694] }[695,696] ;[696,697] name[698,705] .[705,706] name[706,709] ([709,710] name[710,716] .[716,717] name[717,723] ?.[723,725] ([725,726] name[726,734] ([734,735] )[735,736] )[736,737] ,[737,738] name[739,750] ,[750,751] name[752,757] )[757,758] ;[758,759] end=760
```

## parses: tree

```
Program[0,760] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,57]
    id: Identifier[24,32] name="argument"
    body: BlockStatement[35,57]
      body[0]: ExpressionStatement[37,45]
        expression: UpdateExpression[37,44] operator="++"
          argument: Identifier[37,42] name="calls"
      body[1]: ReturnStatement[46,55]
        argument: Literal[53,54] value=2 raw="2"
  body[2]: VariableDeclaration[58,182] kind="const"
    declarations: VariableDeclarator[64,181]
      id: Identifier[64,70] name="object"
      init: ObjectExpression[73,181]
        properties[0]: Property[76,84] kind="init"
          key: Identifier[76,81] name="value"
          value: Literal[83,84] value=5 raw="5"
        properties[1]: Property[87,179] method kind="init"
          key: Identifier[87,93] name="method"
          value: FunctionExpression[93,179]
            params: Identifier[94,99] name="other"
            body: BlockStatement[101,179]
              body[0]: ExpressionStatement[103,116] directive="use strict"
                expression: Literal[103,115] value="use strict" raw="\"use strict\""
              body[1]: ReturnStatement[117,177]
                argument: ConditionalExpression[124,176]
                  test: BinaryExpression[124,142] operator="==="
                    left: ThisExpression[124,128]
                    right: Identifier[133,142] name="undefined"
                  consequent: Literal[145,155] value="detached" raw="\"detached\""
                  alternate: BinaryExpression[158,176] operator="+"
                    left: MemberExpression[158,168]
                      object: ThisExpression[158,162]
                      property: Identifier[163,168] name="value"
                    right: Identifier[171,176] name="other"
  body[3]: VariableDeclaration[183,203] kind="const"
    declarations: VariableDeclarator[189,202]
      id: Identifier[189,195] name="absent"
      init: Literal[198,202] raw="null"
  body[4]: ExpressionStatement[204,273]
    expression: CallExpression[204,272]
      callee: MemberExpression[204,215]
        object: Identifier[204,211] name="console"
        property: Identifier[212,215] name="log"
      arguments[0]: ChainExpression[216,242]
        expression: CallExpression[216,242]
          callee: MemberExpression[216,230] optional
            object: Identifier[216,222] name="absent"
            property: Identifier[224,230] name="method"
          arguments: CallExpression[231,241]
            callee: Identifier[231,239] name="argument"
      arguments[1]: ChainExpression[244,264]
        expression: MemberExpression[244,264] computed optional
          object: Identifier[244,250] name="absent"
          property: CallExpression[253,263]
            callee: Identifier[253,261] name="argument"
      arguments[2]: Identifier[266,271] name="calls"
  body[5]: ExpressionStatement[274,380]
    expression: CallExpression[274,379]
      callee: MemberExpression[274,285]
        object: Identifier[274,281] name="console"
        property: Identifier[282,285] name="log"
      arguments[0]: ChainExpression[286,312]
        expression: CallExpression[286,312]
          callee: MemberExpression[286,300] optional
            object: Identifier[286,292] name="object"
            property: Identifier[294,300] name="method"
          arguments: CallExpression[301,311]
            callee: Identifier[301,309] name="argument"
      arguments[1]: ChainExpression[314,341]
        expression: CallExpression[314,341] optional
          callee: MemberExpression[314,327]
            object: Identifier[314,320] name="object"
            property: Identifier[321,327] name="method"
          arguments: CallExpression[330,340]
            callee: Identifier[330,338] name="argument"
      arguments[2]: CallExpression[343,371]
        callee: ChainExpression[344,358]
          expression: MemberExpression[344,358] optional
            object: Identifier[344,350] name="object"
            property: Identifier[352,358] name="method"
        arguments: CallExpression[360,370]
          callee: Identifier[360,368] name="argument"
      arguments[3]: Identifier[373,378] name="calls"
  body[6]: ExpressionStatement[381,433]
    expression: CallExpression[381,432]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments[0]: CallExpression[393,424]
        callee: SequenceExpression[394,411]
          expressions[0]: Literal[394,395] value=0 raw="0"
          expressions[1]: ChainExpression[397,411]
            expression: MemberExpression[397,411] optional
              object: Identifier[397,403] name="object"
              property: Identifier[405,411] name="method"
        arguments: CallExpression[413,423]
          callee: Identifier[413,421] name="argument"
      arguments[1]: Identifier[426,431] name="calls"
  body[7]: ExpressionStatement[434,483]
    expression: CallExpression[434,482]
      callee: MemberExpression[434,445]
        object: Identifier[434,441] name="console"
        property: Identifier[442,445] name="log"
      arguments[0]: ChainExpression[446,474]
        expression: CallExpression[446,474] optional
          callee: MemberExpression[446,460]
            object: Identifier[446,452] name="object"
            property: Identifier[453,460] name="missing"
          arguments: CallExpression[463,473]
            callee: Identifier[463,471] name="argument"
      arguments[1]: Identifier[476,481] name="calls"
  body[8]: ExpressionStatement[484,532]
    expression: CallExpression[484,531]
      callee: MemberExpression[484,495]
        object: Identifier[484,491] name="console"
        property: Identifier[492,495] name="log"
      arguments[0]: UnaryExpression[496,523] prefix operator="delete"
        argument: ChainExpression[503,523]
          expression: MemberExpression[503,523] computed optional
            object: Identifier[503,509] name="absent"
            property: CallExpression[512,522]
              callee: Identifier[512,520] name="argument"
      arguments[1]: Identifier[525,530] name="calls"
  body[9]: ExpressionStatement[533,592]
    expression: CallExpression[533,591]
      callee: MemberExpression[533,544]
        object: Identifier[533,540] name="console"
        property: Identifier[541,544] name="log"
      arguments[0]: UnaryExpression[545,569] prefix operator="delete"
        argument: ChainExpression[552,569]
          expression: MemberExpression[552,569] computed optional
            object: Identifier[552,558] name="object"
            property: UpdateExpression[561,568] operator="++"
              argument: Identifier[561,566] name="calls"
      arguments[1]: Identifier[571,576] name="calls"
      arguments[2]: MemberExpression[578,590]
        object: Identifier[578,584] name="object"
        property: Identifier[585,590] name="value"
  body[10]: VariableDeclaration[593,613] kind="let"
    declarations: VariableDeclarator[597,612]
      id: Identifier[597,608] name="getterCalls"
      init: Literal[611,612] value=0 raw="0"
  body[11]: VariableDeclaration[614,697] kind="const"
    declarations: VariableDeclarator[620,696]
      id: Identifier[620,626] name="holder"
      init: ObjectExpression[629,696]
        properties[0]: Property[631,684] kind="get"
          key: Identifier[635,641] name="method"
          value: FunctionExpression[641,684]
            body: BlockStatement[644,684]
              body[0]: ExpressionStatement[646,660]
                expression: UpdateExpression[646,659] operator="++"
                  argument: Identifier[646,657] name="getterCalls"
              body[1]: ReturnStatement[661,682]
                argument: MemberExpression[668,681]
                  object: Identifier[668,674] name="object"
                  property: Identifier[675,681] name="method"
        properties[1]: Property[686,694] kind="init"
          key: Identifier[686,691] name="value"
          value: Literal[693,694] value=8 raw="8"
  body[12]: ExpressionStatement[698,759]
    expression: CallExpression[698,758]
      callee: MemberExpression[698,709]
        object: Identifier[698,705] name="console"
        property: Identifier[706,709] name="log"
      arguments[0]: ChainExpression[710,737]
        expression: CallExpression[710,737] optional
          callee: MemberExpression[710,723]
            object: Identifier[710,716] name="holder"
            property: Identifier[717,723] name="method"
          arguments: CallExpression[726,736]
            callee: Identifier[726,734] name="argument"
      arguments[1]: Identifier[739,750] name="getterCalls"
      arguments[2]: Identifier[752,757] name="calls"
```

## prints {"mode":"beautify"}: code

```
let calls = 0;
function argument() {
  calls++;
  return 2;
}
const object =
  {
    value: 5,
    method(other) {
      "use strict";
      return this === undefined ? "detached" : this.value + other;
    }
  };
const absent = null;
console.log(absent?.method(argument()), absent?.[argument()], calls);
console.log(
  object?.method(argument()),
  object.method?.(argument()),
  (object?.method)(argument()),
  calls
);
console.log((0, object?.method)(argument()), calls);
console.log(object.missing?.(argument()), calls);
console.log(delete absent?.[argument()], calls);
console.log(delete object?.[calls++], calls, object.value);
let getterCalls = 0;
const holder =
  {
    get method() {
      getterCalls++;
      return object.method;
    },
    value: 8
  };
console.log(holder.method?.(argument()), getterCalls, calls);
```

## prints {"mode":"minify"}: code

```
let calls=0;function argument(){calls++;return 2}const object={value:5,method(other){"use strict";return this===undefined?"detached":this.value+other}};const absent=null;console.log(absent?.method(argument()),absent?.[argument()],calls);console.log(object?.method(argument()),object.method?.(argument()),(object?.method)(argument()),calls);console.log((0,object?.method)(argument()),calls);console.log(object.missing?.(argument()),calls);console.log(delete absent?.[argument()],calls);console.log(delete object?.[calls++],calls,object.value);let getterCalls=0;const holder={get method(){getterCalls++;return object.method},value:8};console.log(holder.method?.(argument()),getterCalls,calls);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
let calls=0;function argument(){calls++;return 2}const object={value:5,method(other){"use strict";return this===undefined?"detached":this.value+other}};const absent=null;console.log(absent?.method(argument()),absent?.[argument()],calls);console.log(object?.method(argument()),object.method?.(argument()),(object?.method)(argument()),calls);console.log((0,object?.method)(argument()),calls);console.log(object.missing?.(argument()),calls);console.log(delete absent?.[argument()],calls);console.log(delete object?.[calls++],calls,object.value);let getterCalls=0;const holder={get method(){getterCalls++;return object.method},value:8};console.log(holder.method?.(argument()),getterCalls,calls);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
let calls=0;function argument(){return calls++,2}const object={value:5,method(other){"use strict";return this===void 0?"detached":this.value+other}},absent=null;console.log(void 0,void 0,calls),console.log(object?.method(argument()),object.method?.(argument()),(object?.method)(argument()),calls),console.log((0,object?.method)(argument()),calls),console.log(object.missing?.(argument()),calls),console.log(!0,calls),console.log(delete object?.[calls++],calls,object.value);let getterCalls=0;const holder={get method(){return getterCalls++,object.method},value:8};console.log(holder.method?.(argument()),getterCalls,calls);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let e=0;function t(){return e++,2}let l={value:5,method(e){"use strict";return this===void 0?"detached":this.value+e}};console.log(void 0,void 0,e),console.log(l?.method(t()),l.method?.(t()),(l?.method)(t()),e),console.log((0,l?.method)(t()),e),console.log(l.missing?.(t()),e),console.log(!0,e),console.log(delete l?.[e++],e,l.value);let o=0,n={get method(){return o++,l.method},value:8};console.log(n.method?.(t()),o,e);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
let calls=0;function argument(){return calls++,2}const object={value:5,method(other){"use strict";return this===void 0?"detached":this.value+other}},absent=null;console.log(void 0,void 0,calls),console.log(object?.method(argument()),object.method?.(argument()),(object?.method)(argument()),calls),console.log((0,object?.method)(argument()),calls),console.log(object.missing?.(argument()),calls),console.log(!0,calls),console.log(delete object?.[calls++],calls,object.value);let getterCalls=0;const holder={get method(){return getterCalls++,object.method},value:8};console.log(holder.method?.(argument()),getterCalls,calls);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
let calls=0
function argument(){calls++
return 2}const object={value:5,method(e){"use strict"
return this===void 0?"detached":this.value+e}},absent=null
console.log(void 0,void 0,calls)
console.log(object?.method(argument()),object.method?.(argument()),(object?.method)(argument()),calls)
console.log((0,object?.method)(argument()),calls)
console.log(object.missing?.(argument()),calls)
console.log(!0,calls)
console.log(delete object?.[calls++],calls,object.value)
let getterCalls=0
const holder={get method(){getterCalls++
return object.method},value:8}
console.log(holder.method?.(argument()),getterCalls,calls)

```

## prints {"mode":"copy"}: code

```
let calls = 0;
function argument() { calls++; return 2; }
const object = {
	value: 5,
	method(other) { "use strict"; return this === undefined ? "detached" : this.value + other; }
};
const absent = null;
console.log(absent?.method(argument()), absent?.[argument()], calls);
console.log(object?.method(argument()), object.method?.(argument()), (object?.method)(argument()), calls);
console.log((0, object?.method)(argument()), calls);
console.log(object.missing?.(argument()), calls);
console.log(delete absent?.[argument()], calls);
console.log(delete object?.[calls++], calls, object.value);
let getterCalls = 0;
const holder = { get method() { getterCalls++; return object.method; }, value: 8 };
console.log(holder.method?.(argument()), getterCalls, calls);

```
