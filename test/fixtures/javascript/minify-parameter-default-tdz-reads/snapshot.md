## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,26] ([26,27] name[27,28] ,[28,29] name[30,31] )[31,32] {[33,34] try[36,39] {[40,41] name[44,51] .[51,52] name[52,55] ([55,56] name[56,57] ,[57,58] name[59,60] ([60,61] )[61,62] )[62,63] ;[63,64] }[66,67] catch[68,73] ([74,75] name[75,76] )[76,77] {[78,79] name[82,89] .[89,90] name[90,93] ([93,94] name[94,95] ,[95,96] name[97,98] .[98,99] name[99,103] )[103,104] ;[104,105] }[107,108] }[109,110] function[111,119] name[120,125] ([125,126] name[126,127] =[128,129] name[130,134] ?[135,136] name[137,138] :[139,140] name[141,142] ,[142,143] name[144,148] =[149,150] num[151,152] )[152,153] {[154,155] return[157,163] name[164,165] ;[165,166] }[167,168] function[169,177] name[178,182] ([182,183] name[183,184] =[185,186] name[187,188] ?[189,190] name[191,192] :[193,194] name[195,196] )[196,197] {[198,199] return[201,207] name[208,209] ;[209,210] }[211,212] function[213,221] name[222,228] ([228,229] name[229,230] =[231,232] ([233,234] ([234,235] )[235,236] =>[237,239] name[240,244] ?[245,246] name[247,248] :[249,250] name[251,252] )[252,253] ([253,254] )[254,255] ,[255,256] name[257,261] =[262,263] num[264,265] )[265,266] {[267,268] return[270,276] name[277,278] ;[278,279] }[280,281] function[282,290] name[291,298] ([298,299] name[299,300] ,[300,301] name[302,303] =[304,305] name[306,307] ?[308,309] name[310,311] :[312,313] name[314,315] )[315,316] {[317,318] return[320,326] name[327,328] ;[328,329] }[330,331] function[332,340] name[341,345] ([345,346] name[346,347] )[347,348] {[349,350] name[352,353] ++/--[353,355] ;[355,356] name[358,365] .[365,366] name[366,369] ([369,370] string[370,376|371,375]="body" ,[376,377] name[378,379] )[379,380] ;[380,381] return[383,389] name[390,391] ?[392,393] name[394,395] :[396,397] name[398,399] ;[399,400] }[401,402] name[403,409] ([409,410] string[410,417|411,416]="later" ,[417,418] function[419,427] ([428,429] )[429,430] {[431,432] return[433,439] name[440,445] ([445,446] )[446,447] ;[447,448] }[449,450] )[450,451] ;[451,452] name[453,459] ([459,460] string[460,466|461,465]="self" ,[466,467] function[468,476] ([477,478] )[478,479] {[480,481] return[482,488] name[489,493] ([493,494] )[494,495] ;[495,496] }[497,498] )[498,499] ;[499,500] name[501,507] ([507,508] string[508,516|509,515]="nested" ,[516,517] function[518,526] ([527,528] )[528,529] {[530,531] return[532,538] name[539,545] ([545,546] )[546,547] ;[547,548] }[549,550] )[550,551] ;[551,552] name[553,559] ([559,560] string[560,569|561,568]="earlier" ,[569,570] function[571,579] ([580,581] )[581,582] {[583,584] return[585,591] name[592,599] ([599,600] num[600,601] )[601,602] ;[602,603] }[604,605] )[605,606] ;[606,607] name[608,614] ([614,615] string[615,629|616,628]="written body" ,[629,630] function[631,639] ([640,641] )[641,642] {[643,644] return[645,651] name[652,656] ([656,657] num[657,658] )[658,659] ;[659,660] }[661,662] )[662,663] ;[663,664] name[665,671] ([671,672] string[672,688|673,687]="argument order" ,[688,689] function[690,698] ([699,700] )[700,701] {[702,703] return[705,711] name[712,717] ([717,718] void[718,722] num[723,724] ,[724,725] ([726,727] name[727,734] .[734,735] name[735,738] ([738,739] string[739,749|740,748]="argument" )[749,750] ,[750,751] num[752,753] )[753,754] )[754,755] ;[755,756] }[757,758] )[758,759] ;[759,760] name[761,767] ([767,768] string[768,784|769,783]="argument throw" ,[784,785] function[786,794] ([795,796] )[796,797] {[798,799] return[801,807] name[808,813] ([813,814] void[814,818] num[819,820] ,[820,821] ([822,823] function[823,831] ([832,833] )[833,834] {[835,836] name[839,846] .[846,847] name[847,850] ([850,851] string[851,870|852,869]="throwing argument" )[870,871] ;[871,872] throw[875,880] new[881,884] name[885,894] ([894,895] string[895,905|896,904]="argument" )[905,906] ;[906,907] }[909,910] )[910,911] ([911,912] )[912,913] )[913,914] ;[914,915] }[916,917] )[917,918] ;[918,919] end=920
```

## parses: tree

```
Program[0,920] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=2 raw="2"
  body[1]: FunctionDeclaration[11,110]
    id: Identifier[20,26] name="report"
    params[0]: Identifier[27,28] name="a"
    params[1]: Identifier[30,31] name="n"
    body: BlockStatement[33,110]
      body: TryStatement[36,108]
        block: BlockStatement[40,67]
          body: ExpressionStatement[44,64]
            expression: CallExpression[44,63]
              callee: MemberExpression[44,55]
                object: Identifier[44,51] name="console"
                property: Identifier[52,55] name="log"
              arguments[0]: Identifier[56,57] name="a"
              arguments[1]: CallExpression[59,62]
                callee: Identifier[59,60] name="n"
        handler: CatchClause[68,108]
          param: Identifier[75,76] name="e"
          body: BlockStatement[78,108]
            body: ExpressionStatement[82,105]
              expression: CallExpression[82,104]
                callee: MemberExpression[82,93]
                  object: Identifier[82,89] name="console"
                  property: Identifier[90,93] name="log"
                arguments[0]: Identifier[94,95] name="a"
                arguments[1]: MemberExpression[97,103]
                  object: Identifier[97,98] name="e"
                  property: Identifier[99,103] name="name"
  body[2]: FunctionDeclaration[111,168]
    id: Identifier[120,125] name="later"
    params[0]: AssignmentPattern[126,142]
      left: Identifier[126,127] name="a"
      right: ConditionalExpression[130,142]
        test: Identifier[130,134] name="next"
        consequent: Identifier[137,138] name="n"
        alternate: Identifier[141,142] name="n"
    params[1]: AssignmentPattern[144,152]
      left: Identifier[144,148] name="next"
      right: Literal[151,152] value=0 raw="0"
    body: BlockStatement[154,168]
      body: ReturnStatement[157,166]
        argument: Identifier[164,165] name="a"
  body[3]: FunctionDeclaration[169,212]
    id: Identifier[178,182] name="self"
    params: AssignmentPattern[183,196]
      left: Identifier[183,184] name="a"
      right: ConditionalExpression[187,196]
        test: Identifier[187,188] name="a"
        consequent: Identifier[191,192] name="n"
        alternate: Identifier[195,196] name="n"
    body: BlockStatement[198,212]
      body: ReturnStatement[201,210]
        argument: Identifier[208,209] name="a"
  body[4]: FunctionDeclaration[213,281]
    id: Identifier[222,228] name="nested"
    params[0]: AssignmentPattern[229,255]
      left: Identifier[229,230] name="a"
      right: CallExpression[233,255]
        callee: ArrowFunctionExpression[234,252] expression
          body: ConditionalExpression[240,252]
            test: Identifier[240,244] name="next"
            consequent: Identifier[247,248] name="n"
            alternate: Identifier[251,252] name="n"
    params[1]: AssignmentPattern[257,265]
      left: Identifier[257,261] name="next"
      right: Literal[264,265] value=0 raw="0"
    body: BlockStatement[267,281]
      body: ReturnStatement[270,279]
        argument: Identifier[277,278] name="a"
  body[5]: FunctionDeclaration[282,331]
    id: Identifier[291,298] name="earlier"
    params[0]: Identifier[299,300] name="b"
    params[1]: AssignmentPattern[302,315]
      left: Identifier[302,303] name="a"
      right: ConditionalExpression[306,315]
        test: Identifier[306,307] name="b"
        consequent: Identifier[310,311] name="n"
        alternate: Identifier[314,315] name="n"
    body: BlockStatement[317,331]
      body: ReturnStatement[320,329]
        argument: Identifier[327,328] name="a"
  body[6]: FunctionDeclaration[332,402]
    id: Identifier[341,345] name="body"
    params: Identifier[346,347] name="a"
    body: BlockStatement[349,402]
      body[0]: ExpressionStatement[352,356]
        expression: UpdateExpression[352,355] operator="++"
          argument: Identifier[352,353] name="a"
      body[1]: ExpressionStatement[358,381]
        expression: CallExpression[358,380]
          callee: MemberExpression[358,369]
            object: Identifier[358,365] name="console"
            property: Identifier[366,369] name="log"
          arguments[0]: Literal[370,376] value="body" raw="\"body\""
          arguments[1]: Identifier[378,379] name="a"
      body[2]: ReturnStatement[383,400]
        argument: ConditionalExpression[390,399]
          test: Identifier[390,391] name="a"
          consequent: Identifier[394,395] name="n"
          alternate: Identifier[398,399] name="n"
  body[7]: ExpressionStatement[403,452]
    expression: CallExpression[403,451]
      callee: Identifier[403,409] name="report"
      arguments[0]: Literal[410,417] value="later" raw="\"later\""
      arguments[1]: FunctionExpression[419,450]
        body: BlockStatement[431,450]
          body: ReturnStatement[433,448]
            argument: CallExpression[440,447]
              callee: Identifier[440,445] name="later"
  body[8]: ExpressionStatement[453,500]
    expression: CallExpression[453,499]
      callee: Identifier[453,459] name="report"
      arguments[0]: Literal[460,466] value="self" raw="\"self\""
      arguments[1]: FunctionExpression[468,498]
        body: BlockStatement[480,498]
          body: ReturnStatement[482,496]
            argument: CallExpression[489,495]
              callee: Identifier[489,493] name="self"
  body[9]: ExpressionStatement[501,552]
    expression: CallExpression[501,551]
      callee: Identifier[501,507] name="report"
      arguments[0]: Literal[508,516] value="nested" raw="\"nested\""
      arguments[1]: FunctionExpression[518,550]
        body: BlockStatement[530,550]
          body: ReturnStatement[532,548]
            argument: CallExpression[539,547]
              callee: Identifier[539,545] name="nested"
  body[10]: ExpressionStatement[553,607]
    expression: CallExpression[553,606]
      callee: Identifier[553,559] name="report"
      arguments[0]: Literal[560,569] value="earlier" raw="\"earlier\""
      arguments[1]: FunctionExpression[571,605]
        body: BlockStatement[583,605]
          body: ReturnStatement[585,603]
            argument: CallExpression[592,602]
              callee: Identifier[592,599] name="earlier"
              arguments: Literal[600,601] value=1 raw="1"
  body[11]: ExpressionStatement[608,664]
    expression: CallExpression[608,663]
      callee: Identifier[608,614] name="report"
      arguments[0]: Literal[615,629] value="written body" raw="\"written body\""
      arguments[1]: FunctionExpression[631,662]
        body: BlockStatement[643,662]
          body: ReturnStatement[645,660]
            argument: CallExpression[652,659]
              callee: Identifier[652,656] name="body"
              arguments: Literal[657,658] value=1 raw="1"
  body[12]: ExpressionStatement[665,760]
    expression: CallExpression[665,759]
      callee: Identifier[665,671] name="report"
      arguments[0]: Literal[672,688] value="argument order" raw="\"argument order\""
      arguments[1]: FunctionExpression[690,758]
        body: BlockStatement[702,758]
          body: ReturnStatement[705,756]
            argument: CallExpression[712,755]
              callee: Identifier[712,717] name="later"
              arguments[0]: UnaryExpression[718,724] prefix operator="void"
                argument: Literal[723,724] value=0 raw="0"
              arguments[1]: SequenceExpression[727,753]
                expressions[0]: CallExpression[727,750]
                  callee: MemberExpression[727,738]
                    object: Identifier[727,734] name="console"
                    property: Identifier[735,738] name="log"
                  arguments: Literal[739,749] value="argument" raw="\"argument\""
                expressions[1]: Literal[752,753] value=1 raw="1"
  body[13]: ExpressionStatement[761,919]
    expression: CallExpression[761,918]
      callee: Identifier[761,767] name="report"
      arguments[0]: Literal[768,784] value="argument throw" raw="\"argument throw\""
      arguments[1]: FunctionExpression[786,917]
        body: BlockStatement[798,917]
          body: ReturnStatement[801,915]
            argument: CallExpression[808,914]
              callee: Identifier[808,813] name="later"
              arguments[0]: UnaryExpression[814,820] prefix operator="void"
                argument: Literal[819,820] value=0 raw="0"
              arguments[1]: CallExpression[822,913]
                callee: FunctionExpression[823,910]
                  body: BlockStatement[835,910]
                    body[0]: ExpressionStatement[839,872]
                      expression: CallExpression[839,871]
                        callee: MemberExpression[839,850]
                          object: Identifier[839,846] name="console"
                          property: Identifier[847,850] name="log"
                        arguments: Literal[851,870] value="throwing argument" raw="\"throwing argument\""
                    body[1]: ThrowStatement[875,907]
                      argument: NewExpression[881,906]
                        callee: Identifier[885,894] name="TypeError"
                        arguments: Literal[895,905] value="argument" raw="\"argument\""
