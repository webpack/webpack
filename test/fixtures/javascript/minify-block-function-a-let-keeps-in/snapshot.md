## tokenizes: tokens

```
comment[0,83|2,83|0,2]// comment[84,167|86,167|84,86]// name[168,178] .[178,179] name[179,183] =[184,185] string[186,194|187,193]="global" ;[194,195] const[196,201] name[202,205] =[206,207] [[208,209] ][209,210] ;[210,211] const[212,217] name[218,222] =[223,224] ([225,226] name[226,231] )[231,232] =>[233,235] name[236,239] .[239,240] name[240,244] ([244,245] name[245,251] ([251,252] name[252,257] )[257,258] )[258,259] ;[259,260] function[261,269] name[270,278] ([278,279] name[279,283] )[283,284] {[285,286] {[288,289] name[292,295] name[296,300] =[301,302] num[303,304] ;[304,305] switch[308,314] ([315,316] name[316,320] )[320,321] {[322,323] case[327,331] num[332,333] :[333,334] function[339,347] name[348,352] ([352,353] )[353,354] {[355,356] return[362,368] num[369,370] ;[370,371] }[376,377] name[382,386] ([386,387] name[387,391] ([391,392] )[392,393] )[393,394] ;[394,395] }[398,399] }[401,402] name[404,408] ([408,409] name[409,413] )[413,414] ;[414,415] }[416,417] function[418,426] name[427,434] ([434,435] name[435,439] )[439,440] {[441,442] {[444,445] const[448,453] name[454,458] =[459,460] name[461,465] ;[465,466] name[469,473] ([473,474] name[474,478] )[478,479] ;[479,480] {[483,484] function[488,496] name[497,501] ([501,502] )[502,503] {[504,505] return[510,516] num[517,518] ;[518,519] }[523,524] name[528,532] ([532,533] name[533,537] ([537,538] )[538,539] +/-[540,541] name[542,546] ([546,547] )[547,548] )[548,549] ;[549,550] }[553,554] }[556,557] name[559,563] ([563,564] typeof[564,570] name[571,575] )[575,576] ;[576,577] }[578,579] function[580,588] name[589,595] ([595,596] name[596,600] )[600,601] {[602,603] for[605,608] ([609,610] const[610,615] name[616,620] name[621,623] name[624,628] )[628,629] {[630,631] {[634,635] name[639,643] ([643,644] name[644,648] ([648,649] )[649,650] +/-[651,652] name[653,657] ([657,658] )[658,659] )[659,660] ;[660,661] function[665,673] name[674,678] ([678,679] )[679,680] {[681,682] return[687,693] num[694,695] ;[695,696] }[700,701] }[704,705] }[707,708] name[710,714] ([714,715] name[715,719] )[719,720] ;[720,721] }[722,723] function[724,732] name[733,740] ([740,741] name[741,745] )[745,746] {[747,748] try[750,753] {[754,755] throw[758,763] {[764,765] name[766,770] :[770,771] num[772,773] }[774,775] ;[775,776] }[778,779] catch[780,785] ([786,787] {[787,788] name[789,793] }[794,795] )[795,796] {[797,798] switch[801,807] ([808,809] name[809,813] )[813,814] {[815,816] case[820,824] num[825,826] :[826,827] function[832,840] name[841,845] ([845,846] )[846,847] {[848,849] return[855,861] num[862,863] ;[863,864] }[869,870] name[875,879] ([879,880] name[880,884] ([884,885] )[885,886] )[886,887] ;[887,888] }[891,892] }[894,895] name[897,901] ([901,902] name[902,906] )[906,907] ;[907,908] }[909,910] for[911,914] ([915,916] const[916,921] name[922,926] name[927,929] [[930,931] num[931,932] ,[932,933] num[934,935] ][935,936] )[936,937] {[938,939] name[941,949] ([949,950] name[950,954] )[954,955] ;[955,956] name[958,965] ([965,966] name[966,970] )[970,971] ;[971,972] name[974,980] ([980,981] [[981,982] name[982,986] ][986,987] )[987,988] ;[988,989] name[991,998] ([998,999] name[999,1003] )[1003,1004] ;[1004,1005] }[1006,1007] name[1008,1015] .[1015,1016] name[1016,1019] ([1019,1020] name[1020,1023] .[1023,1024] name[1024,1028] ([1028,1029] )[1029,1030] )[1030,1031] ;[1031,1032] end=1033
```

