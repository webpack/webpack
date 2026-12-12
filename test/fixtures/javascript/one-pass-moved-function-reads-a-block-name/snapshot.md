## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] ([18,19] name[19,22] )[22,23] {[24,25] return[27,33] function[34,42] ([43,44] name[44,45] )[45,46] {[47,48] return[51,57] name[58,61] +/-[62,63] string[64,67|65,66]=":" +/-[68,69] name[70,71] ;[71,72] }[74,75] ;[75,76] }[77,78] ;[78,79] function[80,88] name[89,99] ([99,100] name[100,105] )[105,106] {[107,108] if[110,112] ([113,114] name[114,119] .[119,120] name[120,126] )[126,127] {[128,129] const[132,137] name[138,141] =[142,143] name[144,146] ([146,147] string[147,156|148,155]="escaped" )[156,157] ;[157,158] name[161,164] ([164,165] string[165,171|166,170]="warm" )[171,172] ;[172,173] var[176,179] name[180,183] =[184,185] function[186,194] ([195,196] name[196,197] )[197,198] {[199,200] return[204,210] name[211,214] ([214,215] name[215,216] )[216,217] +/-[218,219] name[220,223] ([223,224] string[224,226|225,225]="" )[226,227] ;[227,228] }[231,232] ;[232,233] name[236,241] .[241,242] name[242,249] ([249,250] function[250,258] ([259,260] name[260,264] )[264,265] {[266,267] const[271,276] name[277,280] =[281,282] name[283,285] ([285,286] string[286,291|287,290]="raw" )[291,292] ;[292,293] name[297,300] ([300,301] string[301,304|302,303]="x" )[304,305] ;[305,306] name[310,317] .[317,318] name[318,321] ([321,322] name[322,325] ([325,326] name[326,330] )[330,331] ,[331,332] name[333,336] ([336,337] name[337,341] )[341,342] )[342,343] ;[343,344] }[347,348] )[348,349] ;[349,350] }[352,353] }[354,355] function[356,364] name[365,372] ([372,373] name[373,378] )[378,379] {[380,381] if[383,385] ([386,387] name[387,392] .[392,393] name[393,399] )[399,400] {[401,402] const[405,410] name[411,414] =[415,416] name[417,419] ([419,420] string[420,429|421,428]="escaped" )[429,430] ;[430,431] name[434,437] ([437,438] string[438,444|439,443]="warm" )[444,445] ;[445,446] var[449,452] name[453,456] =[457,458] function[459,467] ([468,469] name[469,470] )[470,471] {[472,473] return[477,483] name[484,487] ([487,488] name[488,489] )[489,490] +/-[491,492] name[493,496] ([496,497] string[497,499|498,498]="" )[499,500] ;[500,501] }[504,505] ;[505,506] try[509,512] {[513,514] throw[518,523] name[524,526] ([526,527] string[527,532|528,531]="raw" )[532,533] ;[533,534] }[537,538] catch[539,544] ([545,546] name[546,549] )[549,550] {[551,552] name[556,563] .[563,564] name[564,567] ([567,568] name[568,571] ([571,572] name[572,577] [[577,578] num[578,579] ][579,580] )[580,581] ,[581,582] name[583,586] ([586,587] name[587,592] [[592,593] num[593,594] ][594,595] )[595,596] )[596,597] ;[597,598] }[601,602] }[604,605] }[606,607] function[608,616] name[617,624] ([624,625] name[625,630] )[630,631] {[632,633] if[635,637] ([638,639] name[639,644] .[644,645] name[645,651] )[651,652] {[653,654] const[657,662] name[663,666] =[667,668] name[669,671] ([671,672] string[672,681|673,680]="escaped" )[681,682] ;[682,683] name[686,689] ([689,690] string[690,696|691,695]="warm" )[696,697] ;[697,698] var[701,704] name[705,708] =[709,710] function[711,719] ([720,721] name[721,722] )[722,723] {[724,725] return[729,735] name[736,739] ([739,740] name[740,741] )[741,742] +/-[743,744] name[745,748] ([748,749] string[749,751|750,750]="" )[751,752] ;[752,753] }[756,757] ;[757,758] {[761,762] const[766,771] name[772,775] =[776,777] name[778,780] ([780,781] string[781,786|782,785]="raw" )[786,787] ;[787,788] name[792,795] ([795,796] string[796,799|797,798]="x" )[799,800] ;[800,801] name[805,812] .[812,813] name[813,816] ([816,817] name[817,820] ([820,821] name[821,826] [[826,827] num[827,828] ][828,829] )[829,830] ,[830,831] name[832,835] ([835,836] name[836,841] [[841,842] num[842,843] ][843,844] )[844,845] )[845,846] ;[846,847] }[850,851] }[853,854] }[855,856] name[857,867] ([867,868] [[868,869] string[869,874|870,873]="<b>" ][874,875] )[875,876] ;[876,877] name[878,885] ([885,886] [[886,887] string[887,892|888,891]="<b>" ][892,893] )[893,894] ;[894,895] name[896,903] ([903,904] [[904,905] string[905,910|906,909]="<b>" ][910,911] )[911,912] ;[912,913] end=914
```

## parses: tree

```
Program[0,914] sourceType="module"
  body[0]: VariableDeclaration[0,79] kind="var"
    declarations: VariableDeclarator[4,78]
      id: Identifier[4,6] name="mk"
      init: FunctionExpression[9,78]
        params: Identifier[19,22] name="tag"
        body: BlockStatement[24,78]
          body: ReturnStatement[27,76]
            argument: FunctionExpression[34,75]
              params: Identifier[44,45] name="s"
              body: BlockStatement[47,75]
                body: ReturnStatement[51,72]
                  argument: BinaryExpression[58,71] operator="+"
                    left: BinaryExpression[58,67] operator="+"
                      left: Identifier[58,61] name="tag"
                      right: Literal[64,67] value=":" raw="\":\""
                    right: Identifier[70,71] name="s"
  body[1]: FunctionDeclaration[80,355]
    id: Identifier[89,99] name="inCallback"
    params: Identifier[100,105] name="items"
    body: BlockStatement[107,355]
      body: IfStatement[110,353]
        test: MemberExpression[114,126]
          object: Identifier[114,119] name="items"
          property: Identifier[120,126] name="length"
        consequent: BlockStatement[128,353]
          body[0]: VariableDeclaration[132,158] kind="const"
            declarations: VariableDeclarator[138,157]
              id: Identifier[138,141] name="esc"
              init: CallExpression[144,157]
                callee: Identifier[144,146] name="mk"
                arguments: Literal[147,156] value="escaped" raw="\"escaped\""
          body[1]: ExpressionStatement[161,173]
            expression: CallExpression[161,172]
              callee: Identifier[161,164] name="esc"
              arguments: Literal[165,171] value="warm" raw="\"warm\""
          body[2]: VariableDeclaration[176,233] kind="var"
            declarations: VariableDeclarator[180,232]
              id: Identifier[180,183] name="fmt"
              init: FunctionExpression[186,232]
                params: Identifier[196,197] name="s"
                body: BlockStatement[199,232]
                  body: ReturnStatement[204,228]
                    argument: BinaryExpression[211,227] operator="+"
                      left: CallExpression[211,217]
                        callee: Identifier[211,214] name="esc"
                        arguments: Identifier[215,216] name="s"
                      right: CallExpression[220,227]
                        callee: Identifier[220,223] name="esc"
                        arguments: Literal[224,226] raw="\"\""
          body[3]: ExpressionStatement[236,350]
            expression: CallExpression[236,349]
              callee: MemberExpression[236,249]
                object: Identifier[236,241] name="items"
                property: Identifier[242,249] name="forEach"
              arguments: FunctionExpression[250,348]
                params: Identifier[260,264] name="item"
                body: BlockStatement[266,348]
                  body[0]: VariableDeclaration[271,293] kind="const"
                    declarations: VariableDeclarator[277,292]
                      id: Identifier[277,280] name="raw"
                      init: CallExpression[283,292]
                        callee: Identifier[283,285] name="mk"
                        arguments: Literal[286,291] value="raw" raw="\"raw\""
                  body[1]: ExpressionStatement[297,306]
                    expression: CallExpression[297,305]
                      callee: Identifier[297,300] name="raw"
                      arguments: Literal[301,304] value="x" raw="\"x\""
                  body[2]: ExpressionStatement[310,344]
                    expression: CallExpression[310,343]
                      callee: MemberExpression[310,321]
                        object: Identifier[310,317] name="console"
                        property: Identifier[318,321] name="log"
                      arguments[0]: CallExpression[322,331]
                        callee: Identifier[322,325] name="fmt"
                        arguments: Identifier[326,330] name="item"
                      arguments[1]: CallExpression[333,342]
                        callee: Identifier[333,336] name="raw"
                        arguments: Identifier[337,341] name="item"
  body[2]: FunctionDeclaration[356,607]
    id: Identifier[365,372] name="inCatch"
    params: Identifier[373,378] name="items"
    body: BlockStatement[380,607]
      body: IfStatement[383,605]
        test: MemberExpression[387,399]
          object: Identifier[387,392] name="items"
          property: Identifier[393,399] name="length"
        consequent: BlockStatement[401,605]
          body[0]: VariableDeclaration[405,431] kind="const"
            declarations: VariableDeclarator[411,430]
              id: Identifier[411,414] name="esc"
              init: CallExpression[417,430]
                callee: Identifier[417,419] name="mk"
                arguments: Literal[420,429] value="escaped" raw="\"escaped\""
          body[1]: ExpressionStatement[434,446]
            expression: CallExpression[434,445]
              callee: Identifier[434,437] name="esc"
              arguments: Literal[438,444] value="warm" raw="\"warm\""
          body[2]: VariableDeclaration[449,506] kind="var"
            declarations: VariableDeclarator[453,505]
              id: Identifier[453,456] name="fmt"
              init: FunctionExpression[459,505]
                params: Identifier[469,470] name="s"
                body: BlockStatement[472,505]
                  body: ReturnStatement[477,501]
                    argument: BinaryExpression[484,500] operator="+"
                      left: CallExpression[484,490]
                        callee: Identifier[484,487] name="esc"
                        arguments: Identifier[488,489] name="s"
                      right: CallExpression[493,500]
                        callee: Identifier[493,496] name="esc"
                        arguments: Literal[497,499] raw="\"\""
          body[3]: TryStatement[509,602]
            block: BlockStatement[513,538]
              body: ThrowStatement[518,534]
                argument: CallExpression[524,533]
                  callee: Identifier[524,526] name="mk"
                  arguments: Literal[527,532] value="raw" raw="\"raw\""
            handler: CatchClause[539,602]
              param: Identifier[546,549] name="raw"
              body: BlockStatement[551,602]
                body: ExpressionStatement[556,598]
                  expression: CallExpression[556,597]
                    callee: MemberExpression[556,567]
                      object: Identifier[556,563] name="console"
                      property: Identifier[564,567] name="log"
                    arguments[0]: CallExpression[568,581]
                      callee: Identifier[568,571] name="fmt"
                      arguments: MemberExpression[572,580] computed
                        object: Identifier[572,577] name="items"
                        property: Literal[578,579] value=0 raw="0"
                    arguments[1]: CallExpression[583,596]
                      callee: Identifier[583,586] name="raw"
                      arguments: MemberExpression[587,595] computed
                        object: Identifier[587,592] name="items"
                        property: Literal[593,594] value=0 raw="0"
  body[3]: FunctionDeclaration[608,856]
    id: Identifier[617,624] name="inBlock"
    params: Identifier[625,630] name="items"
    body: BlockStatement[632,856]
      body: IfStatement[635,854]
        test: MemberExpression[639,651]
          object: Identifier[639,644] name="items"
          property: Identifier[645,651] name="length"
        consequent: BlockStatement[653,854]
          body[0]: VariableDeclaration[657,683] kind="const"
            declarations: VariableDeclarator[663,682]
              id: Identifier[663,666] name="esc"
              init: CallExpression[669,682]
                callee: Identifier[669,671] name="mk"
                arguments: Literal[672,681] value="escaped" raw="\"escaped\""
          body[1]: ExpressionStatement[686,698]
            expression: CallExpression[686,697]
              callee: Identifier[686,689] name="esc"
              arguments: Literal[690,696] value="warm" raw="\"warm\""
          body[2]: VariableDeclaration[701,758] kind="var"
            declarations: VariableDeclarator[705,757]
              id: Identifier[705,708] name="fmt"
              init: FunctionExpression[711,757]
                params: Identifier[721,722] name="s"
                body: BlockStatement[724,757]
                  body: ReturnStatement[729,753]
                    argument: BinaryExpression[736,752] operator="+"
                      left: CallExpression[736,742]
                        callee: Identifier[736,739] name="esc"
                        arguments: Identifier[740,741] name="s"
                      right: CallExpression[745,752]
                        callee: Identifier[745,748] name="esc"
                        arguments: Literal[749,751] raw="\"\""
          body[3]: BlockStatement[761,851]
            body[0]: VariableDeclaration[766,788] kind="const"
              declarations: VariableDeclarator[772,787]
                id: Identifier[772,775] name="raw"
                init: CallExpression[778,787]
                  callee: Identifier[778,780] name="mk"
                  arguments: Literal[781,786] value="raw" raw="\"raw\""
            body[1]: ExpressionStatement[792,801]
              expression: CallExpression[792,800]
                callee: Identifier[792,795] name="raw"
                arguments: Literal[796,799] value="x" raw="\"x\""
            body[2]: ExpressionStatement[805,847]
              expression: CallExpression[805,846]
                callee: MemberExpression[805,816]
                  object: Identifier[805,812] name="console"
                  property: Identifier[813,816] name="log"
                arguments[0]: CallExpression[817,830]
                  callee: Identifier[817,820] name="fmt"
                  arguments: MemberExpression[821,829] computed
                    object: Identifier[821,826] name="items"
                    property: Literal[827,828] value=0 raw="0"
                arguments[1]: CallExpression[832,845]
                  callee: Identifier[832,835] name="raw"
                  arguments: MemberExpression[836,844] computed
                    object: Identifier[836,841] name="items"
                    property: Literal[842,843] value=0 raw="0"
  body[4]: ExpressionStatement[857,877]
    expression: CallExpression[857,876]
      callee: Identifier[857,867] name="inCallback"
      arguments: ArrayExpression[868,875]
        elements: Literal[869,874] value="<b>" raw="\"<b>\""
  body[5]: ExpressionStatement[878,895]
    expression: CallExpression[878,894]
      callee: Identifier[878,885] name="inCatch"
      arguments: ArrayExpression[886,893]
        elements: Literal[887,892] value="<b>" raw="\"<b>\""
  body[6]: ExpressionStatement[896,913]
    expression: CallExpression[896,912]
      callee: Identifier[896,903] name="inBlock"
      arguments: ArrayExpression[904,911]
        elements: Literal[905,910] value="<b>" raw="\"<b>\""
