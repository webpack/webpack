## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,22] )[22,23] {[24,25] return[26,32] name[33,37] ==/!=/===/!==[38,41] num[42,44] ||[45,47] name[48,52] ==/!=/===/!==[53,56] num[57,59] ?[60,61] num[62,63] :[64,65] num[66,67] ;[67,68] }[69,70] var[71,74] name[75,79] =[79,80] [[80,81] ][81,82] ;[82,83] function[84,92] name[93,103] ([103,104] name[104,109] ,[109,110] name[110,115] )[115,116] {[117,118] name[119,123] .[123,124] name[124,128] ([128,129] string[129,135|130,134]="call" )[135,136] ;[136,137] return[138,144] name[145,150] .[150,151] name[151,161] ([161,162] name[162,167] )[167,168] ;[168,169] }[170,171] function[172,180] name[181,189] ([189,190] name[190,195] )[195,196] {[197,198] return[199,205] name[206,216] ([216,217] name[217,222] .[222,223] name[223,228] ,[228,229] num[229,230] )[230,231] ==/!=/===/!==[232,235] num[236,238] ||[239,241] name[242,252] ([252,253] name[253,258] .[258,259] name[259,264] ,[264,265] num[265,266] )[266,267] ==/!=/===/!==[268,271] num[272,274] ?[275,276] num[277,278] :[279,280] num[281,282] ;[282,283] }[284,285] function[286,294] name[295,304] ([304,305] name[305,310] )[310,311] {[312,313] return[314,320] name[321,326] ==/!=/===/!==[327,330] num[331,333] ||[334,336] ([337,338] name[338,343] ==/!=/===/!==[344,346] null[347,351] &&[352,354] typeof[355,361] name[362,367] ==/!=/===/!==[368,371] string[372,380|373,379]="object" )[380,381] ?[382,383] num[384,385] :[386,387] num[388,389] ;[389,390] }[391,392] function[393,401] name[402,409] ([409,410] name[410,415] )[415,416] {[417,418] return[419,425] ([426,427] name[427,432] |[432,433] num[433,434] )[434,435] ==/!=/===/!==[436,439] num[440,441] ||[442,444] name[445,450] ==/!=/===/!==[451,454] num[455,456] ?[457,458] num[459,460] :[461,462] num[463,464] ;[464,465] }[466,467] function[468,476] name[477,484] ([484,485] name[485,490] )[490,491] {[492,493] return[494,500] !/~[501,502] !/~[502,503] name[503,508] ||[509,511] name[512,517] ==/!=/===/!==[518,521] num[522,523] ?[524,525] num[526,527] :[528,529] num[530,531] ;[531,532] }[533,534] function[535,543] name[544,551] ([551,552] name[552,557] )[557,558] {[559,560] return[561,567] ([568,569] name[569,574] ??[575,577] num[578,579] )[579,580] ?[581,582] num[583,584] :[585,586] num[587,588] ;[588,589] }[590,591] for[592,595] ([595,596] var[596,599] name[600,605] name[606,608] [[609,610] name[610,619] ,[619,620] null[620,624] ,[624,625] num[625,626] ,[626,627] false[627,632] ,[632,633] {[633,634] }[634,635] ,[635,636] name[636,639] ,[639,640] num[640,641] ,[641,642] num[642,644] ,[644,645] num[645,647] ][647,648] )[648,649] name[649,656] .[656,657] name[657,660] ([660,661] name[661,669] ([669,670] name[670,675] )[675,676] ,[676,677] name[677,686] ([686,687] name[687,692] )[692,693] ,[693,694] name[694,701] ([701,702] name[702,707] )[707,708] ,[708,709] name[709,716] ([716,717] name[717,722] )[722,723] ,[723,724] name[724,731] ([731,732] name[732,737] )[737,738] )[738,739] ;[739,740] for[741,744] ([744,745] var[745,748] name[749,753] name[754,756] [[757,758] string[758,761|759,760]="+" ,[761,762] string[762,765|763,764]="-" ,[765,766] string[766,769|767,768]="x" ][769,770] )[770,771] {[772,773] var[774,777] name[778,783] =[783,784] {[784,785] name[785,788] name[789,794] ([794,795] )[795,796] {[796,797] name[797,801] .[801,802] name[802,806] ([806,807] string[807,812|808,811]="get" )[812,813] ;[813,814] return[814,820] name[821,825] }[825,826] }[826,827] ;[827,828] name[828,835] .[835,836] name[836,839] ([839,840] name[840,848] ([848,849] name[849,854] )[854,855] )[855,856] ;[856,857] }[858,859] name[860,867] .[867,868] name[868,871] ([871,872] name[872,876] .[876,877] name[877,881] ([881,882] string[882,885|883,884]="|" )[885,886] )[886,887] ;[887,888] name[889,896] .[896,897] name[897,900] ([900,901] name[901,909] ([909,910] {[910,911] name[911,918] ([918,919] )[919,920] {[920,921] throw[921,926] new[927,930] name[931,936] ([936,937] string[937,952|938,951]="no conversion" )[952,953] }[953,954] }[954,955] )[955,956] )[956,957] ;[957,958] end=959
```

## parses: tree

```
Program[0,959] sourceType="module"
  body[0]: FunctionDeclaration[0,70]
    id: Identifier[9,17] name="enumCode"
    params: Identifier[18,22] name="code"
    body: BlockStatement[24,70]
      body: ReturnStatement[26,68]
        argument: ConditionalExpression[33,67]
          test: LogicalExpression[33,59] operator="||"
            left: BinaryExpression[33,44] operator="==="
              left: Identifier[33,37] name="code"
              right: Literal[42,44] value=43 raw="43"
            right: BinaryExpression[48,59] operator="==="
              left: Identifier[48,52] name="code"
              right: Literal[57,59] value=45 raw="45"
          consequent: Literal[62,63] value=1 raw="1"
          alternate: Literal[66,67] value=0 raw="0"
  body[1]: VariableDeclaration[71,83] kind="var"
    declarations: VariableDeclarator[75,82]
      id: Identifier[75,79] name="seen"
      init: ArrayExpression[80,82]
  body[2]: FunctionDeclaration[84,171]
    id: Identifier[93,103] name="charCodeAt"
    params[0]: Identifier[104,109] name="value"
    params[1]: Identifier[110,115] name="index"
    body: BlockStatement[117,171]
      body[0]: ExpressionStatement[119,137]
        expression: CallExpression[119,136]
          callee: MemberExpression[119,128]
            object: Identifier[119,123] name="seen"
            property: Identifier[124,128] name="push"
          arguments: Literal[129,135] value="call" raw="\"call\""
      body[1]: ReturnStatement[138,169]
        argument: CallExpression[145,168]
          callee: MemberExpression[145,161]
            object: Identifier[145,150] name="value"
            property: Identifier[151,161] name="charCodeAt"
          arguments: Identifier[162,167] name="index"
  body[3]: FunctionDeclaration[172,285]
    id: Identifier[181,189] name="enumCall"
    params: Identifier[190,195] name="token"
    body: BlockStatement[197,285]
      body: ReturnStatement[199,283]
        argument: ConditionalExpression[206,282]
          test: LogicalExpression[206,274] operator="||"
            left: BinaryExpression[206,238] operator="==="
              left: CallExpression[206,231]
                callee: Identifier[206,216] name="charCodeAt"
                arguments[0]: MemberExpression[217,228]
                  object: Identifier[217,222] name="token"
                  property: Identifier[223,228] name="value"
                arguments[1]: Literal[229,230] value=0 raw="0"
              right: Literal[236,238] value=43 raw="43"
            right: BinaryExpression[242,274] operator="==="
              left: CallExpression[242,267]
                callee: Identifier[242,252] name="charCodeAt"
                arguments[0]: MemberExpression[253,264]
                  object: Identifier[253,258] name="token"
                  property: Identifier[259,264] name="value"
                arguments[1]: Literal[265,266] value=0 raw="0"
              right: Literal[272,274] value=45 raw="45"
          consequent: Literal[277,278] value=1 raw="1"
          alternate: Literal[281,282] value=0 raw="0"
  body[4]: FunctionDeclaration[286,392]
    id: Identifier[295,304] name="nestedAnd"
    params: Identifier[305,310] name="value"
    body: BlockStatement[312,392]
      body: ReturnStatement[314,390]
        argument: ConditionalExpression[321,389]
          test: LogicalExpression[321,381] operator="||"
            left: BinaryExpression[321,333] operator="==="
              left: Identifier[321,326] name="value"
              right: Literal[331,333] value=43 raw="43"
            right: LogicalExpression[338,380] operator="&&"
              left: BinaryExpression[338,351] operator="!="
                left: Identifier[338,343] name="value"
                right: Literal[347,351] raw="null"
              right: BinaryExpression[355,380] operator="==="
                left: UnaryExpression[355,367] prefix operator="typeof"
                  argument: Identifier[362,367] name="value"
                right: Literal[372,380] value="object" raw="\"object\""
          consequent: Literal[384,385] value=1 raw="1"
          alternate: Literal[388,389] value=0 raw="0"
  body[5]: FunctionDeclaration[393,467]
    id: Identifier[402,409] name="integer"
    params: Identifier[410,415] name="value"
    body: BlockStatement[417,467]
      body: ReturnStatement[419,465]
        argument: ConditionalExpression[426,464]
          test: LogicalExpression[426,456] operator="||"
            left: BinaryExpression[426,441] operator="!=="
              left: BinaryExpression[427,434] operator="|"
                left: Identifier[427,432] name="value"
                right: Literal[433,434] value=0 raw="0"
              right: Literal[440,441] value=0 raw="0"
            right: BinaryExpression[445,456] operator="==="
              left: Identifier[445,450] name="value"
              right: Literal[455,456] value=0 raw="0"
          consequent: Literal[459,460] value=1 raw="1"
          alternate: Literal[463,464] value=0 raw="0"
  body[6]: FunctionDeclaration[468,534]
    id: Identifier[477,484] name="doubled"
    params: Identifier[485,490] name="value"
    body: BlockStatement[492,534]
      body: ReturnStatement[494,532]
        argument: ConditionalExpression[501,531]
          test: LogicalExpression[501,523] operator="||"
            left: UnaryExpression[501,508] prefix operator="!"
              argument: UnaryExpression[502,508] prefix operator="!"
                argument: Identifier[503,508] name="value"
            right: BinaryExpression[512,523] operator="==="
              left: Identifier[512,517] name="value"
              right: Literal[522,523] value=0 raw="0"
          consequent: Literal[526,527] value=1 raw="1"
          alternate: Literal[530,531] value=0 raw="0"
  body[7]: FunctionDeclaration[535,591]
    id: Identifier[544,551] name="nullish"
    params: Identifier[552,557] name="value"
    body: BlockStatement[559,591]
      body: ReturnStatement[561,589]
        argument: ConditionalExpression[568,588]
          test: LogicalExpression[569,579] operator="??"
            left: Identifier[569,574] name="value"
            right: Literal[578,579] value=0 raw="0"
          consequent: Literal[583,584] value=1 raw="1"
          alternate: Literal[587,588] value=0 raw="0"
  body[8]: ForOfStatement[592,740]
    left: VariableDeclaration[596,605] kind="var"
      declarations: VariableDeclarator[600,605]
        id: Identifier[600,605] name="value"
    right: ArrayExpression[609,648]
      elements[0]: Identifier[610,619] name="undefined"
      elements[1]: Literal[620,624] raw="null"
      elements[2]: Literal[625,626] value=0 raw="0"
      elements[3]: Literal[627,632] value=false raw="false"
      elements[4]: ObjectExpression[633,635]
      elements[5]: Identifier[636,639] name="NaN"
      elements[6]: Literal[640,641] value=1 raw="1"
      elements[7]: Literal[642,644] value=43 raw="43"
      elements[8]: Literal[645,647] value=45 raw="45"
    body: ExpressionStatement[649,740]
      expression: CallExpression[649,739]
        callee: MemberExpression[649,660]
          object: Identifier[649,656] name="console"
          property: Identifier[657,660] name="log"
        arguments[0]: CallExpression[661,676]
          callee: Identifier[661,669] name="enumCode"
          arguments: Identifier[670,675] name="value"
        arguments[1]: CallExpression[677,693]
          callee: Identifier[677,686] name="nestedAnd"
          arguments: Identifier[687,692] name="value"
        arguments[2]: CallExpression[694,708]
          callee: Identifier[694,701] name="integer"
          arguments: Identifier[702,707] name="value"
        arguments[3]: CallExpression[709,723]
          callee: Identifier[709,716] name="doubled"
          arguments: Identifier[717,722] name="value"
        arguments[4]: CallExpression[724,738]
          callee: Identifier[724,731] name="nullish"
          arguments: Identifier[732,737] name="value"
  body[9]: ForOfStatement[741,859]
    left: VariableDeclaration[745,753] kind="var"
      declarations: VariableDeclarator[749,753]
        id: Identifier[749,753] name="text"
    right: ArrayExpression[757,770]
      elements[0]: Literal[758,761] value="+" raw="\"+\""
      elements[1]: Literal[762,765] value="-" raw="\"-\""
      elements[2]: Literal[766,769] value="x" raw="\"x\""
    body: BlockStatement[772,859]
      body[0]: VariableDeclaration[774,828] kind="var"
        declarations: VariableDeclarator[778,827]
          id: Identifier[778,783] name="token"
          init: ObjectExpression[784,827]
            properties: Property[785,826] kind="get"
              key: Identifier[789,794] name="value"
              value: FunctionExpression[794,826]
                body: BlockStatement[796,826]
                  body[0]: ExpressionStatement[797,814]
                    expression: CallExpression[797,813]
                      callee: MemberExpression[797,806]
                        object: Identifier[797,801] name="seen"
                        property: Identifier[802,806] name="push"
                      arguments: Literal[807,812] value="get" raw="\"get\""
                  body[1]: ReturnStatement[814,825]
                    argument: Identifier[821,825] name="text"
      body[1]: ExpressionStatement[828,857]
        expression: CallExpression[828,856]
          callee: MemberExpression[828,839]
            object: Identifier[828,835] name="console"
            property: Identifier[836,839] name="log"
          arguments: CallExpression[840,855]
            callee: Identifier[840,848] name="enumCall"
            arguments: Identifier[849,854] name="token"
  body[10]: ExpressionStatement[860,888]
    expression: CallExpression[860,887]
      callee: MemberExpression[860,871]
        object: Identifier[860,867] name="console"
        property: Identifier[868,871] name="log"
      arguments: CallExpression[872,886]
        callee: MemberExpression[872,881]
          object: Identifier[872,876] name="seen"
          property: Identifier[877,881] name="join"
        arguments: Literal[882,885] value="|" raw="\"|\""
  body[11]: ExpressionStatement[889,958]
    expression: CallExpression[889,957]
      callee: MemberExpression[889,900]
        object: Identifier[889,896] name="console"
        property: Identifier[897,900] name="log"
      arguments: CallExpression[901,956]
        callee: Identifier[901,909] name="enumCode"
        arguments: ObjectExpression[910,955]
          properties: Property[911,954] method kind="init"
            key: Identifier[911,918] name="valueOf"
            value: FunctionExpression[918,954]
              body: BlockStatement[920,954]
                body: ThrowStatement[921,953]
                  argument: NewExpression[927,953]
                    callee: Identifier[931,936] name="Error"
                    arguments: Literal[937,952] value="no conversion" raw="\"no conversion\""