## parses: tree

```
Program[0,1033] sourceType="module"
  body[0]: ExpressionStatement[168,195]
    expression: AssignmentExpression[168,194] operator="="
      left: MemberExpression[168,183]
        object: Identifier[168,178] name="globalThis"
        property: Identifier[179,183] name="held"
      right: Literal[186,194] value="global" raw="\"global\""
  body[1]: VariableDeclaration[196,211] kind="const"
    declarations: VariableDeclarator[202,210]
      id: Identifier[202,205] name="log"
      init: ArrayExpression[208,210]
  body[2]: VariableDeclaration[212,260] kind="const"
    declarations: VariableDeclarator[218,259]
      id: Identifier[218,222] name="note"
      init: ArrowFunctionExpression[225,259] expression
        params: Identifier[226,231] name="value"
        body: CallExpression[236,259]
          callee: MemberExpression[236,244]
            object: Identifier[236,239] name="log"
            property: Identifier[240,244] name="push"
          arguments: CallExpression[245,258]
            callee: Identifier[245,251] name="String"
            arguments: Identifier[252,257] name="value"
  body[3]: FunctionDeclaration[261,417]
    id: Identifier[270,278] name="inSwitch"
    params: Identifier[279,283] name="kind"
    body: BlockStatement[285,417]
      body[0]: BlockStatement[288,402]
        body[0]: VariableDeclaration[292,305] kind="let"
          declarations: VariableDeclarator[296,304]
            id: Identifier[296,300] name="held"
            init: Literal[303,304] value=4 raw="4"
        body[1]: SwitchStatement[308,399]
          discriminant: Identifier[316,320] name="kind"
          cases: SwitchCase[327,395]
            test: Literal[332,333] value=1 raw="1"
            consequent[0]: FunctionDeclaration[339,377]
              id: Identifier[348,352] name="held"
              body: BlockStatement[355,377]
                body: ReturnStatement[362,371]
                  argument: Literal[369,370] value=7 raw="7"
            consequent[1]: ExpressionStatement[382,395]
              expression: CallExpression[382,394]
                callee: Identifier[382,386] name="note"
                arguments: CallExpression[387,393]
                  callee: Identifier[387,391] name="held"
      body[1]: ExpressionStatement[404,415]
        expression: CallExpression[404,414]
          callee: Identifier[404,408] name="note"
          arguments: Identifier[409,413] name="held"
  body[4]: FunctionDeclaration[418,579]
    id: Identifier[427,434] name="inBlock"
    params: Identifier[435,439] name="kind"
    body: BlockStatement[441,579]
      body[0]: BlockStatement[444,557]
        body[0]: VariableDeclaration[448,466] kind="const"
          declarations: VariableDeclarator[454,465]
            id: Identifier[454,458] name="held"
            init: Identifier[461,465] name="kind"
        body[1]: ExpressionStatement[469,480]
          expression: CallExpression[469,479]
            callee: Identifier[469,473] name="note"
            arguments: Identifier[474,478] name="held"
        body[2]: BlockStatement[483,554]
          body[0]: FunctionDeclaration[488,524]
            id: Identifier[497,501] name="held"
            body: BlockStatement[504,524]
              body: ReturnStatement[510,519]
                argument: Literal[517,518] value=8 raw="8"
          body[1]: ExpressionStatement[528,550]
            expression: CallExpression[528,549]
              callee: Identifier[528,532] name="note"
              arguments: BinaryExpression[533,548] operator="+"
                left: CallExpression[533,539]
                  callee: Identifier[533,537] name="held"
                right: CallExpression[542,548]
                  callee: Identifier[542,546] name="held"
      body[1]: ExpressionStatement[559,577]
        expression: CallExpression[559,576]
          callee: Identifier[559,563] name="note"
          arguments: UnaryExpression[564,575] prefix operator="typeof"
            argument: Identifier[571,575] name="held"
  body[5]: FunctionDeclaration[580,723]
    id: Identifier[589,595] name="inLoop"
    params: Identifier[596,600] name="list"
    body: BlockStatement[602,723]
      body[0]: ForOfStatement[605,708]
        left: VariableDeclaration[610,620] kind="const"
          declarations: VariableDeclarator[616,620]
            id: Identifier[616,620] name="held"
        right: Identifier[624,628] name="list"
        body: BlockStatement[630,708]
          body: BlockStatement[634,705]
            body[0]: ExpressionStatement[639,661]
              expression: CallExpression[639,660]
                callee: Identifier[639,643] name="note"
                arguments: BinaryExpression[644,659] operator="+"
                  left: CallExpression[644,650]
                    callee: Identifier[644,648] name="held"
                  right: CallExpression[653,659]
                    callee: Identifier[653,657] name="held"
            body[1]: FunctionDeclaration[665,701]
              id: Identifier[674,678] name="held"
              body: BlockStatement[681,701]
                body: ReturnStatement[687,696]
                  argument: Literal[694,695] value=9 raw="9"
      body[1]: ExpressionStatement[710,721]
        expression: CallExpression[710,720]
          callee: Identifier[710,714] name="note"
          arguments: Identifier[715,719] name="held"
  body[6]: FunctionDeclaration[724,910]
    id: Identifier[733,740] name="inCatch"
    params: Identifier[741,745] name="kind"
    body: BlockStatement[747,910]
      body[0]: TryStatement[750,895]
        block: BlockStatement[754,779]
          body: ThrowStatement[758,776]
            argument: ObjectExpression[764,775]
              properties: Property[766,773] kind="init"
                key: Identifier[766,770] name="held"
                value: Literal[772,773] value=5 raw="5"
        handler: CatchClause[780,895]
          param: ObjectPattern[787,795]
            properties: Property[789,793] shorthand kind="init"
              key: Identifier[789,793] name="held"
              value: Identifier[789,793] name="held"
          body: BlockStatement[797,895]
            body: SwitchStatement[801,892]
              discriminant: Identifier[809,813] name="kind"
              cases: SwitchCase[820,888]
                test: Literal[825,826] value=1 raw="1"
                consequent[0]: FunctionDeclaration[832,870]
                  id: Identifier[841,845] name="held"
                  body: BlockStatement[848,870]
                    body: ReturnStatement[855,864]
                      argument: Literal[862,863] value=6 raw="6"
                consequent[1]: ExpressionStatement[875,888]
                  expression: CallExpression[875,887]
                    callee: Identifier[875,879] name="note"
                    arguments: CallExpression[880,886]
                      callee: Identifier[880,884] name="held"
      body[1]: ExpressionStatement[897,908]
        expression: CallExpression[897,907]
          callee: Identifier[897,901] name="note"
          arguments: Identifier[902,906] name="held"
  body[7]: ForOfStatement[911,1007]
    left: VariableDeclaration[916,926] kind="const"
      declarations: VariableDeclarator[922,926]
        id: Identifier[922,926] name="kind"
    right: ArrayExpression[930,936]
      elements[0]: Literal[931,932] value=1 raw="1"
      elements[1]: Literal[934,935] value=2 raw="2"
    body: BlockStatement[938,1007]
      body[0]: ExpressionStatement[941,956]
        expression: CallExpression[941,955]
          callee: Identifier[941,949] name="inSwitch"
          arguments: Identifier[950,954] name="kind"
      body[1]: ExpressionStatement[958,972]
        expression: CallExpression[958,971]
          callee: Identifier[958,965] name="inBlock"
          arguments: Identifier[966,970] name="kind"
      body[2]: ExpressionStatement[974,989]
        expression: CallExpression[974,988]
          callee: Identifier[974,980] name="inLoop"
          arguments: ArrayExpression[981,987]
            elements: Identifier[982,986] name="kind"
      body[3]: ExpressionStatement[991,1005]
        expression: CallExpression[991,1004]
          callee: Identifier[991,998] name="inCatch"
          arguments: Identifier[999,1003] name="kind"
  body[8]: ExpressionStatement[1008,1032]
    expression: CallExpression[1008,1031]
      callee: MemberExpression[1008,1019]
        object: Identifier[1008,1015] name="console"
        property: Identifier[1016,1019] name="log"
      arguments: CallExpression[1020,1030]
        callee: MemberExpression[1020,1028]
          object: Identifier[1020,1023] name="log"
          property: Identifier[1024,1028] name="join"
```

