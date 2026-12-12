## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] {[17,18] name[20,26] :[26,27] true[28,32] ,[32,33] name[35,38] :[38,39] {[40,41] name[42,47] :[47,48] string[49,54|50,53]="one" ,[54,55] name[56,62] :[62,63] string[64,69|65,68]="two" }[70,71] }[72,73] ;[73,74] name[75,82] .[82,83] name[83,86] ([86,87] name[87,93] .[93,94] name[94,98] ([98,99] name[99,107] .[107,108] name[108,111] )[111,112] .[112,113] name[113,117] ([117,118] string[118,121|119,120]="," )[121,122] )[122,123] ;[123,124] name[125,133] .[133,134] name[134,137] .[137,138] name[138,143] =[144,145] string[146,155|147,154]="changed" ;[155,156] name[157,164] .[164,165] name[165,168] ([168,169] name[169,173] .[173,174] name[174,183] ([183,184] name[184,192] .[192,193] name[193,196] )[196,197] )[197,198] ;[198,199] const[200,205] name[206,210] =[211,212] {[213,214] name[215,221] :[221,222] num[223,224] ,[224,225] name[226,231] :[231,232] [[233,234] num[234,235] ,[235,236] num[237,238] ][238,239] }[240,241] ;[241,242] name[243,247] .[247,248] name[248,253] .[253,254] name[254,258] ([258,259] num[259,260] )[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,279] .[279,280] name[280,285] .[285,286] name[286,290] ([290,291] string[291,294|292,293]="," )[294,295] )[295,296] ;[296,297] const[298,303] name[304,310] =[311,312] {[313,314] name[315,318] :[318,319] {[320,321] name[322,327] :[327,328] num[329,330] }[331,332] ,[332,333] name[334,339] :[339,340] {[341,342] name[343,348] :[348,349] num[350,351] }[352,353] }[354,355] ;[355,356] name[357,364] .[364,365] name[365,368] ([368,369] name[369,375] .[375,376] name[376,379] .[379,380] name[380,385] ,[385,386] name[387,393] .[393,394] name[394,399] .[399,400] name[400,405] )[405,406] ;[406,407] const[408,413] name[414,424] =[425,426] {[427,428] name[429,432] :[432,433] {[434,435] name[436,441] :[441,442] num[443,444] }[445,446] }[447,448] ;[448,449] name[450,460] .[460,461] name[461,464] =[465,466] {[467,468] name[469,474] :[474,475] num[476,477] }[478,479] ;[479,480] name[481,488] .[488,489] name[489,492] ([492,493] name[493,503] .[503,504] name[504,507] .[507,508] name[508,513] )[513,514] ;[514,515] const[516,521] name[522,529] =[530,531] {[532,533] name[534,537] :[537,538] {[539,540] name[541,546] :[546,547] num[548,549] }[550,551] }[552,553] ;[553,554] name[555,565] .[565,566] name[566,573] =[574,575] name[576,583] ;[583,584] name[585,592] .[592,593] name[593,596] ([596,597] name[597,607] .[607,608] name[608,615] ==/!=/===/!==[616,619] name[620,627] ,[627,628] name[629,636] .[636,637] name[637,640] .[640,641] name[641,646] )[646,647] ;[647,648] const[649,654] name[655,662] =[663,664] {[665,666] name[668,674] :[674,675] name[676,683] .[683,684] name[684,687] ([687,688] string[688,696|689,695]="effect" )[696,697] ,[697,698] name[700,703] :[703,704] {[705,706] name[707,712] :[712,713] num[714,715] }[716,717] }[718,719] ;[719,720] name[721,728] .[728,729] name[729,732] ([732,733] name[733,737] .[737,738] name[738,747] ([747,748] name[748,755] .[755,756] name[756,759] )[759,760] )[760,761] ;[761,762] end=763
```

## parses: tree

```
Program[0,763] sourceType="module"
  body[0]: VariableDeclaration[0,74] kind="const"
    declarations: VariableDeclarator[6,73]
      id: Identifier[6,14] name="settings"
      init: ObjectExpression[17,73]
        properties[0]: Property[20,32] kind="init"
          key: Identifier[20,26] name="unused"
          value: Literal[28,32] value=true raw="true"
        properties[1]: Property[35,71] kind="init"
          key: Identifier[35,38] name="env"
          value: ObjectExpression[40,71]
            properties[0]: Property[42,54] kind="init"
              key: Identifier[42,47] name="FIRST"
              value: Literal[49,54] value="one" raw="\"one\""
            properties[1]: Property[56,69] kind="init"
              key: Identifier[56,62] name="SECOND"
              value: Literal[64,69] value="two" raw="\"two\""
  body[1]: ExpressionStatement[75,124]
    expression: CallExpression[75,123]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: CallExpression[87,122]
        callee: MemberExpression[87,117]
          object: CallExpression[87,112]
            callee: MemberExpression[87,98]
              object: Identifier[87,93] name="Object"
              property: Identifier[94,98] name="keys"
            arguments: MemberExpression[99,111]
              object: Identifier[99,107] name="settings"
              property: Identifier[108,111] name="env"
          property: Identifier[113,117] name="join"
        arguments: Literal[118,121] value="," raw="\",\""
  body[2]: ExpressionStatement[125,156]
    expression: AssignmentExpression[125,155] operator="="
      left: MemberExpression[125,143]
        object: MemberExpression[125,137]
          object: Identifier[125,133] name="settings"
          property: Identifier[134,137] name="env"
        property: Identifier[138,143] name="FIRST"
      right: Literal[146,155] value="changed" raw="\"changed\""
  body[3]: ExpressionStatement[157,199]
    expression: CallExpression[157,198]
      callee: MemberExpression[157,168]
        object: Identifier[157,164] name="console"
        property: Identifier[165,168] name="log"
      arguments: CallExpression[169,197]
        callee: MemberExpression[169,183]
          object: Identifier[169,173] name="JSON"
          property: Identifier[174,183] name="stringify"
        arguments: MemberExpression[184,196]
          object: Identifier[184,192] name="settings"
          property: Identifier[193,196] name="env"
  body[4]: VariableDeclaration[200,242] kind="const"
    declarations: VariableDeclarator[206,241]
      id: Identifier[206,210] name="data"
      init: ObjectExpression[213,241]
        properties[0]: Property[215,224] kind="init"
          key: Identifier[215,221] name="unused"
          value: Literal[223,224] value=1 raw="1"
        properties[1]: Property[226,239] kind="init"
          key: Identifier[226,231] name="items"
          value: ArrayExpression[233,239]
            elements[0]: Literal[234,235] value=1 raw="1"
            elements[1]: Literal[237,238] value=2 raw="2"
  body[5]: ExpressionStatement[243,262]
    expression: CallExpression[243,261]
      callee: MemberExpression[243,258]
        object: MemberExpression[243,253]
          object: Identifier[243,247] name="data"
          property: Identifier[248,253] name="items"
        property: Identifier[254,258] name="push"
      arguments: Literal[259,260] value=3 raw="3"
  body[6]: ExpressionStatement[263,297]
    expression: CallExpression[263,296]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments: CallExpression[275,295]
        callee: MemberExpression[275,290]
          object: MemberExpression[275,285]
            object: Identifier[275,279] name="data"
            property: Identifier[280,285] name="items"
          property: Identifier[286,290] name="join"
        arguments: Literal[291,294] value="," raw="\",\""
  body[7]: VariableDeclaration[298,356] kind="const"
    declarations: VariableDeclarator[304,355]
      id: Identifier[304,310] name="shared"
      init: ObjectExpression[313,355]
        properties[0]: Property[315,332] kind="init"
          key: Identifier[315,318] name="env"
          value: ObjectExpression[320,332]
            properties: Property[322,330] kind="init"
              key: Identifier[322,327] name="value"
              value: Literal[329,330] value=1 raw="1"
        properties[1]: Property[334,353] kind="init"
          key: Identifier[334,339] name="other"
          value: ObjectExpression[341,353]
            properties: Property[343,351] kind="init"
              key: Identifier[343,348] name="value"
              value: Literal[350,351] value=2 raw="2"
  body[8]: ExpressionStatement[357,407]
    expression: CallExpression[357,406]
      callee: MemberExpression[357,368]
        object: Identifier[357,364] name="console"
        property: Identifier[365,368] name="log"
      arguments[0]: MemberExpression[369,385]
        object: MemberExpression[369,379]
          object: Identifier[369,375] name="shared"
          property: Identifier[376,379] name="env"
        property: Identifier[380,385] name="value"
      arguments[1]: MemberExpression[387,405]
        object: MemberExpression[387,399]
          object: Identifier[387,393] name="shared"
          property: Identifier[394,399] name="other"
        property: Identifier[400,405] name="value"
  body[9]: VariableDeclaration[408,449] kind="const"
    declarations: VariableDeclarator[414,448]
      id: Identifier[414,424] name="reassigned"
      init: ObjectExpression[427,448]
        properties: Property[429,446] kind="init"
          key: Identifier[429,432] name="env"
          value: ObjectExpression[434,446]
            properties: Property[436,444] kind="init"
              key: Identifier[436,441] name="value"
              value: Literal[443,444] value=1 raw="1"
  body[10]: ExpressionStatement[450,480]
    expression: AssignmentExpression[450,479] operator="="
      left: MemberExpression[450,464]
        object: Identifier[450,460] name="reassigned"
        property: Identifier[461,464] name="env"
      right: ObjectExpression[467,479]
        properties: Property[469,477] kind="init"
          key: Identifier[469,474] name="value"
          value: Literal[476,477] value=2 raw="2"
  body[11]: ExpressionStatement[481,515]
    expression: CallExpression[481,514]
      callee: MemberExpression[481,492]
        object: Identifier[481,488] name="console"
        property: Identifier[489,492] name="log"
      arguments: MemberExpression[493,513]
        object: MemberExpression[493,507]
          object: Identifier[493,503] name="reassigned"
          property: Identifier[504,507] name="env"
        property: Identifier[508,513] name="value"
  body[12]: VariableDeclaration[516,554] kind="const"
    declarations: VariableDeclarator[522,553]
      id: Identifier[522,529] name="escaped"
      init: ObjectExpression[532,553]
        properties: Property[534,551] kind="init"
          key: Identifier[534,537] name="env"
          value: ObjectExpression[539,551]
            properties: Property[541,549] kind="init"
              key: Identifier[541,546] name="value"
              value: Literal[548,549] value=1 raw="1"
  body[13]: ExpressionStatement[555,584]
    expression: AssignmentExpression[555,583] operator="="
      left: MemberExpression[555,573]
        object: Identifier[555,565] name="globalThis"
        property: Identifier[566,573] name="escaped"
      right: Identifier[576,583] name="escaped"
  body[14]: ExpressionStatement[585,648]
    expression: CallExpression[585,647]
      callee: MemberExpression[585,596]
        object: Identifier[585,592] name="console"
        property: Identifier[593,596] name="log"
      arguments[0]: BinaryExpression[597,627] operator="==="
        left: MemberExpression[597,615]
          object: Identifier[597,607] name="globalThis"
          property: Identifier[608,615] name="escaped"
        right: Identifier[620,627] name="escaped"
      arguments[1]: MemberExpression[629,646]
        object: MemberExpression[629,640]
          object: Identifier[629,636] name="escaped"
          property: Identifier[637,640] name="env"
        property: Identifier[641,646] name="value"
  body[15]: VariableDeclaration[649,720] kind="const"
    declarations: VariableDeclarator[655,719]
      id: Identifier[655,662] name="effects"
      init: ObjectExpression[665,719]
        properties[0]: Property[668,697] kind="init"
          key: Identifier[668,674] name="unused"
          value: CallExpression[676,697]
            callee: MemberExpression[676,687]
              object: Identifier[676,683] name="console"
              property: Identifier[684,687] name="log"
            arguments: Literal[688,696] value="effect" raw="\"effect\""
        properties[1]: Property[700,717] kind="init"
          key: Identifier[700,703] name="env"
          value: ObjectExpression[705,717]
            properties: Property[707,715] kind="init"
              key: Identifier[707,712] name="value"
              value: Literal[714,715] value=1 raw="1"
  body[16]: ExpressionStatement[721,762]
    expression: CallExpression[721,761]
      callee: MemberExpression[721,732]
        object: Identifier[721,728] name="console"
        property: Identifier[729,732] name="log"
      arguments: CallExpression[733,760]
        callee: MemberExpression[733,747]
          object: Identifier[733,737] name="JSON"
          property: Identifier[738,747] name="stringify"
        arguments: MemberExpression[748,759]
          object: Identifier[748,755] name="effects"
          property: Identifier[756,759] name="env"