```

## prints {"mode":"beautify"}: code

```
function enumCode(code) {
  return code === 43 || code === 45 ? 1 : 0;
}
var seen = [];
function charCodeAt(value, index) {
  seen.push("call");
  return value.charCodeAt(index);
}
function enumCall(token) {
  return charCodeAt(token.value, 0) === 43 ||
    charCodeAt(token.value, 0) === 45 ? 1 : 0;
}
function nestedAnd(value) {
  return value === 43 || value != null && typeof value === "object" ? 1 : 0;
}
function integer(value) {
  return (value | 0) !== 0 || value === 0 ? 1 : 0;
}
function doubled(value) {
  return !!value || value === 0 ? 1 : 0;
}
function nullish(value) {
  return value ?? 0 ? 1 : 0;
}
for (var value of [undefined, null, 0, false, {}, NaN, 1, 43, 45]) console.log(
  enumCode(value),
  nestedAnd(value),
  integer(value),
  doubled(value),
  nullish(value)
);
for (var text of ["+", "-", "x"]) {
  var token =
    {
      get value() {
        seen.push("get");
        return text;
      }
    };
  console.log(enumCall(token));
}
console.log(seen.join("|"));
console.log(
  enumCode(
    {
      valueOf() {
        throw new Error("no conversion");
      }
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function enumCode(code){return code===43||code===45?1:0}var seen=[];function charCodeAt(value,index){seen.push("call");return value.charCodeAt(index)}function enumCall(token){return charCodeAt(token.value,0)===43||charCodeAt(token.value,0)===45?1:0}function nestedAnd(value){return value===43||value!=null&&typeof value==="object"?1:0}function integer(value){return(value|0)!==0||value===0?1:0}function doubled(value){return!!value||value===0?1:0}function nullish(value){return value??0?1:0}for(var value of[undefined,null,0,false,{},NaN,1,43,45])console.log(enumCode(value),nestedAnd(value),integer(value),doubled(value),nullish(value));for(var text of["+","-","x"]){var token={get value(){seen.push("get");return text}};console.log(enumCall(token))}console.log(seen.join("|"));console.log(enumCode({valueOf(){throw new Error("no conversion")}}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020,"module":false}: code

```
function enumCode(code){return+(code===43||code===45)}var seen=[];function charCodeAt(value,index){return seen.push(`call`),value.charCodeAt(index)}function enumCall(token){return+(charCodeAt(token.value,0)===43||charCodeAt(token.value,0)===45)}function nestedAnd(value){return value===43||value&&`object`==typeof value?1:0}function integer(value){return value|0||value===0?1:0}function doubled(value){return value||value===0?1:0}function nullish(value){return+!!value}for(var value of[void 0,null,0,!1,{},NaN,1,43,45])console.log(enumCode(value),nestedAnd(value),integer(value),doubled(value),nullish(value));for(var text of[`+`,`-`,`x`]){var token={get value(){return seen.push(`get`),text}};console.log(enumCall(token))}console.log(seen.join(`|`)),console.log(enumCode({valueOf(){throw Error(`no conversion`)}}));
```

## prints {"mode":"copy"}: code

```
function enumCode(code) { return code === 43 || code === 45 ? 1 : 0; }
var seen=[];
function charCodeAt(value,index) { seen.push("call"); return value.charCodeAt(index); }
function enumCall(token) { return charCodeAt(token.value,0) === 43 || charCodeAt(token.value,0) === 45 ? 1 : 0; }
function nestedAnd(value) { return value === 43 || (value != null && typeof value === "object") ? 1 : 0; }
function integer(value) { return (value|0) !== 0 || value === 0 ? 1 : 0; }
function doubled(value) { return !!value || value === 0 ? 1 : 0; }
function nullish(value) { return (value ?? 0) ? 1 : 0; }
for(var value of [undefined,null,0,false,{},NaN,1,43,45])console.log(enumCode(value),nestedAnd(value),integer(value),doubled(value),nullish(value));
for(var text of ["+","-","x"]) { var token={get value(){seen.push("get");return text}};console.log(enumCall(token)); }
console.log(seen.join("|"));
console.log(enumCode({valueOf(){throw new Error("no conversion")}}));

```
