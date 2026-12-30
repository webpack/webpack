## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] [[20,21] name[26,29] ,[29,30] name[35,43] ,[43,44] name[49,55] .[55,56] name[56,59] ,[59,60] name[65,71] .[71,72] name[72,89] ,[89,90] name[95,101] .[101,102] name[102,119] ,[119,120] num[125,126] /[127,128] num[129,130] ,[130,131] num[136,137] /[138,139] num[140,141] ,[141,142] +/-[147,148] num[148,149] /[150,151] num[152,153] ,[153,154] num[159,160] /[161,162] +/-[163,164] num[164,165] ,[165,166] name[171,179] /[180,181] name[182,190] ,[190,191] num[196,197] %[198,199] num[200,201] ,[201,202] ][203,204] ;[204,205] name[207,217] .[217,218] name[218,224] =[225,226] !/~[227,228] name[228,231] ;[231,232] if[233,235] ([236,237] name[237,240] )[240,241] {[242,243] name[248,258] .[258,259] name[259,268] =[269,270] string[271,279|272,278]="truthy" ;[279,280] }[281,282] else[283,287] {[288,289] name[294,304] .[304,305] name[305,314] =[315,316] string[317,324|318,323]="falsy" ;[324,325] }[326,327] name[328,338] .[338,339] name[339,353] =[354,355] name[356,359] +/-[360,361] num[362,363] ?[364,365] string[366,374|367,373]="truthy" :[375,376] string[377,384|378,383]="falsy" ;[384,385] name[386,396] .[396,397] name[397,408] =[409,410] name[411,419] /[420,421] name[422,430] ?[431,432] string[433,441|434,440]="truthy" :[442,443] string[444,451|445,450]="falsy" ;[451,452] name[453,463] .[463,464] name[464,470] =[471,472] [[473,474] name[474,482] ,[482,483] string[484,486|485,485]="" +/-[487,488] name[489,499] .[499,500] name[500,505] ][505,506] .[506,507] name[507,511] ([511,512] string[512,514|513,513]="" )[514,515] ;[515,516] switch[518,524] ([525,526] num[526,527] /[528,529] num[530,531] )[531,532] {[533,534] case[539,543] num[544,545] /[546,547] num[548,549] :[549,550] name[559,569] .[569,570] name[570,577] =[578,579] true[580,584] ;[584,585] break[594,599] ;[599,600] default[605,612] :[612,613] name[622,632] .[632,633] name[633,640] =[641,642] false[643,648] ;[648,649] }[650,651] end=652
```

## parses: tree

```
Program[0,652] sourceType="module"
  body[0]: ExpressionStatement[0,205]
    expression: AssignmentExpression[0,204] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="values"
      right: ArrayExpression[20,204]
        elements[0]: Identifier[26,29] name="NaN"
        elements[1]: Identifier[35,43] name="Infinity"
        elements[2]: MemberExpression[49,59]
          object: Identifier[49,55] name="Number"
          property: Identifier[56,59] name="NaN"
        elements[3]: MemberExpression[65,89]
          object: Identifier[65,71] name="Number"
          property: Identifier[72,89] name="POSITIVE_INFINITY"
        elements[4]: MemberExpression[95,119]
          object: Identifier[95,101] name="Number"
          property: Identifier[102,119] name="NEGATIVE_INFINITY"
        elements[5]: BinaryExpression[125,130] operator="/"
          left: Literal[125,126] value=0 raw="0"
          right: Literal[129,130] value=0 raw="0"
        elements[6]: BinaryExpression[136,141] operator="/"
          left: Literal[136,137] value=1 raw="1"
          right: Literal[140,141] value=0 raw="0"
        elements[7]: BinaryExpression[147,153] operator="/"
          left: UnaryExpression[147,149] prefix operator="-"
            argument: Literal[148,149] value=1 raw="1"
          right: Literal[152,153] value=0 raw="0"
        elements[8]: BinaryExpression[159,165] operator="/"
          left: Literal[159,160] value=1 raw="1"
          right: UnaryExpression[163,165] prefix operator="-"
            argument: Literal[164,165] value=0 raw="0"
        elements[9]: BinaryExpression[171,190] operator="/"
          left: Identifier[171,179] name="Infinity"
          right: Identifier[182,190] name="Infinity"
        elements[10]: BinaryExpression[196,201] operator="%"
          left: Literal[196,197] value=1 raw="1"
          right: Literal[200,201] value=0 raw="0"
  body[1]: ExpressionStatement[207,232]
    expression: AssignmentExpression[207,231] operator="="
      left: MemberExpression[207,224]
        object: Identifier[207,217] name="globalThis"
        property: Identifier[218,224] name="notNaN"
      right: UnaryExpression[227,231] prefix operator="!"
        argument: Identifier[228,231] name="NaN"
  body[2]: IfStatement[233,327]
    test: Identifier[237,240] name="NaN"
    consequent: BlockStatement[242,282]
      body: ExpressionStatement[248,280]
        expression: AssignmentExpression[248,279] operator="="
          left: MemberExpression[248,268]
            object: Identifier[248,258] name="globalThis"
            property: Identifier[259,268] name="directNaN"
          right: Literal[271,279] value="truthy" raw="\"truthy\""
    alternate: BlockStatement[288,327]
      body: ExpressionStatement[294,325]
        expression: AssignmentExpression[294,324] operator="="
          left: MemberExpression[294,314]
            object: Identifier[294,304] name="globalThis"
            property: Identifier[305,314] name="directNaN"
          right: Literal[317,324] value="falsy" raw="\"falsy\""
  body[3]: ExpressionStatement[328,385]
    expression: AssignmentExpression[328,384] operator="="
      left: MemberExpression[328,353]
        object: Identifier[328,338] name="globalThis"
        property: Identifier[339,353] name="nanSubtraction"
      right: ConditionalExpression[356,384]
        test: BinaryExpression[356,363] operator="-"
          left: Identifier[356,359] name="NaN"
          right: Literal[362,363] value=1 raw="1"
        consequent: Literal[366,374] value="truthy" raw="\"truthy\""
        alternate: Literal[377,384] value="falsy" raw="\"falsy\""
  body[4]: ExpressionStatement[386,452]
    expression: AssignmentExpression[386,451] operator="="
      left: MemberExpression[386,408]
        object: Identifier[386,396] name="globalThis"
        property: Identifier[397,408] name="nanDivision"
      right: ConditionalExpression[411,451]
        test: BinaryExpression[411,430] operator="/"
          left: Identifier[411,419] name="Infinity"
          right: Identifier[422,430] name="Infinity"
        consequent: Literal[433,441] value="truthy" raw="\"truthy\""
        alternate: Literal[444,451] value="falsy" raw="\"falsy\""
  body[5]: ExpressionStatement[453,516]
    expression: AssignmentExpression[453,515] operator="="
      left: MemberExpression[453,470]
        object: Identifier[453,463] name="globalThis"
        property: Identifier[464,470] name="joined"
      right: CallExpression[473,515]
        callee: MemberExpression[473,511]
          object: ArrayExpression[473,506]
            elements[0]: Identifier[474,482] name="Infinity"
            elements[1]: BinaryExpression[484,505] operator="+"
              left: Literal[484,486] raw="\"\""
              right: MemberExpression[489,505]
                object: Identifier[489,499] name="globalThis"
                property: Identifier[500,505] name="value"
          property: Identifier[507,511] name="join"
        arguments: Literal[512,514] raw="\"\""
  body[6]: SwitchStatement[518,651]
    discriminant: BinaryExpression[526,531] operator="/"
      left: Literal[526,527] value=1 raw="1"
      right: Literal[530,531] value=0 raw="0"
    cases[0]: SwitchCase[539,600]
      test: BinaryExpression[544,549] operator="/"
        left: Literal[544,545] value=1 raw="1"
        right: Literal[548,549] value=0 raw="0"
      consequent[0]: ExpressionStatement[559,585]
        expression: AssignmentExpression[559,584] operator="="
          left: MemberExpression[559,577]
            object: Identifier[559,569] name="globalThis"
            property: Identifier[570,577] name="matched"
          right: Literal[580,584] value=true raw="true"
      consequent[1]: BreakStatement[594,600]
    cases[1]: SwitchCase[605,649]
      consequent: ExpressionStatement[622,649]
        expression: AssignmentExpression[622,648] operator="="
          left: MemberExpression[622,640]
            object: Identifier[622,632] name="globalThis"
            property: Identifier[633,640] name="matched"
          right: Literal[643,648] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
