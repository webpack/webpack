## tokenizes: tokens

```
comment[0,80|2,80|0,2]// comment[81,157|83,157|81,83]// const[158,163] name[164,167] =[168,169] [[170,171] ][171,172] ;[172,173] const[174,179] name[180,184] =[185,186] ([187,188] name[188,193] )[193,194] =>[195,197] name[198,201] .[201,202] name[202,206] ([206,207] name[207,213] ([213,214] name[214,219] )[219,220] )[220,221] ;[221,222] function[223,231] name[232,238] ([238,239] )[239,240] {[241,242] name[244,248] :[248,249] {[250,251] name[254,258] ([258,259] num[259,260] )[260,261] ;[261,262] function[265,273] name[274,278] ([278,279] name[279,284] )[284,285] {[286,287] name[291,295] ([295,296] name[296,301] )[301,302] ;[302,303] }[306,307] break[310,315] name[316,320] ;[320,321] if[324,326] ([327,328] num[328,329] )[329,330] {[331,332] function[336,344] name[345,349] ([349,350] )[350,351] {[352,353] }[353,354] }[357,358] }[360,361] name[363,367] ([367,368] typeof[368,374] name[375,379] )[379,380] ;[380,381] }[382,383] function[384,392] name[393,398] ([398,399] name[399,403] )[403,404] {[405,406] switch[408,414] ([415,416] name[416,420] )[420,421] {[422,423] case[426,430] num[431,432] :[432,433] {[434,435] name[439,443] ([443,444] typeof[444,450] name[451,456] )[456,457] ;[457,458] break[462,467] ;[467,468] if[472,474] ([475,476] name[476,480] )[480,481] {[482,483] function[488,496] name[497,502] ([502,503] )[503,504] {[505,506] return[512,518] num[519,520] ;[520,521] }[526,527] }[531,532] function[536,544] name[545,550] ([550,551] )[551,552] {[553,554] return[559,565] num[566,567] ;[567,568] }[572,573] }[576,577] }[579,580] name[582,586] ([586,587] typeof[587,593] name[594,599] )[599,600] ;[600,601] }[602,603] function[604,612] name[613,618] ([618,619] )[619,620] {[621,622] name[624,628] :[628,629] {[630,631] name[634,638] ([638,639] string[639,646|640,645]="alone" )[646,647] ;[647,648] break[651,656] name[657,661] ;[661,662] if[665,667] ([668,669] num[669,670] )[670,671] {[672,673] function[677,685] name[686,690] ([690,691] )[691,692] {[693,694] }[694,695] }[698,699] }[701,702] name[704,708] ([708,709] typeof[709,715] name[716,720] )[720,721] ;[721,722] }[723,724] name[725,731] ([731,732] )[732,733] ;[733,734] name[735,740] ([740,741] num[741,742] )[742,743] ;[743,744] name[745,750] ([750,751] num[751,752] )[752,753] ;[753,754] name[755,760] ([760,761] )[761,762] ;[762,763] name[764,771] .[771,772] name[772,775] ([775,776] name[776,779] .[779,780] name[780,784] ([784,785] )[785,786] )[786,787] ;[787,788] end=789
```

## parses: tree

