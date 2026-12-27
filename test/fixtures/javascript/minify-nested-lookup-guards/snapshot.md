## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] ,[19,20] name[21,24] )[24,25] {[26,27] var[29,32] name[33,38] ;[38,39] if[41,43] ([44,45] !/~[45,46] name[46,51] ||[52,54] name[55,60] .[60,61] name[61,68] )[68,69] return[70,76] ;[76,77] if[79,81] ([82,83] !/~[83,84] name[84,89] .[89,90] name[90,95] )[95,96] {[97,98] name[101,106] .[106,107] name[107,112] =[113,114] {[115,116] }[116,117] ;[117,118] if[121,123] ([124,125] name[125,130] .[130,131] name[131,137] )[137,138] name[139,144] .[144,145] name[145,151] ([151,152] name[152,157] .[157,158] name[158,163] )[163,164] ;[164,165] }[167,168] if[170,172] ([173,174] name[174,179] .[179,180] name[180,186] )[186,187] {[188,189] if[192,194] ([195,196] !/~[196,197] name[197,202] .[202,203] name[203,208] .[208,209] name[209,215] )[215,216] name[217,222] .[222,223] name[223,228] .[228,229] name[229,235] =[236,237] {[238,239] }[239,240] ;[240,241] name[244,249] .[249,250] name[250,255] =[256,257] name[258,263] .[263,264] name[264,269] .[269,270] name[270,276] ;[276,277] }[279,280] if[282,284] ([285,286] name[286,291] .[291,292] name[292,298] )[298,299] name[300,305] .[305,306] name[306,312] ([312,313] name[313,316] )[316,317] ;[317,318] if[320,322] ([323,324] name[324,329] .[329,330] name[330,335] )[335,336] name[337,340] =[341,342] name[343,348] .[348,349] name[349,354] ;[354,355] if[357,359] ([360,361] name[361,364] )[364,365] {[366,367] name[370,375] =[376,377] name[378,383] .[383,384] name[384,389] [[389,390] name[390,393] ][393,394] ;[394,395] if[398,400] ([401,402] name[402,407] ==/!=/===/!==[408,410] null[411,415] )[415,416] name[417,422] =[423,424] name[425,430] .[430,431] name[431,436] .[436,437] default[437,444] ;[444,445] }[447,448] else[449,453] {[454,455] name[458,463] =[464,465] name[466,471] .[471,472] name[472,477] ;[477,478] }[480,481] return[483,489] name[490,495] ;[495,496] }[497,498] var[499,502] name[503,508] =[509,510] {[511,512] name[514,520] ([520,521] name[521,526] )[526,527] {[528,529] name[532,539] .[539,540] name[540,543] ([543,544] string[544,558|545,557]="create cache" )[558,559] ;[559,560] name[563,568] .[568,569] default[569,576] =[577,578] num[579,581] ;[581,582] name[585,590] .[590,591] name[591,595] =[596,597] num[598,599] ;[599,600] }[602,603] ,[603,604] name[606,612] ([612,613] name[613,616] )[616,617] {[618,619] name[622,629] .[629,630] name[630,633] ([633,634] string[634,648|635,647]="cache access" ,[648,649] name[650,653] )[653,654] ;[654,655] }[657,658] }[659,660] ;[660,661] name[662,669] .[669,670] name[670,673] ([673,674] name[674,678] ([678,679] name[679,684] ,[684,685] string[686,694|687,693]="absent" )[694,695] )[695,696] ;[696,697] name[698,705] .[705,706] name[706,709] ([709,710] name[710,714] ([714,715] name[715,720] ,[720,721] string[722,728|723,727]="zero" )[728,729] )[729,730] ;[730,731] name[732,739] .[739,740] name[740,743] ([743,744] name[744,748] ([748,749] name[749,754] )[754,755] ==/!=/===/!==[756,759] name[760,765] .[765,766] name[766,771] )[771,772] ;[772,773] name[774,779] .[779,780] name[780,786] =[787,788] true[789,793] ;[793,794] name[795,802] .[802,803] name[803,806] ([806,807] name[807,811] ([811,812] name[812,817] )[817,818] ==/!=/===/!==[819,822] name[823,828] .[828,829] name[829,834] )[834,835] ;[835,836] end=837
```

## parses: tree

```
Program[0,837] sourceType="module"
  body[0]: FunctionDeclaration[0,498]
    id: Identifier[9,13] name="read"
    params[0]: Identifier[14,19] name="entry"
    params[1]: Identifier[21,24] name="key"
    body: BlockStatement[26,498]
      body[0]: VariableDeclaration[29,39] kind="var"
        declarations: VariableDeclarator[33,38]
          id: Identifier[33,38] name="value"
      body[1]: IfStatement[41,77]
        test: LogicalExpression[45,68] operator="||"
          left: UnaryExpression[45,51] prefix operator="!"
            argument: Identifier[46,51] name="entry"
          right: MemberExpression[55,68]
            object: Identifier[55,60] name="entry"
            property: Identifier[61,68] name="expired"
        consequent: ReturnStatement[70,77]
      body[2]: IfStatement[79,168]
        test: UnaryExpression[83,95] prefix operator="!"
          argument: MemberExpression[84,95]
            object: Identifier[84,89] name="entry"
            property: Identifier[90,95] name="cache"
        consequent: BlockStatement[97,168]
          body[0]: ExpressionStatement[101,118]
            expression: AssignmentExpression[101,117] operator="="
              left: MemberExpression[101,112]
                object: Identifier[101,106] name="entry"
                property: Identifier[107,112] name="cache"
              right: ObjectExpression[115,117]
          body[1]: IfStatement[121,165]
            test: MemberExpression[125,137]
              object: Identifier[125,130] name="entry"
              property: Identifier[131,137] name="create"
            consequent: ExpressionStatement[139,165]
              expression: CallExpression[139,164]
                callee: MemberExpression[139,151]
                  object: Identifier[139,144] name="entry"
                  property: Identifier[145,151] name="create"
                arguments: MemberExpression[152,163]
                  object: Identifier[152,157] name="entry"
                  property: Identifier[158,163] name="cache"
      body[3]: IfStatement[170,280]
        test: MemberExpression[174,186]
          object: Identifier[174,179] name="entry"
          property: Identifier[180,186] name="active"
        consequent: BlockStatement[188,280]
          body[0]: IfStatement[192,241]
            test: UnaryExpression[196,215] prefix operator="!"
              argument: MemberExpression[197,215]
                object: MemberExpression[197,208]
                  object: Identifier[197,202] name="entry"
                  property: Identifier[203,208] name="cache"
                property: Identifier[209,215] name="active"
            consequent: ExpressionStatement[217,241]
              expression: AssignmentExpression[217,240] operator="="
                left: MemberExpression[217,235]
                  object: MemberExpression[217,228]
                    object: Identifier[217,222] name="entry"
                    property: Identifier[223,228] name="cache"
                  property: Identifier[229,235] name="active"
                right: ObjectExpression[238,240]
          body[1]: ExpressionStatement[244,277]
            expression: AssignmentExpression[244,276] operator="="
              left: MemberExpression[244,255]
                object: Identifier[244,249] name="entry"
                property: Identifier[250,255] name="cache"
              right: MemberExpression[258,276]
                object: MemberExpression[258,269]
                  object: Identifier[258,263] name="entry"
                  property: Identifier[264,269] name="cache"
                property: Identifier[270,276] name="active"
      body[4]: IfStatement[282,318]
        test: MemberExpression[286,298]
          object: Identifier[286,291] name="entry"
          property: Identifier[292,298] name="access"
        consequent: ExpressionStatement[300,318]
          expression: CallExpression[300,317]
            callee: MemberExpression[300,312]
              object: Identifier[300,305] name="entry"
              property: Identifier[306,312] name="access"
            arguments: Identifier[313,316] name="key"
      body[5]: IfStatement[320,355]
        test: MemberExpression[324,335]
          object: Identifier[324,329] name="entry"
          property: Identifier[330,335] name="alias"
        consequent: ExpressionStatement[337,355]
          expression: AssignmentExpression[337,354] operator="="
            left: Identifier[337,340] name="key"
            right: MemberExpression[343,354]
              object: Identifier[343,348] name="entry"
              property: Identifier[349,354] name="alias"
      body[6]: IfStatement[357,481]
        test: Identifier[361,364] name="key"
        consequent: BlockStatement[366,448]
          body[0]: ExpressionStatement[370,395]
            expression: AssignmentExpression[370,394] operator="="
              left: Identifier[370,375] name="value"
              right: MemberExpression[378,394] computed
                object: MemberExpression[378,389]
                  object: Identifier[378,383] name="entry"
                  property: Identifier[384,389] name="cache"
                property: Identifier[390,393] name="key"
          body[1]: IfStatement[398,445]
            test: BinaryExpression[402,415] operator="=="
              left: Identifier[402,407] name="value"
              right: Literal[411,415] raw="null"
            consequent: ExpressionStatement[417,445]
              expression: AssignmentExpression[417,444] operator="="
                left: Identifier[417,422] name="value"
                right: MemberExpression[425,444]
                  object: MemberExpression[425,436]
                    object: Identifier[425,430] name="entry"
                    property: Identifier[431,436] name="cache"
                  property: Identifier[437,444] name="default"
        alternate: BlockStatement[454,481]
          body: ExpressionStatement[458,478]
            expression: AssignmentExpression[458,477] operator="="
              left: Identifier[458,463] name="value"
              right: MemberExpression[466,477]
                object: Identifier[466,471] name="entry"
                property: Identifier[472,477] name="cache"
      body[7]: ReturnStatement[483,496]
        argument: Identifier[490,495] name="value"
  body[1]: VariableDeclaration[499,661] kind="var"
    declarations: VariableDeclarator[503,660]
      id: Identifier[503,508] name="entry"
      init: ObjectExpression[511,660]
        properties[0]: Property[514,603] method kind="init"
          key: Identifier[514,520] name="create"
          value: FunctionExpression[520,603]
            params: Identifier[521,526] name="cache"
            body: BlockStatement[528,603]
              body[0]: ExpressionStatement[532,560]
                expression: CallExpression[532,559]
                  callee: MemberExpression[532,543]
                    object: Identifier[532,539] name="console"
                    property: Identifier[540,543] name="log"
                  arguments: Literal[544,558] value="create cache" raw="\"create cache\""
              body[1]: ExpressionStatement[563,582]
                expression: AssignmentExpression[563,581] operator="="
                  left: MemberExpression[563,576]
                    object: Identifier[563,568] name="cache"
                    property: Identifier[569,576] name="default"
                  right: Literal[579,581] value=42 raw="42"
              body[2]: ExpressionStatement[585,600]
                expression: AssignmentExpression[585,599] operator="="
                  left: MemberExpression[585,595]
                    object: Identifier[585,590] name="cache"
                    property: Identifier[591,595] name="zero"
                  right: Literal[598,599] value=0 raw="0"
        properties[1]: Property[606,658] method kind="init"
          key: Identifier[606,612] name="access"
          value: FunctionExpression[612,658]
            params: Identifier[613,616] name="key"
            body: BlockStatement[618,658]
              body: ExpressionStatement[622,655]
                expression: CallExpression[622,654]
                  callee: MemberExpression[622,633]
                    object: Identifier[622,629] name="console"
                    property: Identifier[630,633] name="log"
                  arguments[0]: Literal[634,648] value="cache access" raw="\"cache access\""
                  arguments[1]: Identifier[650,653] name="key"
  body[2]: ExpressionStatement[662,697]
    expression: CallExpression[662,696]
      callee: MemberExpression[662,673]
        object: Identifier[662,669] name="console"
        property: Identifier[670,673] name="log"
      arguments: CallExpression[674,695]
        callee: Identifier[674,678] name="read"
        arguments[0]: Identifier[679,684] name="entry"
        arguments[1]: Literal[686,694] value="absent" raw="\"absent\""
  body[3]: ExpressionStatement[698,731]
    expression: CallExpression[698,730]
      callee: MemberExpression[698,709]
        object: Identifier[698,705] name="console"
        property: Identifier[706,709] name="log"
      arguments: CallExpression[710,729]
        callee: Identifier[710,714] name="read"
        arguments[0]: Identifier[715,720] name="entry"
        arguments[1]: Literal[722,728] value="zero" raw="\"zero\""
  body[4]: ExpressionStatement[732,773]
    expression: CallExpression[732,772]
      callee: MemberExpression[732,743]
        object: Identifier[732,739] name="console"
        property: Identifier[740,743] name="log"
      arguments: BinaryExpression[744,771] operator="==="
        left: CallExpression[744,755]
          callee: Identifier[744,748] name="read"
          arguments: Identifier[749,754] name="entry"
        right: MemberExpression[760,771]
          object: Identifier[760,765] name="entry"
          property: Identifier[766,771] name="cache"
  body[5]: ExpressionStatement[774,794]
    expression: AssignmentExpression[774,793] operator="="
      left: MemberExpression[774,786]
        object: Identifier[774,779] name="entry"
        property: Identifier[780,786] name="active"
      right: Literal[789,793] value=true raw="true"
  body[6]: ExpressionStatement[795,836]
    expression: CallExpression[795,835]
      callee: MemberExpression[795,806]
        object: Identifier[795,802] name="console"
        property: Identifier[803,806] name="log"
      arguments: BinaryExpression[807,834] operator="==="
        left: CallExpression[807,818]
          callee: Identifier[807,811] name="read"
          arguments: Identifier[812,817] name="entry"
        right: MemberExpression[823,834]
          object: Identifier[823,828] name="entry"
          property: Identifier[829,834] name="cache"