```

## prints {"mode":"beautify"}: code

```
var n = 2;
function report(a, n) {
  try {
    console.log(a, n());
  } catch (e) {
    console.log(a, e.name);
  }
}
function later(a = (next ? n : n), next = 0) {
  return a;
}
function self(a = (a ? n : n)) {
  return a;
}
function nested(a = (() => next ? n : n)(), next = 0) {
  return a;
}
function earlier(b, a = (b ? n : n)) {
  return a;
}
function body(a) {
  a++;
  console.log("body", a);
  return a ? n : n;
}
report("later", function () {
  return later();
});
report("self", function () {
  return self();
});
report("nested", function () {
  return nested();
});
report("earlier", function () {
  return earlier(1);
});
report("written body", function () {
  return body(1);
});
report("argument order", function () {
  return later(void 0, (console.log("argument"), 1));
});
report("argument throw", function () {
  return later(
    void 0,
    function () {
      console.log("throwing argument");
      throw new TypeError("argument");
    }()
  );
});
```

## prints {"mode":"minify"}: code

```
var n=2;function report(a,n){try{console.log(a,n())}catch(e){console.log(a,e.name)}}function later(a=(next?n:n),next=0){return a}function self(a=(a?n:n)){return a}function nested(a=(()=>next?n:n)(),next=0){return a}function earlier(b,a=(b?n:n)){return a}function body(a){a++;console.log("body",a);return a?n:n}report("later",function(){return later()});report("self",function(){return self()});report("nested",function(){return nested()});report("earlier",function(){return earlier(1)});report("written body",function(){return body(1)});report("argument order",function(){return later(void 0,(console.log("argument"),1))});report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw new TypeError("argument")}())});
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015}: code

