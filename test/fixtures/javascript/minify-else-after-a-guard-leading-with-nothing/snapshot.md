## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] name[40,43] .[43,44] name[44,48] ([48,49] name[49,54] )[54,55] ;[55,56] function[57,65] name[66,72] ([72,73] name[73,77] ,[77,78] name[79,83] )[83,84] {[85,86] if[88,90] ([91,92] name[92,96] )[96,97] return[98,104] ;[104,105] if[107,109] ([110,111] name[111,115] )[115,116] {[117,118] return[121,127] num[128,129] ;[129,130] }[132,133] else[134,138] {[139,140] num[143,144] ;[144,145] name[148,152] ([152,153] string[153,164|154,163]="alternate" )[164,165] ;[165,166] }[168,169] }[170,171] function[172,180] name[181,185] ([185,186] name[186,190] ,[190,191] name[192,196] ,[196,197] name[198,204] )[204,205] {[206,207] if[209,211] ([212,213] name[213,217] )[217,218] return[219,225] ;[225,226] if[228,230] ([231,232] name[232,236] )[236,237] {[238,239] return[242,248] num[249,250] ;[250,251] }[253,254] else[255,259] {[260,261] num[264,265] ;[265,266] name[269,275] .[275,276] name[276,281] ;[281,282] }[284,285] }[286,287] function[288,296] name[297,303] ([303,304] name[304,308] ,[308,309] name[310,314] )[314,315] {[316,317] for[319,322] ([323,324] const[324,329] name[330,334] name[335,337] name[338,342] )[342,343] {[344,345] if[348,350] ([351,352] name[352,356] )[356,357] continue[358,366] ;[366,367] switch[370,376] ([377,378] name[378,382] )[382,383] {[384,385] case[389,393] num[394,395] :[395,396] return[401,407] num[408,409] ;[409,410] break[415,420] ;[420,421] default[425,432] :[432,433] if[438,440] ([441,442] num[442,443] )[443,444] {[445,446] num[452,453] ;[453,454] name[460,466] .[466,467] name[467,472] ;[472,473] }[478,479] return[484,490] num[491,492] ;[492,493] }[496,497] }[499,500] }[501,502] const[503,508] name[509,515] =[516,517] {[518,519] name[520,523] name[524,529] ([529,530] )[530,531] {[532,533] return[534,540] name[541,545] ([545,546] string[546,552|547,551]="read" )[552,553] ;[553,554] }[555,556] }[557,558] ;[558,559] name[560,567] .[567,568] name[568,571] ([571,572] name[572,578] ([578,579] num[579,580] ,[580,581] num[582,583] )[583,584] ,[584,585] name[586,592] ([592,593] num[593,594] ,[594,595] num[596,597] )[597,598] ,[598,599] name[600,606] ([606,607] num[607,608] ,[608,609] num[610,611] )[611,612] )[612,613] ;[613,614] name[615,622] .[622,623] name[623,626] ([626,627] name[627,631] ([631,632] num[632,633] ,[633,634] num[635,636] ,[636,637] name[638,644] )[644,645] ,[645,646] name[647,651] ([651,652] num[652,653] ,[653,654] num[655,656] ,[656,657] name[658,664] )[664,665] ,[665,666] name[667,671] ([671,672] num[672,673] ,[673,674] num[675,676] ,[676,677] name[678,684] )[684,685] )[685,686] ;[686,687] name[688,695] .[695,696] name[696,699] ([699,700] name[700,706] ([706,707] [[707,708] num[708,709] ,[709,710] num[711,712] ][712,713] ,[713,714] num[715,716] )[716,717] ,[717,718] name[719,725] ([725,726] [[726,727] num[727,728] ,[728,729] num[730,731] ][731,732] ,[732,733] num[734,735] )[735,736] ,[736,737] name[738,744] ([744,745] [[745,746] num[746,747] ][747,748] ,[748,749] num[750,751] )[751,752] )[752,753] ;[753,754] name[755,762] .[762,763] name[763,766] ([766,767] name[767,770] .[770,771] name[771,775] ([775,776] )[776,777] )[777,778] ;[778,779] end=780
```

## parses: tree

```
Program[0,780] sourceType="module"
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
  body[2]: FunctionDeclaration[57,171]
    id: Identifier[66,72] name="chosen"
    params[0]: Identifier[73,77] name="skip"
    params[1]: Identifier[79,83] name="ends"
    body: BlockStatement[85,171]
      body[0]: IfStatement[88,105]
        test: Identifier[92,96] name="skip"
        consequent: ReturnStatement[98,105]
      body[1]: IfStatement[107,169]
        test: Identifier[111,115] name="ends"
        consequent: BlockStatement[117,133]
          body: ReturnStatement[121,130]
            argument: Literal[128,129] value=1 raw="1"
        alternate: BlockStatement[139,169]
          body[0]: ExpressionStatement[143,145]
            expression: Literal[143,144] value=1 raw="1"
          body[1]: ExpressionStatement[148,166]
            expression: CallExpression[148,165]
              callee: Identifier[148,152] name="call"
              arguments: Literal[153,164] value="alternate" raw="\"alternate\""
  body[3]: FunctionDeclaration[172,287]
    id: Identifier[181,185] name="read"
    params[0]: Identifier[186,190] name="skip"
    params[1]: Identifier[192,196] name="ends"
    params[2]: Identifier[198,204] name="holder"
    body: BlockStatement[206,287]
      body[0]: IfStatement[209,226]
        test: Identifier[213,217] name="skip"
        consequent: ReturnStatement[219,226]
      body[1]: IfStatement[228,285]
        test: Identifier[232,236] name="ends"
        consequent: BlockStatement[238,254]
          body: ReturnStatement[242,251]
            argument: Literal[249,250] value=1 raw="1"
        alternate: BlockStatement[260,285]
          body[0]: ExpressionStatement[264,266]
            expression: Literal[264,265] value=1 raw="1"
          body[1]: ExpressionStatement[269,282]
            expression: MemberExpression[269,281]
              object: Identifier[269,275] name="holder"
              property: Identifier[276,281] name="value"
  body[4]: FunctionDeclaration[288,502]
    id: Identifier[297,303] name="listed"
    params[0]: Identifier[304,308] name="list"
    params[1]: Identifier[310,314] name="kind"
    body: BlockStatement[316,502]
      body: ForOfStatement[319,500]
        left: VariableDeclaration[324,334] kind="const"
          declarations: VariableDeclarator[330,334]
            id: Identifier[330,334] name="item"
        right: Identifier[338,342] name="list"
        body: BlockStatement[344,500]
          body[0]: IfStatement[348,367]
            test: Identifier[352,356] name="item"
            consequent: ContinueStatement[358,367]
          body[1]: SwitchStatement[370,497]
            discriminant: Identifier[378,382] name="kind"
            cases[0]: SwitchCase[389,421]
              test: Literal[394,395] value=1 raw="1"
              consequent[0]: ReturnStatement[401,410]
                argument: Literal[408,409] value=1 raw="1"
              consequent[1]: BreakStatement[415,421]
            cases[1]: SwitchCase[425,493]
              consequent[0]: IfStatement[438,479]
                test: Literal[442,443] value=1 raw="1"
                consequent: BlockStatement[445,479]
                  body[0]: ExpressionStatement[452,454]
                    expression: Literal[452,453] value=1 raw="1"
                  body[1]: ExpressionStatement[460,473]
                    expression: MemberExpression[460,472]
                      object: Identifier[460,466] name="holder"
                      property: Identifier[467,472] name="value"
              consequent[1]: ReturnStatement[484,493]
                argument: Literal[491,492] value=2 raw="2"
  body[5]: VariableDeclaration[503,559] kind="const"
    declarations: VariableDeclarator[509,558]
      id: Identifier[509,515] name="holder"
      init: ObjectExpression[518,558]
        properties: Property[520,556] kind="get"
          key: Identifier[524,529] name="value"
          value: FunctionExpression[529,556]
            body: BlockStatement[532,556]
              body: ReturnStatement[534,554]
                argument: CallExpression[541,553]
                  callee: Identifier[541,545] name="call"
                  arguments: Literal[546,552] value="read" raw="\"read\""
  body[6]: ExpressionStatement[560,614]
    expression: CallExpression[560,613]
      callee: MemberExpression[560,571]
        object: Identifier[560,567] name="console"
        property: Identifier[568,571] name="log"
      arguments[0]: CallExpression[572,584]
        callee: Identifier[572,578] name="chosen"
        arguments[0]: Literal[579,580] value=1 raw="1"
        arguments[1]: Literal[582,583] value=0 raw="0"
      arguments[1]: CallExpression[586,598]
        callee: Identifier[586,592] name="chosen"
        arguments[0]: Literal[593,594] value=0 raw="0"
        arguments[1]: Literal[596,597] value=1 raw="1"
      arguments[2]: CallExpression[600,612]
        callee: Identifier[600,606] name="chosen"
        arguments[0]: Literal[607,608] value=0 raw="0"
        arguments[1]: Literal[610,611] value=0 raw="0"
  body[7]: ExpressionStatement[615,687]
    expression: CallExpression[615,686]
      callee: MemberExpression[615,626]
        object: Identifier[615,622] name="console"
        property: Identifier[623,626] name="log"
      arguments[0]: CallExpression[627,645]
        callee: Identifier[627,631] name="read"
        arguments[0]: Literal[632,633] value=1 raw="1"
        arguments[1]: Literal[635,636] value=0 raw="0"
        arguments[2]: Identifier[638,644] name="holder"
      arguments[1]: CallExpression[647,665]
        callee: Identifier[647,651] name="read"
        arguments[0]: Literal[652,653] value=0 raw="0"
        arguments[1]: Literal[655,656] value=1 raw="1"
        arguments[2]: Identifier[658,664] name="holder"
      arguments[2]: CallExpression[667,685]
        callee: Identifier[667,671] name="read"
        arguments[0]: Literal[672,673] value=0 raw="0"
        arguments[1]: Literal[675,676] value=0 raw="0"
        arguments[2]: Identifier[678,684] name="holder"
  body[8]: ExpressionStatement[688,754]
    expression: CallExpression[688,753]
      callee: MemberExpression[688,699]
        object: Identifier[688,695] name="console"
        property: Identifier[696,699] name="log"
      arguments[0]: CallExpression[700,717]
        callee: Identifier[700,706] name="listed"
        arguments[0]: ArrayExpression[707,713]
          elements[0]: Literal[708,709] value=1 raw="1"
          elements[1]: Literal[711,712] value=0 raw="0"
        arguments[1]: Literal[715,716] value=1 raw="1"
      arguments[1]: CallExpression[719,736]
        callee: Identifier[719,725] name="listed"
        arguments[0]: ArrayExpression[726,732]
          elements[0]: Literal[727,728] value=1 raw="1"
          elements[1]: Literal[730,731] value=0 raw="0"
        arguments[1]: Literal[734,735] value=2 raw="2"
      arguments[2]: CallExpression[738,752]
        callee: Identifier[738,744] name="listed"
        arguments[0]: ArrayExpression[745,748]
          elements: Literal[746,747] value=1 raw="1"
        arguments[1]: Literal[750,751] value=2 raw="2"
  body[9]: ExpressionStatement[755,779]
    expression: CallExpression[755,778]
      callee: MemberExpression[755,766]
        object: Identifier[755,762] name="console"
        property: Identifier[763,766] name="log"
      arguments: CallExpression[767,777]
        callee: MemberExpression[767,775]
          object: Identifier[767,770] name="log"
          property: Identifier[771,775] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const call = (value) => log.push(value);