```

## prints {"mode":"beautify"}: code

```
function read(entry, key) {
  var value;
  if (!entry || entry.expired) return;
  if (!entry.cache) {
    entry.cache = {};
    if (entry.create) entry.create(entry.cache);
  }
  if (entry.active) {
    if (!entry.cache.active) entry.cache.active = {};
    entry.cache = entry.cache.active;
  }
  if (entry.access) entry.access(key);
  if (entry.alias) key = entry.alias;
  if (key) {
    value = entry.cache[key];
    if (value == null) value = entry.cache.default;
  } else {
    value = entry.cache;
  }
  return value;
}
var entry = {
  create(cache) {
    console.log("create cache");
    cache.default = 42;
    cache.zero = 0;
  },
  access(key) {
    console.log("cache access", key);
  },
};
console.log(read(entry, "absent"));
console.log(read(entry, "zero"));
console.log(read(entry) === entry.cache);
entry.active = true;
console.log(read(entry) === entry.cache);
```

## prints {"mode":"minify"}: code

```
function read(entry,key){var value;if(!entry||entry.expired)return;if(!entry.cache){entry.cache={};if(entry.create)entry.create(entry.cache)}if(entry.active){if(!entry.cache.active)entry.cache.active={};entry.cache=entry.cache.active}if(entry.access)entry.access(key);if(entry.alias)key=entry.alias;if(key){value=entry.cache[key];if(value==null)value=entry.cache.default}else{value=entry.cache}return value}var entry={create(cache){console.log("create cache");cache.default=42;cache.zero=0},access(key){console.log("cache access",key)}};console.log(read(entry,"absent"));console.log(read(entry,"zero"));console.log(read(entry)===entry.cache);entry.active=true;console.log(read(entry)===entry.cache);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(entry,key){var value;if(entry&&!entry.expired)return entry.cache||(entry.cache={},entry.create&&entry.create(entry.cache)),entry.active&&(entry.cache.active||(entry.cache.active={}),entry.cache=entry.cache.active),entry.access&&entry.access(key),entry.alias&&(key=entry.alias),key?(value=entry.cache[key])==null?entry.cache.default:value:entry.cache}var entry={create(cache){console.log("create cache"),cache.default=42,cache.zero=0},access(key){console.log("cache access",key)}};console.log(read(entry,"absent")),console.log(read(entry,"zero")),console.log(read(entry)===entry.cache),entry.active=!0,console.log(read(entry)===entry.cache);
```

## prints {"mode":"copy"}: code

```
function read(entry, key) {
	var value;
	if (!entry || entry.expired) return;
	if (!entry.cache) {
		entry.cache = {};
		if (entry.create) entry.create(entry.cache);
	}
	if (entry.active) {
		if (!entry.cache.active) entry.cache.active = {};
		entry.cache = entry.cache.active;
	}
	if (entry.access) entry.access(key);
	if (entry.alias) key = entry.alias;
	if (key) {
		value = entry.cache[key];
		if (value == null) value = entry.cache.default;
	} else {
		value = entry.cache;
	}
	return value;
}
var entry = {
	create(cache) {
		console.log("create cache");
		cache.default = 42;
		cache.zero = 0;
	},
	access(key) {
		console.log("cache access", key);
	}
};
console.log(read(entry, "absent"));
console.log(read(entry, "zero"));
console.log(read(entry) === entry.cache);
entry.active = true;
console.log(read(entry) === entry.cache);

```
