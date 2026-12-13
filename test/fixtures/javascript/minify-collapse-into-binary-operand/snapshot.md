## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] return[34,40] ++/--[41,43] name[43,48] ;[48,49] }[50,51] function[52,60] name[61,66] ([66,67] name[67,71] )[71,72] {[73,74] var[76,79] name[80,84] ,[84,85] name[86,94] ;[94,95] name[97,101] =[102,103] name[104,108] ([108,109] )[109,110] ;[110,111] name[113,117] _=[118,120] num[121,124] +/-[125,126] ([127,128] ([128,129] name[129,137] =[138,139] name[140,144] +/-[145,146] num[147,150] )[150,151] ,[151,152] ([153,154] ([154,155] name[155,163] %[164,165] num[166,169] )[169,170] +/-[171,172] num[173,176] )[176,177] %[178,179] num[180,183] )[183,184] +/-[185,186] num[187,188] ;[188,189] return[191,197] name[198,202] +/-[203,204] name[205,209] ;[209,210] }[211,212] var[213,216] name[217,220] =[221,222] {[223,224] name[226,227] :[227,228] function[229,237] ([238,239] )[239,240] {[241,242] return[245,251] this[252,256] ==/!=/===/!==[257,260] name[261,264] ;[264,265] }[267,268] }[269,270] ;[270,271] function[272,280] name[281,285] ([285,286] name[286,287] )[287,288] {[289,290] var[292,295] name[296,297] ,[297,298] name[299,300] ;[300,301] return[303,309] [[310,311] name[314,315] +/-[316,317] ([318,319] ([319,320] name[320,321] =[322,323] name[324,328] ([328,329] )[329,330] )[330,331] ,[331,332] name[333,334] +/-[335,336] num[337,338] )[338,339] ,[339,340] name[343,344] +/-[345,346] ([347,348] ([348,349] name[349,350] =[351,352] name[353,357] ([357,358] )[358,359] )[359,360] ,[360,361] name[362,363] )[363,364] +/-[365,366] name[367,368] ,[368,369] name[372,373] *[374,375] ([376,377] ([377,378] name[378,379] =[380,381] name[382,386] ([386,387] )[387,388] )[388,389] ,[389,390] name[391,392] .[392,393] name[393,401] ([401,402] )[402,403] )[403,404] ,[404,405] name[408,409] +/-[410,411] ([412,413] ([413,414] name[414,415] =[416,417] [[418,419] name[419,423] ([423,424] )[424,425] ][425,426] )[426,427] ,[427,428] name[429,430] .[430,431] name[431,437] )[437,438] ,[438,439] ([442,443] ([443,444] name[444,445] =[446,447] name[448,451] )[451,452] ,[452,453] name[454,455] .[455,456] name[456,457] )[457,458] ([458,459] )[459,460] ,[460,461] name[464,465] +/-[466,467] ([468,469] ([469,470] name[470,471] =[472,473] {[474,475] name[476,477] :[477,478] name[479,483] ([483,484] )[484,485] }[486,487] )[487,488] ,[488,489] name[490,491] .[491,492] name[492,493] *[494,495] num[496,497] )[497,498] ,[498,499] name[502,503] +/-[504,505] ([506,507] ([507,508] name[508,509] =[510,511] name[512,516] ([516,517] )[517,518] )[518,519] ,[519,520] name[521,522] +/-[523,524] num[525,526] )[526,527] +/-[528,529] name[530,531] ][533,534] ;[534,535] }[536,537] name[538,545] .[545,546] name[546,549] ([549,550] name[550,555] ([555,556] string[556,559|557,558]="t" )[559,560] ,[560,561] name[562,566] ([566,567] num[567,569] )[569,570] .[570,571] name[571,575] ([575,576] )[576,577] ,[577,578] name[579,584] )[584,585] ;[585,586] end=587
```

## parses: tree

```
Program[0,587] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,51]
    id: Identifier[24,28] name="next"
    body: BlockStatement[31,51]
      body: ReturnStatement[34,49]
        argument: UpdateExpression[41,48] prefix operator="++"
          argument: Identifier[43,48] name="calls"
  body[2]: FunctionDeclaration[52,212]
    id: Identifier[61,66] name="endOf"
    params: Identifier[67,71] name="unit"
    body: BlockStatement[73,212]
      body[0]: VariableDeclaration[76,95] kind="var"
        declarations[0]: VariableDeclarator[80,84]
          id: Identifier[80,84] name="time"
        declarations[1]: VariableDeclarator[86,94]
          id: Identifier[86,94] name="dividend"
      body[1]: ExpressionStatement[97,111]
        expression: AssignmentExpression[97,110] operator="="
          left: Identifier[97,101] name="time"
          right: CallExpression[104,110]
            callee: Identifier[104,108] name="next"
      body[2]: ExpressionStatement[113,189]
        expression: AssignmentExpression[113,188] operator="+="
          left: Identifier[113,117] name="time"
          right: BinaryExpression[121,188] operator="-"
            left: BinaryExpression[121,184] operator="-"
              left: Literal[121,124] value=100 raw="100"
              right: SequenceExpression[128,183]
                expressions[0]: AssignmentExpression[129,150] operator="="
                  left: Identifier[129,137] name="dividend"
                  right: BinaryExpression[140,150] operator="+"
                    left: Identifier[140,144] name="time"
                    right: Literal[147,150] value=100 raw="100"
                expressions[1]: BinaryExpression[153,183] operator="%"
                  left: BinaryExpression[154,176] operator="+"
                    left: BinaryExpression[155,169] operator="%"
                      left: Identifier[155,163] name="dividend"
                      right: Literal[166,169] value=100 raw="100"
                    right: Literal[173,176] value=100 raw="100"
                  right: Literal[180,183] value=100 raw="100"
            right: Literal[187,188] value=1 raw="1"
      body[3]: ReturnStatement[191,210]
        argument: BinaryExpression[198,209] operator="+"
          left: Identifier[198,202] name="unit"
          right: Identifier[205,209] name="time"
  body[3]: VariableDeclaration[213,271] kind="var"
    declarations: VariableDeclarator[217,270]
      id: Identifier[217,220] name="box"
      init: ObjectExpression[223,270]
        properties: Property[226,268] kind="init"
          key: Identifier[226,227] name="f"
          value: FunctionExpression[229,268]
            body: BlockStatement[241,268]
              body: ReturnStatement[245,265]
                argument: BinaryExpression[252,264] operator="==="
                  left: ThisExpression[252,256]
                  right: Identifier[261,264] name="box"
  body[4]: FunctionDeclaration[272,537]
    id: Identifier[281,285] name="rest"
    params: Identifier[286,287] name="a"
    body: BlockStatement[289,537]
      body[0]: VariableDeclaration[292,301] kind="var"
        declarations[0]: VariableDeclarator[296,297]
          id: Identifier[296,297] name="d"
        declarations[1]: VariableDeclarator[299,300]
          id: Identifier[299,300] name="e"
      body[1]: ReturnStatement[303,535]
        argument: ArrayExpression[310,534]
          elements[0]: BinaryExpression[314,339] operator="-"
            left: Identifier[314,315] name="a"
            right: SequenceExpression[319,338]
              expressions[0]: AssignmentExpression[320,330] operator="="
                left: Identifier[320,321] name="d"
                right: CallExpression[324,330]
                  callee: Identifier[324,328] name="next"
              expressions[1]: BinaryExpression[333,338] operator="-"
                left: Identifier[333,334] name="d"
                right: Literal[337,338] value=1 raw="1"
          elements[1]: BinaryExpression[343,368] operator="+"
            left: BinaryExpression[343,364] operator="+"
              left: Identifier[343,344] name="a"
              right: SequenceExpression[348,363]
                expressions[0]: AssignmentExpression[349,359] operator="="
                  left: Identifier[349,350] name="e"
                  right: CallExpression[353,359]
                    callee: Identifier[353,357] name="next"
                expressions[1]: Identifier[362,363] name="e"
            right: Identifier[367,368] name="e"
          elements[2]: BinaryExpression[372,404] operator="*"
            left: Identifier[372,373] name="a"
            right: SequenceExpression[377,403]
              expressions[0]: AssignmentExpression[378,388] operator="="
                left: Identifier[378,379] name="d"
                right: CallExpression[382,388]
                  callee: Identifier[382,386] name="next"
              expressions[1]: CallExpression[391,403]
                callee: MemberExpression[391,401]
                  object: Identifier[391,392] name="d"
                  property: Identifier[393,401] name="toString"
          elements[3]: BinaryExpression[408,438] operator="-"
            left: Identifier[408,409] name="a"
            right: SequenceExpression[413,437]
              expressions[0]: AssignmentExpression[414,426] operator="="
                left: Identifier[414,415] name="d"
                right: ArrayExpression[418,426]
                  elements: CallExpression[419,425]
                    callee: Identifier[419,423] name="next"
              expressions[1]: MemberExpression[429,437]
                object: Identifier[429,430] name="d"
                property: Identifier[431,437] name="length"
          elements[4]: CallExpression[442,460]
            callee: SequenceExpression[443,457]
              expressions[0]: AssignmentExpression[444,451] operator="="
                left: Identifier[444,445] name="d"
                right: Identifier[448,451] name="box"
              expressions[1]: MemberExpression[454,457]
                object: Identifier[454,455] name="d"
                property: Identifier[456,457] name="f"
          elements[5]: BinaryExpression[464,498] operator="-"
            left: Identifier[464,465] name="a"
            right: SequenceExpression[469,497]
              expressions[0]: AssignmentExpression[470,487] operator="="
                left: Identifier[470,471] name="d"
                right: ObjectExpression[474,487]
                  properties: Property[476,485] kind="init"
                    key: Identifier[476,477] name="x"
                    value: CallExpression[479,485]
                      callee: Identifier[479,483] name="next"
              expressions[1]: BinaryExpression[490,497] operator="*"
                left: MemberExpression[490,493]
                  object: Identifier[490,491] name="d"
                  property: Identifier[492,493] name="x"
                right: Literal[496,497] value=2 raw="2"
          elements[6]: BinaryExpression[502,531] operator="+"
            left: BinaryExpression[502,527] operator="-"
              left: Identifier[502,503] name="a"
              right: SequenceExpression[507,526]
                expressions[0]: AssignmentExpression[508,518] operator="="
                  left: Identifier[508,509] name="d"
                  right: CallExpression[512,518]
                    callee: Identifier[512,516] name="next"
                expressions[1]: BinaryExpression[521,526] operator="-"
                  left: Identifier[521,522] name="d"
                  right: Literal[525,526] value=1 raw="1"
            right: Identifier[530,531] name="d"
  body[5]: ExpressionStatement[538,586]
    expression: CallExpression[538,585]
      callee: MemberExpression[538,549]
        object: Identifier[538,545] name="console"
        property: Identifier[546,549] name="log"
      arguments[0]: CallExpression[550,560]
        callee: Identifier[550,555] name="endOf"
        arguments: Literal[556,559] value="t" raw="\"t\""
      arguments[1]: CallExpression[562,577]
        callee: MemberExpression[562,575]
          object: CallExpression[562,570]
            callee: Identifier[562,566] name="rest"
            arguments: Literal[567,569] value=10 raw="10"
          property: Identifier[571,575] name="join"
      arguments[2]: Identifier[579,584] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function next() {
  return ++calls;
}
function endOf(unit) {
  var time, dividend;
  time = next();
  time += 100 - (dividend = time + 100, (dividend % 100 + 100) % 100) - 1;
  return unit + time;
}
var box =
  {
    f: function() {
      return this === box;
    }
  };