function chosen(skip, ends) {
  if (skip) return;
  if (ends) {
    return 1;
  } else {
    1;
    call("alternate");
  }
}
function read(skip, ends, holder) {
  if (skip) return;
  if (ends) {
    return 1;
  } else {
    1;
    holder.value;
  }
}
function listed(list, kind) {
  for (const item of list) {
    if (item) continue;
    switch (kind) {
      case 1:
        return 1;
        break;
      default:
        if (1) {
          1;
          holder.value;
        }
        return 2;
    }
  }
}
const holder = {
  get value() {
    return call("read");
  },
};
console.log(chosen(1, 0), chosen(0, 1), chosen(0, 0));
console.log(read(1, 0, holder), read(0, 1, holder), read(0, 0, holder));
console.log(listed([1, 0], 1), listed([1, 0], 2), listed([1], 2));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const call=value=>log.push(value);function chosen(skip,ends){if(skip)return;if(ends){return 1}else{1;call("alternate")}}function read(skip,ends,holder){if(skip)return;if(ends){return 1}else{1;holder.value}}function listed(list,kind){for(const item of list){if(item)continue;switch(kind){case 1:return 1;break;default:if(1){1;holder.value}return 2}}}const holder={get value(){return call("read")}};console.log(chosen(1,0),chosen(0,1),chosen(0,0));console.log(read(1,0,holder),read(0,1,holder),read(0,0,holder));console.log(listed([1,0],1),listed([1,0],2),listed([1],2));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],call=value=>log.push(value);function chosen(skip,ends){if(!skip){if(ends)return 1;call("alternate")}}function read(skip,ends,holder){if(!skip){if(ends)return 1;holder.value}}function listed(list,kind){for(let item of list)if(!item){if(kind===1)return 1;return holder.value,2}}const holder={get value(){return call("read")}};console.log(chosen(1,0),chosen(0,1),chosen(0,0)),console.log(read(1,0,holder),read(0,1,holder),read(0,0,holder)),console.log(listed([1,0],1),listed([1,0],2),listed([1],2)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const call = (value) => log.push(value);
function chosen(skip, ends) {
	if (skip) return;
	if (ends) {
		return 1;
	} else {
		1;
		call("alternate");
	}
}
function read(skip, ends, holder) {
	if (skip) return;
	if (ends) {
		return 1;
	} else {
		1;
		holder.value;
	}
}
function listed(list, kind) {
	for (const item of list) {
		if (item) continue;
		switch (kind) {
			case 1:
				return 1;
				break;
			default:
				if (1) {
					1;
					holder.value;
				}
				return 2;
		}
	}
}
const holder = { get value() { return call("read"); } };
console.log(chosen(1, 0), chosen(0, 1), chosen(0, 0));
console.log(read(1, 0, holder), read(0, 1, holder), read(0, 0, holder));
console.log(listed([1, 0], 1), listed([1, 0], 2), listed([1], 2));
console.log(log.join());

```