```
Program[0,789] sourceType="module"
  body[0]: VariableDeclaration[158,173] kind="const"
    declarations: VariableDeclarator[164,172]
      id: Identifier[164,167] name="log"
      init: ArrayExpression[170,172]
  body[1]: VariableDeclaration[174,222] kind="const"
    declarations: VariableDeclarator[180,221]
      id: Identifier[180,184] name="note"
      init: ArrowFunctionExpression[187,221] expression
        params: Identifier[188,193] name="value"
        body: CallExpression[198,221]
          callee: MemberExpression[198,206]
            object: Identifier[198,201] name="log"
            property: Identifier[202,206] name="push"
          arguments: CallExpression[207,220]
            callee: Identifier[207,213] name="String"
            arguments: Identifier[214,219] name="value"
  body[2]: FunctionDeclaration[223,383]
    id: Identifier[232,238] name="before"
    body: BlockStatement[241,383]
      body[0]: LabeledStatement[244,361]
        label: Identifier[244,248] name="done"
        body: BlockStatement[250,361]
          body[0]: ExpressionStatement[254,262]
            expression: CallExpression[254,261]
              callee: Identifier[254,258] name="same"
              arguments: Literal[259,260] value=3 raw="3"
          body[1]: FunctionDeclaration[265,307]
            id: Identifier[274,278] name="same"
            params: Identifier[279,284] name="value"
            body: BlockStatement[286,307]
              body: ExpressionStatement[291,303]
                expression: CallExpression[291,302]
                  callee: Identifier[291,295] name="note"
                  arguments: Identifier[296,301] name="value"
          body[2]: BreakStatement[310,321]
            label: Identifier[316,320] name="done"
          body[3]: IfStatement[324,358]
            test: Literal[328,329] value=0 raw="0"
            consequent: BlockStatement[331,358]
              body: FunctionDeclaration[336,354]
                id: Identifier[345,349] name="same"
                body: BlockStatement[352,354]
      body[1]: ExpressionStatement[363,381]
        expression: CallExpression[363,380]
          callee: Identifier[363,367] name="note"
          arguments: UnaryExpression[368,379] prefix operator="typeof"
            argument: Identifier[375,379] name="same"
  body[3]: FunctionDeclaration[384,603]
    id: Identifier[393,398] name="after"
    params: Identifier[399,403] name="kind"
    body: BlockStatement[405,603]
      body[0]: SwitchStatement[408,580]
        discriminant: Identifier[416,420] name="kind"
        cases: SwitchCase[426,577]
          test: Literal[431,432] value=1 raw="1"
          consequent: BlockStatement[434,577]
            body[0]: ExpressionStatement[439,458]
              expression: CallExpression[439,457]
                callee: Identifier[439,443] name="note"
                arguments: UnaryExpression[444,456] prefix operator="typeof"
                  argument: Identifier[451,456] name="later"
            body[1]: BreakStatement[462,468]
            body[2]: IfStatement[472,532]
              test: Identifier[476,480] name="note"
              consequent: BlockStatement[482,532]
                body: FunctionDeclaration[488,527]
                  id: Identifier[497,502] name="later"
                  body: BlockStatement[505,527]
                    body: ReturnStatement[512,521]
                      argument: Literal[519,520] value=1 raw="1"
            body[3]: FunctionDeclaration[536,573]
              id: Identifier[545,550] name="later"
              body: BlockStatement[553,573]
                body: ReturnStatement[559,568]
                  argument: Literal[566,567] value=2 raw="2"
      body[1]: ExpressionStatement[582,601]
        expression: CallExpression[582,600]
          callee: Identifier[582,586] name="note"
          arguments: UnaryExpression[587,599] prefix operator="typeof"
            argument: Identifier[594,599] name="later"
  body[4]: FunctionDeclaration[604,724]
    id: Identifier[613,618] name="alone"
    body: BlockStatement[621,724]
      body[0]: LabeledStatement[624,702]
        label: Identifier[624,628] name="done"
        body: BlockStatement[630,702]
          body[0]: ExpressionStatement[634,648]
            expression: CallExpression[634,647]
              callee: Identifier[634,638] name="note"
              arguments: Literal[639,646] value="alone" raw="\"alone\""
          body[1]: BreakStatement[651,662]
            label: Identifier[657,661] name="done"
          body[2]: IfStatement[665,699]
            test: Literal[669,670] value=0 raw="0"
            consequent: BlockStatement[672,699]
              body: FunctionDeclaration[677,695]
                id: Identifier[686,690] name="only"
                body: BlockStatement[693,695]
      body[1]: ExpressionStatement[704,722]
        expression: CallExpression[704,721]
          callee: Identifier[704,708] name="note"
          arguments: UnaryExpression[709,720] prefix operator="typeof"
            argument: Identifier[716,720] name="only"
  body[5]: ExpressionStatement[725,734]
    expression: CallExpression[725,733]
      callee: Identifier[725,731] name="before"
  body[6]: ExpressionStatement[735,744]
    expression: CallExpression[735,743]
      callee: Identifier[735,740] name="after"
      arguments: Literal[741,742] value=1 raw="1"
  body[7]: ExpressionStatement[745,754]
    expression: CallExpression[745,753]
      callee: Identifier[745,750] name="after"
      arguments: Literal[751,752] value=2 raw="2"
  body[8]: ExpressionStatement[755,763]
    expression: CallExpression[755,762]
      callee: Identifier[755,760] name="alone"
  body[9]: ExpressionStatement[764,788]
    expression: CallExpression[764,787]
      callee: MemberExpression[764,775]
        object: Identifier[764,771] name="console"
        property: Identifier[772,775] name="log"
      arguments: CallExpression[776,786]
        callee: MemberExpression[776,784]
          object: Identifier[776,779] name="log"
          property: Identifier[780,784] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => log.push(String(value));
function before() {
  done: {
    same(3);
    function same(value) {
      note(value);
    }
    break done;
    if (0) {
      function same() {}
    }
  }
  note(typeof same);
}
function after(kind) {
  switch (kind) {
    case 1:
    {
      note(typeof later);
      break;
      if (note) {
        function later() {
          return 1;
        }
      }
      function later() {
        return 2;
      }
    }
  }
  note(typeof later);
}
function alone() {
  done: {
    note("alone");
    break done;
    if (0) {
      function only() {}
    }
  }
  note(typeof only);
}
before();
after(1);
after(2);
alone();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>log.push(String(value));function before(){done:{same(3);function same(value){note(value)}break done;if(0){function same(){}}}note(typeof same)}function after(kind){switch(kind){case 1:{note(typeof later);break;if(note){function later(){return 1}}function later(){return 2}}}note(typeof later)}function alone(){done:{note("alone");break done;if(0){function only(){}}}note(typeof only)}before();after(1);after(2);alone();console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[],note=e=>log.push(String(e));function before(){{e(3);function e(e){note(e)}}note(typeof e)}function after(e){switch(e){case 1:{note(typeof n);break;function n(){return 2}}}note(typeof n)}function alone(){e:{note("alone");break e;var e}note(typeof e)}before(),after(1),after(2),alone(),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
const log=[],note=value=>log.push(String(value));function before(){{same(3);function same(value){note(value)}}note(typeof same)}function after(kind){switch(kind){case 1:{note(typeof later);break;function later(){return 2}}}note(typeof later)}function alone(){done:{note("alone");break done;var only}note(typeof only)}before(),after(1),after(2),alone(),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let e=[],n=n=>e.push(String(n));function o(e){switch(e){case 1:{n(typeof o);break;function o(){return 2}}}n(typeof o)}!function(){{e(3);function e(e){n(e)}}n(typeof e)}(),o(1),o(2),function(){e:{n("alone");break e;var e}n(typeof e)}(),console.log(e.join());
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{"ecma":2020,"passes":2},"mangle":{}}: code

```
const log=[],note=n=>log.push(String(n));function before(){{n(3);function n(n){note(n)}}note(typeof n)}function after(n){switch(n){case 1:{note(typeof o);break;function o(){return 2}}}note(typeof o)}function alone(){n:{note(`alone`);break n;var n}note(typeof n)}before(),after(1),after(2),alone(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A function never declared, past a `break`, needs no `var` beside the function
// of its name a block around it declares, where the two are an early error.
const log = [];
const note = (value) => log.push(String(value));
function before() {
	done: {
		same(3);
		function same(value) {
			note(value);
		}
		break done;
		if (0) {
			function same() {}
		}
	}
	note(typeof same);
}
function after(kind) {
	switch (kind) {
		case 1: {
			note(typeof later);
			break;
			if (note) {
				function later() {
					return 1;
				}
			}
			function later() {
				return 2;
			}
		}
	}
	note(typeof later);
}
function alone() {
	done: {
		note("alone");
		break done;
		if (0) {
			function only() {}
		}
	}
	note(typeof only);
}
before();
after(1);
after(2);
alone();
console.log(log.join());

```