```
var n=2;function report(a,n){try{console.log(a,n())}catch(e){console.log(a,e.name)}}function later(a=(next,n),next=0){return a}function self(a=(a,n)){return a}function nested(a=(next,n),next=0){return a}function earlier(b,a=(b,n)){return a}function body(a){return a++,console.log(`body`,a),n}report(`later`,function(){return later()}),report(`self`,function(){return self()}),report(`nested`,function(){return nested()}),report(`earlier`,function(){return earlier(1)}),report(`written body`,function(){return body(1)}),report(`argument order`,function(){return later(void 0,(console.log(`argument`),1))}),report(`argument throw`,function(){return later(void 0,function(){console.log(`throwing argument`);throw TypeError(`argument`)}())});
```

## prints {"mode":"copy"}: code

```
var n = 2;
function report(a, n) {
	try {
		console.log(a, n());
	} catch (e) {
		console.log(a, e.name);
	}
}
function later(a = next ? n : n, next = 0) {
	return a;
}
function self(a = a ? n : n) {
	return a;
}
function nested(a = (() => next ? n : n)(), next = 0) {
	return a;
}
function earlier(b, a = b ? n : n) {
	return a;
}
function body(a) {
	a++;
	console.log("body", a);
	return a ? n : n;
}
report("later", function () { return later(); });
report("self", function () { return self(); });
report("nested", function () { return nested(); });
report("earlier", function () { return earlier(1); });
report("written body", function () { return body(1); });
report("argument order", function () {
	return later(void 0, (console.log("argument"), 1));
});
report("argument throw", function () {
	return later(void 0, (function () {
		console.log("throwing argument");
		throw new TypeError("argument");
	})());
});

```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var n=2;function report(a,n){try{console.log(a,n())}catch(e){console.log(a,e.name)}}function later(a=(next,n),next=0){return a}function self(a=(a,n)){return a}function nested(a=(next,n),next=0){return a}function earlier(b,a=(b,n)){return a}function body(a){return a++,console.log("body",a),n}report("later",function(){return later()}),report("self",function(){return self()}),report("nested",function(){return nested()}),report("earlier",function(){return earlier(1)}),report("written body",function(){return body(1)}),report("argument order",function(){return later(void 0,(console.log("argument"),1))}),report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"script","compress":{"side_effects":false},"mangle":false}: code