## prints {"mode":"beautify"}: code

```
globalThis.held = "global";
const log = [];
const note = (value) => log.push(String(value));
function inSwitch(kind) {
  {
    let held = 4;
    switch (kind) {
      case 1:
        function held() {
          return 7;
        }
        note(held());
    }
  }
  note(held);
}
function inBlock(kind) {
  {
    const held = kind;
    note(held);
    {
      function held() {
        return 8;
      }
      note(held() + held());
    }
  }
  note(typeof held);
}
function inLoop(list) {
  for (const held of list) {
    {
      note(held() + held());
      function held() {
        return 9;
      }
    }
  }
  note(held);
}
function inCatch(kind) {
  try {
    throw { held: 5 };
  } catch ({ held }) {
    switch (kind) {
      case 1:
        function held() {
          return 6;
        }
        note(held());
    }
  }
  note(held);
}
for (const kind of [1, 2]) {
  inSwitch(kind);
  inBlock(kind);
  inLoop([kind]);
  inCatch(kind);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
globalThis.held="global";const log=[];const note=value=>log.push(String(value));function inSwitch(kind){{let held=4;switch(kind){case 1:function held(){return 7}note(held())}}note(held)}function inBlock(kind){{const held=kind;note(held);{function held(){return 8}note(held()+held())}}note(typeof held)}function inLoop(list){for(const held of list){{note(held()+held());function held(){return 9}}}note(held)}function inCatch(kind){try{throw{held:5}}catch({held}){switch(kind){case 1:function held(){return 6}note(held())}}note(held)}for(const kind of[1,2]){inSwitch(kind);inBlock(kind);inLoop([kind]);inCatch(kind)}console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
globalThis.held="global";const log=[],note=value=>log.push(String(value));function inSwitch(kind){{let held=4;switch(kind){case 1:function held(){return 7}note(held())}}note(held)}function inBlock(kind){{const held=kind;note(held);{function held(){return 8}note(held()+held())}}note(typeof held)}function inLoop(list){for(const held of list){note(held()+held());function held(){return 9}}note(held)}function inCatch(kind){try{throw{held:5}}catch({held}){switch(kind){case 1:function held(){return 6}note(held())}}note(held)}for(let kind of[1,2])inSwitch(kind),inBlock(kind),inLoop([kind]),inCatch(kind);console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false}: code

```
globalThis.held="global";let log=[],note=value=>log.push(String(value));function inSwitch(kind){{let held=4;switch(kind){case 1:function held(){return 7}note(held())}}note(held)}function inBlock(kind){{const held=kind;note(held);{function held(){return 8}note(held()+held())}}note(typeof held)}function inLoop(list){for(const held of list){note(held()+held());function held(){return 9}}note(held)}function inCatch(kind){try{throw{held:5}}catch({held}){switch(kind){case 1:function held(){return 6}note(held())}}note(held)}for(let kind of[1,2])inSwitch(kind),inBlock(kind),inLoop([kind]),inCatch(kind);console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
globalThis.held="global";const log=[],note=n=>log.push(String(n));function inSwitch(n){switch(n){case 1:function o(){return 7}note(o())}note(held)}function inBlock(n){note(n);{function o(){return 8}note(o()+o())}note(typeof held)}function inLoop(n){for(let o of n){note(e()+e());function e(){return 9}}note(held)}function inCatch(n){try{throw{held:5}}catch({held:o}){switch(n){case 1:function e(){return 6}note(e())}}note(held)}for(let n of[1,2])inSwitch(n),inBlock(n),inLoop([n]),inCatch(n);console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"keepFnames":true}}: code