function rest(a) {
  var d, e;
  return [
    a - (d = next(), d - 1),
    a + (e = next(), e) + e,
    a * (d = next(), d.toString()),
    a - (d = [next()], d.length),
    (d = box, d.f)(),
    a - (d = { x: next() }, d.x * 2),
    a - (d = next(), d - 1) + d
  ];
}
console.log(endOf("t"), rest(10).join(), calls);
```

## prints {"mode":"minify"}: code

```
var calls=0;function next(){return++calls}function endOf(unit){var time,dividend;time=next();time+=100-(dividend=time+100,(dividend%100+100)%100)-1;return unit+time}var box={f:function(){return this===box}};function rest(a){var d,e;return[a-(d=next(),d-1),a+(e=next(),e)+e,a*(d=next(),d.toString()),a-(d=[next()],d.length),(d=box,d.f)(),a-(d={x:next()},d.x*2),a-(d=next(),d-1)+d]}console.log(endOf("t"),rest(10).join(),calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function next(){return++calls}function endOf(unit){var time=next();return time+=100-((time+100)%100+100)%100-1,unit+time}var box={f:function(){return this===box}};function rest(a){var d,e;return[a-(d=next(),d-1),a+(e=next())+e,a*(d=next()).toString(),a-(d=[next()]).length,(d=box,d.f)(),a-(d={x:next()},d.x*2),a-(d=next(),d-1)+d]}console.log(endOf("t"),rest(10).join(),calls);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var calls=0;function next(){return++calls}function endOf(unit){var time=next();return time+=100-((time+100)%100+100)%100-1,unit+time}var box={f:function(){return this===box}};function rest(a){var d,e;return[a-(d=next(),d-1),a+(e=next())+e,a*(d=next()).toString(),a-(d=[next()]).length,(d=box,d.f)(),a-(d={x:next()},d.x*2),a-(d=next(),d-1)+d]}console.log(endOf(`t`),rest(10).join(),calls);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function next() {
	return ++calls;
}
function endOf(unit) {
	var time, dividend;
	time = next();
	time += 100 - ((dividend = time + 100), ((dividend % 100) + 100) % 100) - 1;
	return unit + time;
}
var box = {
	f: function () {
		return this === box;
	}
};
function rest(a) {
	var d, e;
	return [
		a - ((d = next()), d - 1),
		a + ((e = next()), e) + e,
		a * ((d = next()), d.toString()),
		a - ((d = [next()]), d.length),
		((d = box), d.f)(),
		a - ((d = { x: next() }), d.x * 2),
		a - ((d = next()), d - 1) + d
	];
}
console.log(endOf("t"), rest(10).join(), calls);

```
