## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] ,[21,22] name[23,30] ,[30,31] name[32,36] )[36,37] {[38,39] var[41,44] name[45,50] =[51,52] num[53,54] ,[54,55] name[56,61] ,[61,62] name[63,71] ,[71,72] name[73,79] ;[79,80] if[82,84] ([85,86] typeof[86,92] name[93,99] ==/!=/===/!==[100,103] string[104,113|105,112]="boolean" )[113,114] {[115,116] name[119,123] =[124,125] name[126,132] ;[132,133] name[136,142] =[143,144] {[145,146] }[146,147] ;[147,148] name[151,156] =[157,158] num[159,160] ;[160,161] }[163,164] if[166,168] ([169,170] typeof[170,176] name[177,183] ==/!=/===/!==[184,187] string[188,196|189,195]="object" &&[197,199] !/~[200,201] name[201,205] )[205,206] name[207,213] =[214,215] {[216,217] }[217,218] ;[218,219] if[221,223] ([224,225] name[225,232] .[232,233] name[233,239] ==/!=/===/!==[240,243] name[244,249] )[249,250] {[251,252] name[255,261] =[262,263] {[264,265] }[265,266] ;[266,267] ++/--[270,272] name[272,277] ;[277,278] }[280,281] for[283,286] ([287,288] ;[288,289] name[290,295] </>/<=/>=[296,297] name[298,305] .[305,306] name[306,312] ;[312,313] name[314,319] ++/--[319,321] )[321,322] {[323,324] if[327,329] ([330,331] name[331,338] [[338,339] name[339,344] ][344,345] ==/!=/===/!==[346,348] null[349,353] )[353,354] {[355,356] for[360,363] ([364,365] const[365,370] name[371,375] in[376,378] name[379,386] [[386,387] name[387,392] ][392,393] )[393,394] {[395,396] name[401,409] =[410,411] name[412,418] [[418,419] name[419,423] ][423,424] ;[424,425] name[430,435] =[436,437] name[438,445] [[445,446] name[446,451] ][451,452] [[452,453] name[453,457] ][457,458] ;[458,459] if[464,466] ([467,468] name[468,474] ==/!=/===/!==[475,478] name[479,484] )[484,485] continue[486,494] ;[494,495] if[500,502] ([503,504] name[504,508] &&[509,511] name[512,517] )[517,518] {[519,520] if[526,528] ([529,530] name[530,538] )[538,539] {[540,541] name[548,555] .[555,556] name[556,559] ([559,560] string[560,570|561,569]="previous" )[570,571] ;[571,572] name[579,585] =[586,587] name[588,596] +/-[597,598] name[599,604] ;[604,605] }[611,612] else[613,617] {[618,619] name[626,632] =[633,634] name[635,640] ;[640,641] }[647,648] name[654,660] [[660,661] name[661,665] ][665,666] =[667,668] name[669,675] ;[675,676] }[681,682] else[683,687] if[688,690] ([691,692] name[692,697] ==/!=/===/!==[698,701] name[702,711] )[711,712] {[713,714] name[720,726] [[726,727] name[727,731] ][731,732] =[733,734] name[735,740] ;[740,741] }[746,747] }[751,752] }[755,756] }[758,759] return[761,767] name[768,774] ;[774,775] }[776,777] const[778,783] name[784,790] =[791,792] {[793,794] name[795,796] :[796,797] num[798,799] }[800,801] ;[801,802] name[803,810] .[810,811] name[811,814] ([814,815] name[815,820] ([820,821] name[821,827] ,[827,828] [[829,830] {[830,831] name[831,832] :[832,833] num[833,834] ,[834,835] name[835,836] :[836,837] name[837,843] ,[843,844] name[844,845] :[845,846] num[846,847] }[847,848] ][848,849] ,[849,850] true[851,855] )[855,856] )[856,857] ;[857,858] name[859,866] .[866,867] name[867,870] ([870,871] name[871,876] ([876,877] true[877,881] ,[881,882] [[883,884] null[884,888] ,[888,889] {[890,891] name[891,892] :[892,893] num[893,894] }[894,895] ][895,896] ,[896,897] false[898,903] )[903,904] )[904,905] ;[905,906] name[907,914] .[914,915] name[915,918] ([918,919] name[919,924] ([924,925] num[925,927] ,[927,928] [[929,930] {[930,931] name[931,932] :[932,933] num[933,934] }[934,935] ][935,936] ,[936,937] false[938,943] )[943,944] )[944,945] ;[945,946] name[947,954] .[954,955] name[955,958] ([958,959] name[959,964] ([964,965] {[965,966] }[966,967] ,[967,968] [[969,970] ][970,971] ,[971,972] true[973,977] )[977,978] )[978,979] ;[979,980] end=981
```

## parses: tree

```
Program[0,981] sourceType="module"
  body[0]: FunctionDeclaration[0,777]
    id: Identifier[9,14] name="merge"
    params[0]: Identifier[15,21] name="target"
    params[1]: Identifier[23,30] name="records"
    params[2]: Identifier[32,36] name="deep"
    body: BlockStatement[38,777]
      body[0]: VariableDeclaration[41,80] kind="var"
        declarations[0]: VariableDeclarator[45,54]
          id: Identifier[45,50] name="start"
          init: Literal[53,54] value=0 raw="0"
        declarations[1]: VariableDeclarator[56,61]
          id: Identifier[56,61] name="value"
        declarations[2]: VariableDeclarator[63,71]
          id: Identifier[63,71] name="previous"
        declarations[3]: VariableDeclarator[73,79]
          id: Identifier[73,79] name="copied"
      body[1]: IfStatement[82,164]
        test: BinaryExpression[86,113] operator="==="
          left: UnaryExpression[86,99] prefix operator="typeof"
            argument: Identifier[93,99] name="target"
          right: Literal[104,113] value="boolean" raw="\"boolean\""
        consequent: BlockStatement[115,164]
          body[0]: ExpressionStatement[119,133]
            expression: AssignmentExpression[119,132] operator="="
              left: Identifier[119,123] name="deep"
              right: Identifier[126,132] name="target"
          body[1]: ExpressionStatement[136,148]
            expression: AssignmentExpression[136,147] operator="="
              left: Identifier[136,142] name="target"
              right: ObjectExpression[145,147]
          body[2]: ExpressionStatement[151,161]
            expression: AssignmentExpression[151,160] operator="="
              left: Identifier[151,156] name="start"
              right: Literal[159,160] value=1 raw="1"
      body[2]: IfStatement[166,219]
        test: LogicalExpression[170,205] operator="&&"
          left: BinaryExpression[170,196] operator="!=="
            left: UnaryExpression[170,183] prefix operator="typeof"
              argument: Identifier[177,183] name="target"
            right: Literal[188,196] value="object" raw="\"object\""
          right: UnaryExpression[200,205] prefix operator="!"
            argument: Identifier[201,205] name="deep"
        consequent: ExpressionStatement[207,219]
          expression: AssignmentExpression[207,218] operator="="
            left: Identifier[207,213] name="target"
            right: ObjectExpression[216,218]
      body[3]: IfStatement[221,281]
        test: BinaryExpression[225,249] operator="==="
          left: MemberExpression[225,239]
            object: Identifier[225,232] name="records"
            property: Identifier[233,239] name="length"
          right: Identifier[244,249] name="start"
        consequent: BlockStatement[251,281]
          body[0]: ExpressionStatement[255,267]
            expression: AssignmentExpression[255,266] operator="="
              left: Identifier[255,261] name="target"
              right: ObjectExpression[264,266]
          body[1]: ExpressionStatement[270,278]
            expression: UpdateExpression[270,277] prefix operator="--"
              argument: Identifier[272,277] name="start"
      body[4]: ForStatement[283,759]
        test: BinaryExpression[290,312] operator="<"
          left: Identifier[290,295] name="start"
          right: MemberExpression[298,312]
            object: Identifier[298,305] name="records"
            property: Identifier[306,312] name="length"
        update: UpdateExpression[314,321] operator="++"
          argument: Identifier[314,319] name="start"
        body: BlockStatement[323,759]
          body: IfStatement[327,756]
            test: BinaryExpression[331,353] operator="!="
              left: MemberExpression[331,345] computed
                object: Identifier[331,338] name="records"
                property: Identifier[339,344] name="start"
              right: Literal[349,353] raw="null"
            consequent: BlockStatement[355,756]
              body: ForInStatement[360,752]
                left: VariableDeclaration[365,375] kind="const"
                  declarations: VariableDeclarator[371,375]
                    id: Identifier[371,375] name="name"
                right: MemberExpression[379,393] computed
                  object: Identifier[379,386] name="records"
                  property: Identifier[387,392] name="start"
                body: BlockStatement[395,752]
                  body[0]: ExpressionStatement[401,425]
                    expression: AssignmentExpression[401,424] operator="="
                      left: Identifier[401,409] name="previous"
                      right: MemberExpression[412,424] computed
                        object: Identifier[412,418] name="target"
                        property: Identifier[419,423] name="name"
                  body[1]: ExpressionStatement[430,459]
                    expression: AssignmentExpression[430,458] operator="="
                      left: Identifier[430,435] name="value"
                      right: MemberExpression[438,458] computed
                        object: MemberExpression[438,452] computed
                          object: Identifier[438,445] name="records"
                          property: Identifier[446,451] name="start"
                        property: Identifier[453,457] name="name"
                  body[2]: IfStatement[464,495]
                    test: BinaryExpression[468,484] operator="==="
                      left: Identifier[468,474] name="target"
                      right: Identifier[479,484] name="value"
                    consequent: ContinueStatement[486,495]
                  body[3]: IfStatement[500,747]
                    test: LogicalExpression[504,517] operator="&&"
                      left: Identifier[504,508] name="deep"
                      right: Identifier[512,517] name="value"
                    consequent: BlockStatement[519,682]
                      body[0]: IfStatement[526,648]
                        test: Identifier[530,538] name="previous"
                        consequent: BlockStatement[540,612]
                          body[0]: ExpressionStatement[548,572]
                            expression: CallExpression[548,571]
                              callee: MemberExpression[548,559]
                                object: Identifier[548,555] name="console"
                                property: Identifier[556,559] name="log"
                              arguments: Literal[560,570] value="previous" raw="\"previous\""
                          body[1]: ExpressionStatement[579,605]
                            expression: AssignmentExpression[579,604] operator="="
                              left: Identifier[579,585] name="copied"
                              right: BinaryExpression[588,604] operator="+"
                                left: Identifier[588,596] name="previous"
                                right: Identifier[599,604] name="value"
                        alternate: BlockStatement[618,648]
                          body: ExpressionStatement[626,641]
                            expression: AssignmentExpression[626,640] operator="="
                              left: Identifier[626,632] name="copied"
                              right: Identifier[635,640] name="value"
                      body[1]: ExpressionStatement[654,676]
                        expression: AssignmentExpression[654,675] operator="="
                          left: MemberExpression[654,666] computed
                            object: Identifier[654,660] name="target"
                            property: Identifier[661,665] name="name"
                          right: Identifier[669,675] name="copied"
                    alternate: IfStatement[688,747]
                      test: BinaryExpression[692,711] operator="!=="
                        left: Identifier[692,697] name="value"
                        right: Identifier[702,711] name="undefined"
                      consequent: BlockStatement[713,747]
                        body: ExpressionStatement[720,741]
                          expression: AssignmentExpression[720,740] operator="="
                            left: MemberExpression[720,732] computed
                              object: Identifier[720,726] name="target"
                              property: Identifier[727,731] name="name"
                            right: Identifier[735,740] name="value"
      body[5]: ReturnStatement[761,775]
        argument: Identifier[768,774] name="target"
  body[1]: VariableDeclaration[778,802] kind="const"
    declarations: VariableDeclarator[784,801]
      id: Identifier[784,790] name="target"
      init: ObjectExpression[793,801]
        properties: Property[795,799] kind="init"
          key: Identifier[795,796] name="a"
          value: Literal[798,799] value=1 raw="1"
  body[2]: ExpressionStatement[803,858]
    expression: CallExpression[803,857]
      callee: MemberExpression[803,814]
        object: Identifier[803,810] name="console"
        property: Identifier[811,814] name="log"
      arguments: CallExpression[815,856]
        callee: Identifier[815,820] name="merge"
        arguments[0]: Identifier[821,827] name="target"
        arguments[1]: ArrayExpression[829,849]
          elements: ObjectExpression[830,848]
            properties[0]: Property[831,834] kind="init"
              key: Identifier[831,832] name="a"
              value: Literal[833,834] value=2 raw="2"
            properties[1]: Property[835,843] kind="init"
              key: Identifier[835,836] name="b"
              value: Identifier[837,843] name="target"
            properties[2]: Property[844,847] kind="init"
              key: Identifier[844,845] name="c"
              value: Literal[846,847] value=0 raw="0"
        arguments[2]: Literal[851,855] value=true raw="true"
  body[3]: ExpressionStatement[859,906]
    expression: CallExpression[859,905]
      callee: MemberExpression[859,870]
        object: Identifier[859,866] name="console"
        property: Identifier[867,870] name="log"
      arguments: CallExpression[871,904]
        callee: Identifier[871,876] name="merge"
        arguments[0]: Literal[877,881] value=true raw="true"
        arguments[1]: ArrayExpression[883,896]
          elements[0]: Literal[884,888] raw="null"
          elements[1]: ObjectExpression[890,895]
            properties: Property[891,894] kind="init"
              key: Identifier[891,892] name="a"
              value: Literal[893,894] value=2 raw="2"
        arguments[2]: Literal[898,903] value=false raw="false"
  body[4]: ExpressionStatement[907,946]
    expression: CallExpression[907,945]
      callee: MemberExpression[907,918]
        object: Identifier[907,914] name="console"
        property: Identifier[915,918] name="log"
      arguments: CallExpression[919,944]
        callee: Identifier[919,924] name="merge"
        arguments[0]: Literal[925,927] value=42 raw="42"
        arguments[1]: ArrayExpression[929,936]
          elements: ObjectExpression[930,935]
            properties: Property[931,934] kind="init"
              key: Identifier[931,932] name="a"
              value: Literal[933,934] value=2 raw="2"
        arguments[2]: Literal[938,943] value=false raw="false"
  body[5]: ExpressionStatement[947,980]
    expression: CallExpression[947,979]
      callee: MemberExpression[947,958]
        object: Identifier[947,954] name="console"
        property: Identifier[955,958] name="log"
      arguments: CallExpression[959,978]
        callee: Identifier[959,964] name="merge"
        arguments[0]: ObjectExpression[965,967]
        arguments[1]: ArrayExpression[969,971]
        arguments[2]: Literal[973,977] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function merge(target, records, deep) {
  var start = 0, value, previous, copied;
  if (typeof target === "boolean") {
    deep = target;
    target = {};
    start = 1;
  }
  if (typeof target !== "object" && !deep) target = {};
  if (records.length === start) {
    target = {};
    --start;
  }
  for (;start < records.length; start++) {
    if (records[start] != null) {
      for (const name in records[start]) {
        previous = target[name];
        value = records[start][name];
        if (target === value) continue;
        if (deep && value) {
          if (previous) {
            console.log("previous");
            copied = previous + value;
          } else {
            copied = value;
          }
          target[name] = copied;
        } else if (value !== undefined) {
          target[name] = value;
        }
      }
    }
  }
  return target;
}
const target = { a: 1 };
console.log(merge(target, [{ a: 2, b: target, c: 0 }], true));
console.log(merge(true, [null, { a: 2 }], false));
console.log(merge(42, [{ a: 2 }], false));
console.log(merge({}, [], true));
```

## prints {"mode":"minify"}: code

```
function merge(target,records,deep){var start=0,value,previous,copied;if(typeof target==="boolean"){deep=target;target={};start=1}if(typeof target!=="object"&&!deep)target={};if(records.length===start){target={};--start}for(;start<records.length;start++){if(records[start]!=null){for(const name in records[start]){previous=target[name];value=records[start][name];if(target===value)continue;if(deep&&value){if(previous){console.log("previous");copied=previous+value}else{copied=value}target[name]=copied}else if(value!==undefined){target[name]=value}}}}return target}const target={a:1};console.log(merge(target,[{a:2,b:target,c:0}],true));console.log(merge(true,[null,{a:2}],false));console.log(merge(42,[{a:2}],false));console.log(merge({},[],true));
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function merge(target,records,deep){var start=0,value,previous,copied;for("boolean"==typeof target&&(deep=target,target={},start=1),"object"==typeof target||deep||(target={}),records.length===start&&(target={},--start);start<records.length;start++)if(records[start]!=null)for(let name in records[start])previous=target[name],value=records[start][name],target!==value&&(deep&&value?(previous?(console.log("previous"),copied=previous+value):copied=value,target[name]=copied):value!==void 0&&(target[name]=value));return target}let target={a:1};console.log(merge(target,[{a:2,b:target,c:0}],!0)),console.log(merge(!0,[null,{a:2}],!1)),console.log(merge(42,[{a:2}],!1)),console.log(merge({},[],!0));
```

## prints {"mode":"copy"}: code

```
function merge(target, records, deep) {
	var start = 0, value, previous, copied;
	if (typeof target === "boolean") {
		deep = target;
		target = {};
		start = 1;
	}
	if (typeof target !== "object" && !deep) target = {};
	if (records.length === start) {
		target = {};
		--start;
	}
	for (; start < records.length; start++) {
		if (records[start] != null) {
			for (const name in records[start]) {
				previous = target[name];
				value = records[start][name];
				if (target === value) continue;
				if (deep && value) {
					if (previous) {
						console.log("previous");
						copied = previous + value;
					} else {
						copied = value;
					}
					target[name] = copied;
				} else if (value !== undefined) {
					target[name] = value;
				}
			}
		}
	}
	return target;
}
const target = { a: 1 };
console.log(merge(target, [{a:2,b:target,c:0}], true));
console.log(merge(true, [null, {a:2}], false));
console.log(merge(42, [{a:2}], false));
console.log(merge({}, [], true));

```
