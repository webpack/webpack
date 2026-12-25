## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] name[40,43] .[43,44] name[44,48] ([48,49] name[49,54] )[54,55] ;[55,56] function[57,65] name[66,70] ([70,71] name[71,75] ,[75,76] name[77,83] )[83,84] {[85,86] for[88,91] ([92,93] const[93,98] name[99,103] name[104,106] name[107,111] )[111,112] {[113,114] if[117,119] ([120,121] name[121,125] )[125,126] {[127,128] name[132,136] ([136,137] name[137,141] )[141,142] ;[142,143] continue[147,155] ;[155,156] }[159,160] else[161,165] if[166,168] ([169,170] name[170,176] .[176,177] name[177,182] ||[183,185] num[186,187] )[187,188] name[189,193] ([193,194] string[194,200|195,199]="else" )[200,201] ;[201,202] }[204,205] }[206,207] function[208,216] name[217,221] ([221,222] name[222,226] ,[226,227] name[228,234] )[234,235] {[236,237] if[239,241] ([242,243] name[243,247] )[247,248] {[249,250] name[253,257] ([257,258] string[258,264|259,263]="skip" )[264,265] ;[265,266] return[269,275] ;[275,276] }[278,279] if[281,283] ([284,285] name[285,291] .[291,292] name[292,297] ||[298,300] num[301,302] )[302,303] {[304,305] name[308,313] ([313,314] string[314,321|315,320]="first" )[321,322] ;[322,323] name[326,330] ([330,331] string[331,339|332,338]="second" )[339,340] ;[340,341] }[343,344] function[346,354] name[355,360] ([360,361] name[361,366] )[366,367] {[368,369] name[372,376] ([376,377] name[377,382] )[382,383] ;[383,384] return[387,393] name[394,399] ;[399,400] }[402,403] }[404,405] function[406,414] name[415,422] ([422,423] name[423,427] )[427,428] {[429,430] for[432,435] ([436,437] const[437,442] name[443,447] name[448,450] name[451,455] )[455,456] {[457,458] if[461,463] ([464,465] name[465,469] ==/!=/===/!==[470,472] null[473,477] )[477,478] {[479,480] name[484,488] ([488,489] string[489,495|490,494]="null" )[495,496] ;[496,497] continue[501,509] ;[509,510] }[513,514] else[515,519] if[520,522] ([523,524] !/~[524,525] name[525,529] )[529,530] name[531,535] ([535,536] string[536,543|537,542]="falsy" )[543,544] ;[544,545] }[547,548] }[549,550] name[551,558] ([558,559] [[559,560] null[560,564] ,[564,565] num[566,567] ,[567,568] num[569,570] ][570,571] )[571,572] ;[572,573] const[574,579] name[580,586] =[587,588] {[589,590] name[592,595] name[596,601] ([601,602] )[602,603] {[604,605] name[608,612] ([612,613] string[613,619|614,618]="read" )[619,620] ;[620,621] }[623,624] }[625,626] ;[626,627] name[628,632] ([632,633] [[633,634] num[634,635] ,[635,636] num[637,638] ,[638,639] num[640,641] ][641,642] ,[642,643] name[644,650] )[650,651] ;[651,652] name[653,657] ([657,658] num[658,659] ,[659,660] name[661,667] )[667,668] ;[668,669] name[670,674] ([674,675] num[675,676] ,[676,677] name[678,684] )[684,685] ;[685,686] name[687,694] .[694,695] name[695,698] ([698,699] name[699,702] .[702,703] name[703,707] ([707,708] )[708,709] )[709,710] ;[710,711] function[712,720] name[721,728] ([728,729] name[729,733] ,[733,734] name[735,739] )[739,740] {[741,742] name[744,749] :[749,750] {[751,752] if[755,757] ([758,759] name[759,763] )[763,764] {[765,766] name[770,774] ([774,775] string[775,784|776,783]="labeled" )[784,785] ;[785,786] return[790,796] ;[796,797] }[800,801] }[803,804] for[806,809] ([810,811] const[811,816] name[817,820] in[821,823] name[824,828] )[828,829] name[830,834] ([834,835] name[835,838] )[838,839] ;[839,840] }[841,842] name[843,850] ([850,851] num[851,852] ,[852,853] {[854,855] name[856,857] :[857,858] num[859,860] }[861,862] )[862,863] ;[863,864] name[865,872] ([872,873] num[873,874] ,[874,875] {[876,877] name[878,879] :[879,880] num[881,882] }[883,884] )[884,885] ;[885,886] name[887,894] .[894,895] name[895,898] ([898,899] name[899,902] .[902,903] name[903,909] ,[909,910] name[911,914] [[914,915] name[915,918] .[918,919] name[919,925] +/-[926,927] num[928,929] ][929,930] )[930,931] ;[931,932] end=933
```

## parses: tree

```
Program[0,933] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,56] kind="const"
    declarations: VariableDeclarator[22,55]
      id: Identifier[22,26] name="call"
      init: ArrowFunctionExpression[29,55] expression
        params: Identifier[30,35] name="value"
        body: CallExpression[40,55]
          callee: MemberExpression[40,48]
            object: Identifier[40,43] name="log"
            property: Identifier[44,48] name="push"
          arguments: Identifier[49,54] name="value"
  body[2]: FunctionDeclaration[57,207]
    id: Identifier[66,70] name="each"
    params[0]: Identifier[71,75] name="list"
    params[1]: Identifier[77,83] name="holder"
    body: BlockStatement[85,207]
      body: ForOfStatement[88,205]
        left: VariableDeclaration[93,103] kind="const"
          declarations: VariableDeclarator[99,103]
            id: Identifier[99,103] name="item"
        right: Identifier[107,111] name="list"
        body: BlockStatement[113,205]
          body: IfStatement[117,202]
            test: Identifier[121,125] name="item"
            consequent: BlockStatement[127,160]
              body[0]: ExpressionStatement[132,143]
                expression: CallExpression[132,142]
                  callee: Identifier[132,136] name="call"
                  arguments: Identifier[137,141] name="item"
              body[1]: ContinueStatement[147,156]
            alternate: IfStatement[166,202]
              test: LogicalExpression[170,187] operator="||"
                left: MemberExpression[170,182]
                  object: Identifier[170,176] name="holder"
                  property: Identifier[177,182] name="value"
                right: Literal[186,187] value=1 raw="1"
              consequent: ExpressionStatement[189,202]
                expression: CallExpression[189,201]
                  callee: Identifier[189,193] name="call"
                  arguments: Literal[194,200] value="else" raw="\"else\""
  body[3]: FunctionDeclaration[208,405]
    id: Identifier[217,221] name="once"
    params[0]: Identifier[222,226] name="skip"
    params[1]: Identifier[228,234] name="holder"
    body: BlockStatement[236,405]
      body[0]: IfStatement[239,279]
        test: Identifier[243,247] name="skip"
        consequent: BlockStatement[249,279]
          body[0]: ExpressionStatement[253,266]
            expression: CallExpression[253,265]
              callee: Identifier[253,257] name="call"
              arguments: Literal[258,264] value="skip" raw="\"skip\""
          body[1]: ReturnStatement[269,276]
      body[1]: IfStatement[281,344]
        test: LogicalExpression[285,302] operator="||"
          left: MemberExpression[285,297]
            object: Identifier[285,291] name="holder"
            property: Identifier[292,297] name="value"
          right: Literal[301,302] value=1 raw="1"
        consequent: BlockStatement[304,344]
          body[0]: ExpressionStatement[308,323]
            expression: CallExpression[308,322]
              callee: Identifier[308,313] name="inner"
              arguments: Literal[314,321] value="first" raw="\"first\""
          body[1]: ExpressionStatement[326,341]
            expression: CallExpression[326,340]
              callee: Identifier[326,330] name="call"
              arguments: Literal[331,339] value="second" raw="\"second\""
      body[2]: FunctionDeclaration[346,403]
        id: Identifier[355,360] name="inner"
        params: Identifier[361,366] name="value"
        body: BlockStatement[368,403]
          body[0]: ExpressionStatement[372,384]
            expression: CallExpression[372,383]
              callee: Identifier[372,376] name="call"
              arguments: Identifier[377,382] name="value"
          body[1]: ReturnStatement[387,400]
            argument: Identifier[394,399] name="inner"
  body[4]: FunctionDeclaration[406,550]
    id: Identifier[415,422] name="nullish"
    params: Identifier[423,427] name="list"
    body: BlockStatement[429,550]
      body: ForOfStatement[432,548]
        left: VariableDeclaration[437,447] kind="const"
          declarations: VariableDeclarator[443,447]
            id: Identifier[443,447] name="item"
        right: Identifier[451,455] name="list"
        body: BlockStatement[457,548]
          body: IfStatement[461,545]
            test: BinaryExpression[465,477] operator="=="
              left: Identifier[465,469] name="item"
              right: Literal[473,477] raw="null"
            consequent: BlockStatement[479,514]
              body[0]: ExpressionStatement[484,497]
                expression: CallExpression[484,496]
                  callee: Identifier[484,488] name="call"
                  arguments: Literal[489,495] value="null" raw="\"null\""
              body[1]: ContinueStatement[501,510]
            alternate: IfStatement[520,545]
              test: UnaryExpression[524,529] prefix operator="!"
                argument: Identifier[525,529] name="item"
              consequent: ExpressionStatement[531,545]
                expression: CallExpression[531,544]
                  callee: Identifier[531,535] name="call"
                  arguments: Literal[536,543] value="falsy" raw="\"falsy\""
  body[5]: ExpressionStatement[551,573]
    expression: CallExpression[551,572]
      callee: Identifier[551,558] name="nullish"
      arguments: ArrayExpression[559,571]
        elements[0]: Literal[560,564] raw="null"
        elements[1]: Literal[566,567] value=0 raw="0"
        elements[2]: Literal[569,570] value=1 raw="1"
  body[6]: VariableDeclaration[574,627] kind="const"
    declarations: VariableDeclarator[580,626]
      id: Identifier[580,586] name="holder"
      init: ObjectExpression[589,626]
        properties: Property[592,624] kind="get"
          key: Identifier[596,601] name="value"
          value: FunctionExpression[601,624]
            body: BlockStatement[604,624]
              body: ExpressionStatement[608,621]
                expression: CallExpression[608,620]
                  callee: Identifier[608,612] name="call"
                  arguments: Literal[613,619] value="read" raw="\"read\""
  body[7]: ExpressionStatement[628,652]
    expression: CallExpression[628,651]
      callee: Identifier[628,632] name="each"
      arguments[0]: ArrayExpression[633,642]
        elements[0]: Literal[634,635] value=1 raw="1"
        elements[1]: Literal[637,638] value=0 raw="0"
        elements[2]: Literal[640,641] value=2 raw="2"
      arguments[1]: Identifier[644,650] name="holder"
  body[8]: ExpressionStatement[653,669]
    expression: CallExpression[653,668]
      callee: Identifier[653,657] name="once"
      arguments[0]: Literal[658,659] value=1 raw="1"
      arguments[1]: Identifier[661,667] name="holder"
  body[9]: ExpressionStatement[670,686]
    expression: CallExpression[670,685]
      callee: Identifier[670,674] name="once"
      arguments[0]: Literal[675,676] value=0 raw="0"
      arguments[1]: Identifier[678,684] name="holder"
  body[10]: ExpressionStatement[687,711]
    expression: CallExpression[687,710]
      callee: MemberExpression[687,698]
        object: Identifier[687,694] name="console"
        property: Identifier[695,698] name="log"
      arguments: CallExpression[699,709]
        callee: MemberExpression[699,707]
          object: Identifier[699,702] name="log"
          property: Identifier[703,707] name="join"
  body[11]: FunctionDeclaration[712,842]
    id: Identifier[721,728] name="labeled"
    params[0]: Identifier[729,733] name="skip"
    params[1]: Identifier[735,739] name="list"
    body: BlockStatement[741,842]
      body[0]: LabeledStatement[744,804]
        label: Identifier[744,749] name="label"
        body: BlockStatement[751,804]
          body: IfStatement[755,801]
            test: Identifier[759,763] name="skip"
            consequent: BlockStatement[765,801]
              body[0]: ExpressionStatement[770,786]
                expression: CallExpression[770,785]
                  callee: Identifier[770,774] name="call"
                  arguments: Literal[775,784] value="labeled" raw="\"labeled\""
              body[1]: ReturnStatement[790,797]
      body[1]: ForInStatement[806,840]
        left: VariableDeclaration[811,820] kind="const"
          declarations: VariableDeclarator[817,820]
            id: Identifier[817,820] name="key"
        right: Identifier[824,828] name="list"
        body: ExpressionStatement[830,840]
          expression: CallExpression[830,839]
            callee: Identifier[830,834] name="call"
            arguments: Identifier[835,838] name="key"
  body[12]: ExpressionStatement[843,864]
    expression: CallExpression[843,863]
      callee: Identifier[843,850] name="labeled"
      arguments[0]: Literal[851,852] value=1 raw="1"
      arguments[1]: ObjectExpression[854,862]
        properties: Property[856,860] kind="init"
          key: Identifier[856,857] name="a"
          value: Literal[859,860] value=1 raw="1"
  body[13]: ExpressionStatement[865,886]
    expression: CallExpression[865,885]
      callee: Identifier[865,872] name="labeled"
      arguments[0]: Literal[873,874] value=0 raw="0"
      arguments[1]: ObjectExpression[876,884]
        properties: Property[878,882] kind="init"
          key: Identifier[878,879] name="b"
          value: Literal[881,882] value=1 raw="1"
  body[14]: ExpressionStatement[887,932]
    expression: CallExpression[887,931]
      callee: MemberExpression[887,898]
        object: Identifier[887,894] name="console"
        property: Identifier[895,898] name="log"
      arguments[0]: MemberExpression[899,909]
        object: Identifier[899,902] name="log"
        property: Identifier[903,909] name="length"
      arguments[1]: MemberExpression[911,930] computed
        object: Identifier[911,914] name="log"
        property: BinaryExpression[915,929] operator="-"
          left: MemberExpression[915,925]
            object: Identifier[915,918] name="log"
            property: Identifier[919,925] name="length"
          right: Literal[928,929] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const call = (value) => log.push(value);