```

## prints {"mode":"beautify"}: code

```
const settings = { unused: true, env: { FIRST: "one", SECOND: "two" } };
console.log(Object.keys(settings.env).join(","));
settings.env.FIRST = "changed";
console.log(JSON.stringify(settings.env));
const data = { unused: 1, items: [1, 2] };
data.items.push(3);
console.log(data.items.join(","));
const shared = { env: { value: 1 }, other: { value: 2 } };
console.log(shared.env.value, shared.other.value);
const reassigned = { env: { value: 1 } };
reassigned.env = { value: 2 };
console.log(reassigned.env.value);
const escaped = { env: { value: 1 } };
globalThis.escaped = escaped;
console.log(globalThis.escaped === escaped, escaped.env.value);
const effects = { unused: console.log("effect"), env: { value: 1 } };
console.log(JSON.stringify(effects.env));
```

## prints {"mode":"minify"}: code

```
const settings={unused:true,env:{FIRST:"one",SECOND:"two"}};console.log(Object.keys(settings.env).join(","));settings.env.FIRST="changed";console.log(JSON.stringify(settings.env));const data={unused:1,items:[1,2]};data.items.push(3);console.log(data.items.join(","));const shared={env:{value:1},other:{value:2}};console.log(shared.env.value,shared.other.value);const reassigned={env:{value:1}};reassigned.env={value:2};console.log(reassigned.env.value);const escaped={env:{value:1}};globalThis.escaped=escaped;console.log(globalThis.escaped===escaped,escaped.env.value);const effects={unused:console.log("effect"),env:{value:1}};console.log(JSON.stringify(effects.env));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let settings={FIRST:"one",SECOND:"two"};console.log(Object.keys(settings).join(",")),settings.FIRST="changed",console.log(JSON.stringify(settings));let data=[1,2];data.push(3),console.log(data.join(",")),console.log(1,2);let reassigned={env:{value:1}};reassigned.env={value:2},console.log(reassigned.env.value);let escaped={env:{value:1}};globalThis.escaped=escaped,console.log(globalThis.escaped===escaped,escaped.env.value);let effects={unused:console.log("effect"),env:{value:1}};console.log(JSON.stringify(effects.env));
```

## prints {"mode":"copy"}: code

```
const settings = {
	unused: true,
	env: { FIRST: "one", SECOND: "two" }
};
console.log(Object.keys(settings.env).join(","));
settings.env.FIRST = "changed";
console.log(JSON.stringify(settings.env));
const data = { unused: 1, items: [1, 2] };
data.items.push(3);
console.log(data.items.join(","));
const shared = { env: { value: 1 }, other: { value: 2 } };
console.log(shared.env.value, shared.other.value);
const reassigned = { env: { value: 1 } };
reassigned.env = { value: 2 };
console.log(reassigned.env.value);
const escaped = { env: { value: 1 } };
globalThis.escaped = escaped;
console.log(globalThis.escaped === escaped, escaped.env.value);
const effects = {
	unused: console.log("effect"),
	env: { value: 1 }
};
console.log(JSON.stringify(effects.env));

```