```
globalThis.held="global";const log=[],note=n=>log.push(String(n));function inSwitch(n){{let held=4;switch(n){case 1:function held(){return 7}note(held())}}note(held)}function inBlock(n){{const held=n;note(held);{function held(){return 8}note(held()+held())}}note(typeof held)}function inLoop(n){for(const held of n){note(held()+held());function held(){return 9}}note(held)}function inCatch(n){try{throw{held:5}}catch({held}){switch(n){case 1:function held(){return 6}note(held())}}note(held)}for(let n of[1,2])inSwitch(n),inBlock(n),inLoop([n]),inCatch(n);console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{"keepFnames":true}}: code

```
globalThis.held="global";const log=[];const note=n=>log.push(String(n));function inSwitch(n){{let held=4;switch(n){case 1:function held(){return 7}note(held())}}note(held)}function inBlock(n){{const held=n;note(held);{function held(){return 8}note(held()+held())}}note(typeof held)}function inLoop(n){for(const held of n){{note(held()+held());function held(){return 9}}}note(held)}function inCatch(n){try{throw{held:5}}catch({held}){switch(n){case 1:function held(){return 6}note(held())}}note(held)}for(const n of[1,2]){inSwitch(n);inBlock(n);inLoop([n]);inCatch(n)}console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"reserved":["held"]}}: code