globalThis.values = [
  NaN,
  Infinity,
  Number.NaN,
  Number.POSITIVE_INFINITY,
  Number.NEGATIVE_INFINITY,
  0 / 0,
  1 / 0,
  -1 / 0,
  1 / -0,
  Infinity / Infinity,
  1 % 0
];

globalThis.notNaN = !NaN;
if (NaN) {
  globalThis.directNaN = "truthy";
} else {
  globalThis.directNaN = "falsy";
}
globalThis.nanSubtraction = NaN - 1 ? "truthy" : "falsy";
globalThis.nanDivision = Infinity / Infinity ? "truthy" : "falsy";
globalThis.joined = [Infinity, "" + globalThis.value].join("");

switch (1 / 0) {
  case 1 / 0:
    globalThis.matched = true;
    break;
  default:
    globalThis.matched = false;
}
```

## prints {"mode":"minify"}: code

```
globalThis.values=[NaN,Infinity,Number.NaN,Number.POSITIVE_INFINITY,Number.NEGATIVE_INFINITY,0/0,1/0,-1/0,1/-0,Infinity/Infinity,1%0];globalThis.notNaN=!NaN;if(NaN){globalThis.directNaN="truthy"}else{globalThis.directNaN="falsy"}globalThis.nanSubtraction=NaN-1?"truthy":"falsy";globalThis.nanDivision=Infinity/Infinity?"truthy":"falsy";globalThis.joined=[Infinity,""+globalThis.value].join("");switch(1/0){case 1/0:globalThis.matched=true;break;default:globalThis.matched=false}
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":2},"mangle":false}: code

```
globalThis.values=[0/0,1/0,0/0,1/0,-1/0,0/0,1/0,-1/0,-1/0,0/0,0/0],globalThis.notNaN=!0,globalThis.directNaN="falsy",globalThis.nanSubtraction="falsy",globalThis.nanDivision="falsy",globalThis.joined="Infinity"+globalThis.value,globalThis.matched=!0;
```

## prints {"mode":"copy"}: code

```
globalThis.values = [
    NaN,
    Infinity,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    0 / 0,
    1 / 0,
    -1 / 0,
    1 / -0,
    Infinity / Infinity,
    1 % 0,
];

globalThis.notNaN = !NaN;
if (NaN) {
    globalThis.directNaN = "truthy";
} else {
    globalThis.directNaN = "falsy";
}
globalThis.nanSubtraction = NaN - 1 ? "truthy" : "falsy";
globalThis.nanDivision = Infinity / Infinity ? "truthy" : "falsy";
globalThis.joined = [Infinity, "" + globalThis.value].join("");

switch (1 / 0) {
    case 1 / 0:
        globalThis.matched = true;
        break;
    default:
        globalThis.matched = false;
}

```