```

## prints {"mode":"beautify"}: code

```
var mk =
  function(tag) {
    return function(s) {
      return tag + ":" + s;
    };
  };
function inCallback(items) {
  if (items.length) {
    const esc = mk("escaped");
    esc("warm");
    var fmt =
      function(s) {
        return esc(s) + esc("");
      };
    items.forEach(
      function(item) {
        const raw = mk("raw");
        raw("x");
        console.log(fmt(item), raw(item));
      }
    );
  }
}
function inCatch(items) {
  if (items.length) {
    const esc = mk("escaped");
    esc("warm");
    var fmt =
      function(s) {
        return esc(s) + esc("");
      };
    try {
      throw mk("raw");
    } catch (raw) {
      console.log(fmt(items[0]), raw(items[0]));
    }
  }
}
function inBlock(items) {
  if (items.length) {
    const esc = mk("escaped");
    esc("warm");
    var fmt =
      function(s) {
        return esc(s) + esc("");
      };
    {
      const raw = mk("raw");
      raw("x");
      console.log(fmt(items[0]), raw(items[0]));
    }
  }
}
inCallback(["<b>"]);
inCatch(["<b>"]);
inBlock(["<b>"]);
```

## prints {"mode":"minify"}: code

```
var mk=function(tag){return function(s){return tag+":"+s}};function inCallback(items){if(items.length){const esc=mk("escaped");esc("warm");var fmt=function(s){return esc(s)+esc("")};items.forEach(function(item){const raw=mk("raw");raw("x");console.log(fmt(item),raw(item))})}}function inCatch(items){if(items.length){const esc=mk("escaped");esc("warm");var fmt=function(s){return esc(s)+esc("")};try{throw mk("raw")}catch(raw){console.log(fmt(items[0]),raw(items[0]))}}}function inBlock(items){if(items.length){const esc=mk("escaped");esc("warm");var fmt=function(s){return esc(s)+esc("")};{const raw=mk("raw");raw("x");console.log(fmt(items[0]),raw(items[0]))}}}inCallback(["<b>"]);inCatch(["<b>"]);inBlock(["<b>"]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var mk=function(tag){return function(s){return tag+":"+s}};function inCallback(items){if(items.length){let esc=mk("escaped");esc("warm"),items.forEach(function(item){let raw=mk("raw");raw("x"),console.log(esc(item)+esc(""),raw(item))})}}function inCatch(items){if(items.length){let esc=mk("escaped");esc("warm");try{throw mk("raw")}catch(raw){console.log(esc(items[0])+esc(""),raw(items[0]))}}}function inBlock(items){if(items.length){let esc=mk("escaped");esc("warm");{let raw=mk("raw");raw("x"),console.log(esc(items[0])+esc(""),raw(items[0]))}}}inCallback(["<b>"]),inCatch(["<b>"]),inBlock(["<b>"]);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var mk=function(t){return function(e){return t+":"+e}};function inCallback(t){if(t.length){let e=mk("escaped");e("warm"),t.forEach(function(t){let s=mk("raw");s("x"),console.log(e(t)+e(""),s(t))})}}function inCatch(t){if(t.length){let e=mk("escaped");e("warm");try{throw mk("raw")}catch(s){console.log(e(t[0])+e(""),s(t[0]))}}}function inBlock(t){if(t.length){let e=mk("escaped");e("warm");{let s=mk("raw");s("x"),console.log(e(t[0])+e(""),s(t[0]))}}}inCallback(["<b>"]),inCatch(["<b>"]),inBlock(["<b>"]);
```

## prints {"mode":"copy"}: code

```
var mk = function (tag) {
	return function (s) {
		return tag + ":" + s;
	};
};
function inCallback(items) {
	if (items.length) {
		const esc = mk("escaped");
		esc("warm");
		var fmt = function (s) {
			return esc(s) + esc("");
		};
		items.forEach(function (item) {
			const raw = mk("raw");
			raw("x");
			console.log(fmt(item), raw(item));
		});
	}
}
function inCatch(items) {
	if (items.length) {
		const esc = mk("escaped");
		esc("warm");
		var fmt = function (s) {
			return esc(s) + esc("");
		};
		try {
			throw mk("raw");
		} catch (raw) {
			console.log(fmt(items[0]), raw(items[0]));
		}
	}
}
function inBlock(items) {
	if (items.length) {
		const esc = mk("escaped");
		esc("warm");
		var fmt = function (s) {
			return esc(s) + esc("");
		};
		{
			const raw = mk("raw");
			raw("x");
			console.log(fmt(items[0]), raw(items[0]));
		}
	}
}
inCallback(["<b>"]);
inCatch(["<b>"]);
inBlock(["<b>"]);

```