```
var n=2;function report(a,n){try{console.log(a,n())}catch(e){console.log(a,e.name)}}function later(a=(next,n),next=0){return a}function self(a=(a,n)){return a}function nested(a=(next,n),next=0){return a}function earlier(b,a=(b,n)){return a}function body(a){return a++,console.log("body",a),a,n}report("later",function(){return later()}),report("self",function(){return self()}),report("nested",function(){return nested()}),report("earlier",function(){return earlier(1)}),report("written body",function(){return body(1)}),report("argument order",function(){return later(void 0,(console.log("argument"),1))}),report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"script","compress":{"defaults":false},"mangle":false}: code

```
var n=2;function report(a,n){try{console.log(a,n())}catch(e){console.log(a,e.name)}}function later(a=(next,n),next=0){return a}function self(a=(a,n)){return a}function nested(a=(next,n),next=0){return a}function earlier(b,a=(b,n)){return a}function body(a){a++;console.log("body",a);return n}report("later",function(){return later()});report("self",function(){return self()});report("nested",function(){return nested()});report("earlier",function(){return earlier(1)});report("written body",function(){return body(1)});report("argument order",function(){return later(void 0,(console.log("argument"),1))});report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
var n=2;function report(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function later(r=(e,n),e=0){return r}function self(r=(r,n)){return r}function nested(r=(e,n),e=0){return r}function earlier(r,e=(r,n)){return e}function body(r){return r++,console.log("body",r),n}report("later",function(){return later()}),report("self",function(){return self()}),report("nested",function(){return nested()}),report("earlier",function(){return earlier(1)}),report("written body",function(){return body(1)}),report("argument order",function(){return later(void 0,(console.log("argument"),1))}),report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"script","compress":{"side_effects":false},"mangle":true}: code

