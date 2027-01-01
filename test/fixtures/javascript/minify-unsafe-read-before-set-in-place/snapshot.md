## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,29] =[30,31] ([32,33] name[33,36] )[36,37] =>[38,40] {[41,42] try[44,47] {[48,49] name[52,55] ([55,56] )[56,57] ;[57,58] }[60,61] catch[62,67] ([68,69] name[69,74] )[74,75] {[76,77] name[80,83] .[83,84] name[84,88] ([88,89] name[89,94] .[94,95] name[95,99] )[99,100] ;[100,101] }[103,104] }[105,106] ;[106,107] name[108,115] ([115,116] ([116,117] )[117,118] =>[119,121] {[122,123] ([125,126] {[126,127] name[130,134] ([134,135] )[135,136] {[137,138] name[142,146] ;[146,147] }[150,151] }[153,154] )[154,155] .[155,156] name[156,160] ([160,161] )[161,162] ;[162,163] name[165,168] name[169,173] =[174,175] num[176,177] ;[177,178] }[179,180] )[180,181] ;[181,182] name[183,190] ([190,191] ([191,192] )[192,193] =>[194,196] {[197,198] ([200,201] ([201,202] )[202,203] =>[204,206] name[207,211] )[211,212] ([212,213] )[213,214] ;[214,215] name[217,220] .[220,221] name[221,225] ([225,226] num[226,227] )[227,228] ;[228,229] name[231,234] name[235,239] =[240,241] num[242,243] ;[243,244] name[246,249] .[249,250] name[250,254] ([254,255] name[255,259] )[259,260] ;[260,261] }[262,263] )[263,264] ;[264,265] name[266,273] ([273,274] ([274,275] )[275,276] =>[277,279] {[280,281] new[283,286] ([287,288] function[288,296] ([297,298] )[298,299] {[300,301] name[304,308] ;[308,309] }[311,312] )[312,313] ([313,314] )[314,315] ;[315,316] name[318,321] name[322,326] =[327,328] num[329,330] ;[330,331] }[332,333] )[333,334] ;[334,335] name[336,343] ([343,344] ([344,345] )[345,346] =>[347,349] {[350,351] new[353,356] ([357,358] class[358,363] {[364,365] name[368,379] ([379,380] )[380,381] {[382,383] name[387,391] ;[391,392] }[395,396] }[398,399] )[399,400] ([400,401] )[401,402] ;[402,403] name[405,408] name[409,413] =[414,415] num[416,417] ;[417,418] }[419,420] )[420,421] ;[421,422] name[423,430] ([430,431] ([431,432] )[432,433] =>[434,436] {[437,438] ([440,441] ([441,442] )[442,443] =>[444,446] {[447,448] ([451,452] ([452,453] )[453,454] =>[455,457] {[458,459] name[463,467] ;[467,468] }[471,472] )[472,473] ([473,474] )[474,475] ;[475,476] }[478,479] )[479,480] ([480,481] )[481,482] ;[482,483] name[485,488] name[489,493] =[494,495] num[496,497] ;[497,498] }[499,500] )[500,501] ;[501,502] name[503,510] ([510,511] ([511,512] )[512,513] =>[514,516] {[517,518] const[520,525] name[526,531] =[532,533] ([534,535] )[535,536] =>[537,539] name[540,544] ;[544,545] name[547,550] name[551,555] =[556,557] num[558,559] ;[559,560] name[562,565] .[565,566] name[566,570] ([570,571] name[571,576] ([576,577] )[577,578] )[578,579] ;[579,580] }[581,582] )[582,583] ;[583,584] name[585,592] .[592,593] name[593,596] ([596,597] name[597,600] .[600,601] name[601,605] ([605,606] )[606,607] )[607,608] ;[608,609] end=610
```

## parses: tree

```
Program[0,610] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,107] kind="const"
    declarations: VariableDeclarator[22,106]
      id: Identifier[22,29] name="attempt"
      init: ArrowFunctionExpression[32,106]
        params: Identifier[33,36] name="run"
        body: BlockStatement[41,106]
          body: TryStatement[44,104]
            block: BlockStatement[48,61]
              body: ExpressionStatement[52,58]
                expression: CallExpression[52,57]
                  callee: Identifier[52,55] name="run"
            handler: CatchClause[62,104]
              param: Identifier[69,74] name="error"
              body: BlockStatement[76,104]
                body: ExpressionStatement[80,101]
                  expression: CallExpression[80,100]
                    callee: MemberExpression[80,88]
                      object: Identifier[80,83] name="log"
                      property: Identifier[84,88] name="push"
                    arguments: MemberExpression[89,99]
                      object: Identifier[89,94] name="error"
                      property: Identifier[95,99] name="name"
  body[2]: ExpressionStatement[108,182]
    expression: CallExpression[108,181]
      callee: Identifier[108,115] name="attempt"
      arguments: ArrowFunctionExpression[116,180]
        body: BlockStatement[122,180]
          body[0]: ExpressionStatement[125,163]
            expression: CallExpression[125,162]
              callee: MemberExpression[125,160]
                object: ObjectExpression[126,154]
                  properties: Property[130,151] method kind="init"
                    key: Identifier[130,134] name="read"
                    value: FunctionExpression[134,151]
                      body: BlockStatement[137,151]
                        body: ExpressionStatement[142,147]
                          expression: Identifier[142,146] name="late"
                property: Identifier[156,160] name="read"
          body[1]: VariableDeclaration[165,178] kind="let"
            declarations: VariableDeclarator[169,177]
              id: Identifier[169,173] name="late"
              init: Literal[176,177] value=0 raw="0"
  body[3]: ExpressionStatement[183,265]
    expression: CallExpression[183,264]
      callee: Identifier[183,190] name="attempt"
      arguments: ArrowFunctionExpression[191,263]
        body: BlockStatement[197,263]
          body[0]: ExpressionStatement[200,215]
            expression: CallExpression[200,214]
              callee: ArrowFunctionExpression[201,211] expression
                body: Identifier[207,211] name="late"
          body[1]: ExpressionStatement[217,229]
            expression: CallExpression[217,228]
              callee: MemberExpression[217,225]
                object: Identifier[217,220] name="log"
                property: Identifier[221,225] name="push"
              arguments: Literal[226,227] value=1 raw="1"
          body[2]: VariableDeclaration[231,244] kind="let"
            declarations: VariableDeclarator[235,243]
              id: Identifier[235,239] name="late"
              init: Literal[242,243] value=0 raw="0"
          body[3]: ExpressionStatement[246,261]
            expression: CallExpression[246,260]
              callee: MemberExpression[246,254]
                object: Identifier[246,249] name="log"
                property: Identifier[250,254] name="push"
              arguments: Identifier[255,259] name="late"
  body[4]: ExpressionStatement[266,335]
    expression: CallExpression[266,334]
      callee: Identifier[266,273] name="attempt"
      arguments: ArrowFunctionExpression[274,333]
        body: BlockStatement[280,333]
          body[0]: ExpressionStatement[283,316]
            expression: NewExpression[283,315]
              callee: FunctionExpression[288,312]
                body: BlockStatement[300,312]
                  body: ExpressionStatement[304,309]
                    expression: Identifier[304,308] name="late"
          body[1]: VariableDeclaration[318,331] kind="let"
            declarations: VariableDeclarator[322,330]
              id: Identifier[322,326] name="late"
              init: Literal[329,330] value=0 raw="0"
  body[5]: ExpressionStatement[336,422]
    expression: CallExpression[336,421]
      callee: Identifier[336,343] name="attempt"
      arguments: ArrowFunctionExpression[344,420]
        body: BlockStatement[350,420]
          body[0]: ExpressionStatement[353,403]
            expression: NewExpression[353,402]
              callee: ClassExpression[358,399]
                body: ClassBody[364,399]
                  body: MethodDefinition[368,396] kind="constructor"
                    key: Identifier[368,379] name="constructor"
                    value: FunctionExpression[379,396]
                      body: BlockStatement[382,396]
                        body: ExpressionStatement[387,392]
                          expression: Identifier[387,391] name="late"
          body[1]: VariableDeclaration[405,418] kind="let"
            declarations: VariableDeclarator[409,417]
              id: Identifier[409,413] name="late"
              init: Literal[416,417] value=0 raw="0"
  body[6]: ExpressionStatement[423,502]
    expression: CallExpression[423,501]
      callee: Identifier[423,430] name="attempt"
      arguments: ArrowFunctionExpression[431,500]
        body: BlockStatement[437,500]
          body[0]: ExpressionStatement[440,483]
            expression: CallExpression[440,482]
              callee: ArrowFunctionExpression[441,479]
                body: BlockStatement[447,479]
                  body: ExpressionStatement[451,476]
                    expression: CallExpression[451,475]
                      callee: ArrowFunctionExpression[452,472]
                        body: BlockStatement[458,472]
                          body: ExpressionStatement[463,468]
                            expression: Identifier[463,467] name="late"
          body[1]: VariableDeclaration[485,498] kind="let"
            declarations: VariableDeclarator[489,497]
              id: Identifier[489,493] name="late"
              init: Literal[496,497] value=0 raw="0"
  body[7]: ExpressionStatement[503,584]
    expression: CallExpression[503,583]
      callee: Identifier[503,510] name="attempt"
      arguments: ArrowFunctionExpression[511,582]
        body: BlockStatement[517,582]
          body[0]: VariableDeclaration[520,545] kind="const"
            declarations: VariableDeclarator[526,544]
              id: Identifier[526,531] name="later"
              init: ArrowFunctionExpression[534,544] expression
                body: Identifier[540,544] name="late"
          body[1]: VariableDeclaration[547,560] kind="let"
            declarations: VariableDeclarator[551,559]
              id: Identifier[551,555] name="late"
              init: Literal[558,559] value=5 raw="5"
          body[2]: ExpressionStatement[562,580]
            expression: CallExpression[562,579]
              callee: MemberExpression[562,570]
                object: Identifier[562,565] name="log"
                property: Identifier[566,570] name="push"
              arguments: CallExpression[571,578]
                callee: Identifier[571,576] name="later"
  body[8]: ExpressionStatement[585,609]
    expression: CallExpression[585,608]
      callee: MemberExpression[585,596]
        object: Identifier[585,592] name="console"
        property: Identifier[593,596] name="log"
      arguments: CallExpression[597,607]
        callee: MemberExpression[597,605]
          object: Identifier[597,600] name="log"
          property: Identifier[601,605] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const attempt = (run) => {
  try {
    run();
  } catch (error) {
    log.push(error.name);
  }
};
attempt(() => {
  (
    {
      read() {
        late;
      }
    }
  ).read();
  let late = 0;
});
attempt(() => {
  (() => late)();
  log.push(1);
  let late = 0;
  log.push(late);
});
attempt(() => {
  new function () {
    late;
  }();
  let late = 0;
});
attempt(() => {
  new class {
    constructor() {
      late;
    }
  }();
  let late = 0;
});
attempt(() => {
  (
    () => {
      (
        () => {
          late;
        }
      )();
    }
  )();
  let late = 0;
});
attempt(() => {
  const later = () => late;
  let late = 5;
  log.push(later());
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const attempt=run=>{try{run()}catch(error){log.push(error.name)}};attempt(()=>{({read(){late}}).read();let late=0});attempt(()=>{(()=>late)();log.push(1);let late=0;log.push(late)});attempt(()=>{new function(){late};let late=0});attempt(()=>{new class{constructor(){late}};let late=0});attempt(()=>{(()=>{(()=>{late})()})();let late=0});attempt(()=>{const later=()=>late;let late=5;log.push(later())});console.log(log.join());
```

## prints {"mode":"minify","compress":{"unsafe":true,"pure_conversions":false},"mangle":true}: code

```
const log=[],attempt=t=>{try{t()}catch(t){log.push(t.name)}};attempt(()=>{t;let t=0});attempt(()=>{t,log.push(1);let t=0;log.push(0)});attempt(()=>{new function(){t};let t=0});attempt(()=>{new class{constructor(){t}};let t=0});attempt(()=>{t;let t=0});attempt(()=>{log.push(5)});console.log(log.join());
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":true}: code

```
const log=[],attempt=t=>{try{t()}catch(t){log.push(t.name)}};attempt(()=>{t;let t=0});attempt(()=>{t,log.push(1);let t=0;log.push(0)});attempt(()=>{new function(){t};let t=0});attempt(()=>{new class{constructor(){t}};let t=0});attempt(()=>{t;let t=0});attempt(()=>{log.push(5)});console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const attempt = (run) => {
	try {
		run();
	} catch (error) {
		log.push(error.name);
	}
};
attempt(() => {
	({
		read() {
			late;
		}
	}).read();
	let late = 0;
});
attempt(() => {
	(() => late)();
	log.push(1);
	let late = 0;
	log.push(late);
});
attempt(() => {
	new (function () {
		late;
	})();
	let late = 0;
});
attempt(() => {
	new (class {
		constructor() {
			late;
		}
	})();
	let late = 0;
});
attempt(() => {
	(() => {
		(() => {
			late;
		})();
	})();
	let late = 0;
});
attempt(() => {
	const later = () => late;
	let late = 5;
	log.push(later());
});
console.log(log.join());

```