function each(list, holder) {
  for (const item of list) {
    if (item) {
      call(item);
      continue;
    } else if (holder.value || 1) call("else");
  }
}
function once(skip, holder) {
  if (skip) {
    call("skip");
    return;
  }
  if (holder.value || 1) {
    inner("first");
    call("second");
  }
  function inner(value) {
    call(value);
    return inner;
  }
}
function nullish(list) {
  for (const item of list) {
    if (item == null) {
      call("null");
      continue;
    } else if (!item) call("falsy");
  }
}
nullish([null, 0, 1]);
const holder = {
  get value() {
    call("read");
  },
};
each([1, 0, 2], holder);
once(1, holder);
once(0, holder);
console.log(log.join());
function labeled(skip, list) {
  label: {
    if (skip) {
      call("labeled");
      return;
    }
  }
  for (const key in list) call(key);
}
labeled(1, { a: 1 });
labeled(0, { b: 1 });
console.log(log.length, log[log.length - 1]);
```

## prints {"mode":"minify"}: code

```
const log=[];const call=value=>log.push(value);function each(list,holder){for(const item of list){if(item){call(item);continue}else if(holder.value||1)call("else")}}function once(skip,holder){if(skip){call("skip");return}if(holder.value||1){inner("first");call("second")}function inner(value){call(value);return inner}}function nullish(list){for(const item of list){if(item==null){call("null");continue}else if(!item)call("falsy")}}nullish([null,0,1]);const holder={get value(){call("read")}};each([1,0,2],holder);once(1,holder);once(0,holder);console.log(log.join());function labeled(skip,list){label:{if(skip){call("labeled");return}}for(const key in list)call(key)}labeled(1,{a:1});labeled(0,{b:1});console.log(log.length,log[log.length-1]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],call=value=>log.push(value);function each(list,holder){for(let item of list)if(item)call(item);else holder.value,call("else")}function once(skip,holder){if(skip){call("skip");return}holder.value,inner("first"),call("second");function inner(value){return call(value),inner}}function nullish(list){for(let item of list)if(item==null)call("null");else item||call("falsy")}nullish([null,0,1]);const holder={get value(){call("read")}};each([1,0,2],holder),once(1,holder),once(0,holder),console.log(log.join());function labeled(skip,list){if(skip)call("labeled");else for(let key in list)call(key)}labeled(1,{a:1}),labeled(0,{b:1}),console.log(log.length,log[log.length-1]);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
const log=[],call=value=>log.push(value);function each(list,holder){for(let item of list)if(item)call(item);else holder.value,call(`else`)}function once(skip,holder){if(skip){call(`skip`);return}holder.value,inner(`first`),call(`second`);function inner(value){return call(value),inner}}function nullish(list){for(let item of list)if(item==null)call(`null`);else item||call(`falsy`)}nullish([null,0,1]);const holder={get value(){call(`read`)}};each([1,0,2],holder),once(1,holder),once(0,holder),console.log(log.join());function labeled(skip,list){if(skip)call(`labeled`);else for(let key in list)call(key)}labeled(1,{a:1}),labeled(0,{b:1}),console.log(log.length,log[log.length-1]);
```

## prints {"mode":"copy"}: code

```
const log = [];
const call = (value) => log.push(value);
function each(list, holder) {
	for (const item of list) {
		if (item) {
			call(item);
			continue;
		} else if (holder.value || 1) call("else");
	}
}
function once(skip, holder) {
	if (skip) {
		call("skip");
		return;
	}
	if (holder.value || 1) {
		inner("first");
		call("second");
	}
	function inner(value) {
		call(value);
		return inner;
	}
}
function nullish(list) {
	for (const item of list) {
		if (item == null) {
			call("null");
			continue;
		} else if (!item) call("falsy");
	}
}
nullish([null, 0, 1]);
const holder = {
	get value() {
		call("read");
	}
};
each([1, 0, 2], holder);
once(1, holder);
once(0, holder);
console.log(log.join());
function labeled(skip, list) {
	label: {
		if (skip) {
			call("labeled");
			return;
		}
	}
	for (const key in list) call(key);
}
labeled(1, { a: 1 });
labeled(0, { b: 1 });
console.log(log.length, log[log.length - 1]);

```