```
var n=2;function report(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function later(r=(e,n),e=0){return r}function self(r=(r,n)){return r}function nested(r=(e,n),e=0){return r}function earlier(r,e=(r,n)){return e}function body(r){return r++,console.log("body",r),r,n}report("later",function(){return later()}),report("self",function(){return self()}),report("nested",function(){return nested()}),report("earlier",function(){return earlier(1)}),report("written body",function(){return body(1)}),report("argument order",function(){return later(void 0,(console.log("argument"),1))}),report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"script","compress":{"defaults":false},"mangle":true}: code

```
var n=2;function report(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function later(r=(e,n),e=0){return r}function self(r=(r,n)){return r}function nested(r=(e,n),e=0){return r}function earlier(r,e=(r,n)){return e}function body(r){r++;console.log("body",r);return n}report("later",function(){return later()});report("self",function(){return self()});report("nested",function(){return nested()});report("earlier",function(){return earlier(1)});report("written body",function(){return body(1)});report("argument order",function(){return later(void 0,(console.log("argument"),1))});report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":true}: code

```
var n=2;function report(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function later(r=(e?n:n),e=0){return r}function self(r=(r?n:n)){return r}function nested(r=(()=>e?n:n)(),e=0){return r}function earlier(r,e=(r?n:n)){return e}function body(r){r++;console.log("body",r);return r?n:n}report("later",function(){return later()});report("self",function(){return self()});report("nested",function(){return nested()});report("earlier",function(){return earlier(1)});report("written body",function(){return body(1)});report("argument order",function(){return later(void 0,(console.log("argument"),1))});report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw new TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
function report(a,n){try{console.log(a,n())}catch(e){console.log(a,e.name)}}function later(a=(next,2),next=0){return a}report("later",function(){return later()}),report("self",function(){return function(a=(a,2)){return a}()}),report("nested",function(){return function(a=(next,2),next=0){return a}()}),report("earlier",function(){return function(b,a=(b,2)){return a}(1)}),report("written body",function(){return console.log("body",2),2}),report("argument order",function(){return later(void 0,(console.log("argument"),1))}),report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":false},"mangle":false}: code

```
function report(a,n){try{console.log(a,n())}catch(e){console.log(a,e.name)}}function later(a=(next,2),next=0){return a}report("later",function(){return later()});report("self",function(){return function(a=(a,2)){return a}()});report("nested",function(){return function(a=(next,2),next=0){return a}()});report("earlier",function(){return function(b,a=(b,2)){return a}(1)});report("written body",function(){return console.log("body",2),2});report("argument order",function(){return later(void 0,(console.log("argument"),1))});report("argument throw",function(){return later(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
function n(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function r(n=(r,2),r=0){return n}n("later",function(){return r()}),n("self",function(){return function(n=(n,2)){return n}()}),n("nested",function(){return function(n=(r,2),r=0){return n}()}),n("earlier",function(){return function(n,r=(n,2)){return r}(1)}),n("written body",function(){return console.log("body",2),2}),n("argument order",function(){return r(void 0,(console.log("argument"),1))}),n("argument throw",function(){return r(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":false},"mangle":true}: code

```
function n(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function r(n=(r,2),r=0){return n}n("later",function(){return r()});n("self",function(){return function(n=(n,2)){return n}()});n("nested",function(){return function(n=(r,2),r=0){return n}()});n("earlier",function(){return function(n,r=(n,2)){return r}(1)});n("written body",function(){return console.log("body",2),2});n("argument order",function(){return r(void 0,(console.log("argument"),1))});n("argument throw",function(){return r(void 0,function(){console.log("throwing argument");throw TypeError("argument")}())});
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":true}: code

```
var n=2;function r(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function e(r=(e?n:n),e=0){return r}function t(r=(r?n:n)){return r}function o(r=(()=>e?n:n)(),e=0){return r}function a(r,e=(r?n:n)){return e}function u(r){r++;console.log("body",r);return r?n:n}r("later",function(){return e()});r("self",function(){return t()});r("nested",function(){return o()});r("earlier",function(){return a(1)});r("written body",function(){return u(1)});r("argument order",function(){return e(void 0,(console.log("argument"),1))});r("argument throw",function(){return e(void 0,function(){console.log("throwing argument");throw new TypeError("argument")}())});
```