```
globalThis.held="global";const log=[],note=n=>log.push(String(n));function inSwitch(n){{let held=4;switch(n){case 1:function held(){return 7}note(held())}}note(held)}function inBlock(n){{const held=n;note(held);{function held(){return 8}note(held()+held())}}note(typeof held)}function inLoop(n){for(const held of n){note(held()+held());function held(){return 9}}note(held)}function inCatch(n){try{throw{held:5}}catch({held}){switch(n){case 1:function held(){return 6}note(held())}}note(held)}for(let n of[1,2])inSwitch(n),inBlock(n),inLoop([n]),inCatch(n);console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A sloppy block's function stays in its block where a `let`, a `catch` pattern or
// a class around it has its name; that name prints as long as the function's does.
globalThis.held = "global";
const log = [];
const note = (value) => log.push(String(value));
function inSwitch(kind) {
	{
		let held = 4;
		switch (kind) {
			case 1:
				function held() {
					return 7;
				}
				note(held());
		}
	}
	note(held);
}
function inBlock(kind) {
	{
		const held = kind;
		note(held);
		{
			function held() {
				return 8;
			}
			note(held() + held());
		}
	}
	note(typeof held);
}
function inLoop(list) {
	for (const held of list) {
		{
			note(held() + held());
			function held() {
				return 9;
			}
		}
	}
	note(held);
}
function inCatch(kind) {
	try {
		throw { held: 5 };
	} catch ({ held }) {
		switch (kind) {
			case 1:
				function held() {
					return 6;
				}
				note(held());
		}
	}
	note(held);
}
for (const kind of [1, 2]) {
	inSwitch(kind);
	inBlock(kind);
	inLoop([kind]);
	inCatch(kind);
}
console.log(log.join());

```
