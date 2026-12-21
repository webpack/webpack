## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] return[28,34] typeof[35,41] name[42,48] .[48,49] name[49,54] </>/<=/>=[55,56] string[57,60|58,59]="u" ;[60,61] }[62,63] function[64,72] name[73,80] ([80,81] name[81,87] )[87,88] {[89,90] return[92,98] typeof[99,105] name[106,112] .[112,113] name[113,118] </>/<=/>=[119,120] string[121,124|122,123]="u" ;[124,125] }[126,127] function[128,136] name[137,144] ([144,145] name[145,151] )[151,152] {[153,154] return[156,162] [[163,164] string[164,167|165,166]="u" </>/<=/>=[168,169] typeof[170,176] name[177,183] .[183,184] name[184,189] ,[189,190] string[191,194|192,193]="u" </>/<=/>=[195,196] typeof[197,203] name[204,210] .[210,211] name[211,216] ][216,217] ;[217,218] }[219,220] function[221,229] name[230,236] ([236,237] name[237,242] )[242,243] {[244,245] return[247,253] typeof[254,260] name[261,266] </>/<=/>=[267,268] string[269,272|270,271]="u" &&[273,275] name[276,281] ==/!=/===/!==[282,285] null[286,290] ;[290,291] }[292,293] function[294,302] name[303,313] ([313,314] )[314,315] {[316,317] return[319,325] [[326,327] typeof[327,333] name[334,353] </>/<=/>=[354,355] string[356,359|357,358]="u" ,[359,360] string[361,364|362,363]="u" </>/<=/>=[365,366] typeof[367,373] name[374,393] ][393,394] ;[394,395] }[396,397] var[398,401] name[402,409] =[410,411] [[412,413] {[413,414] }[414,415] ,[415,416] {[417,418] name[419,424] :[424,425] name[426,435] }[436,437] ,[437,438] {[439,440] name[441,446] :[446,447] null[448,452] }[453,454] ,[454,455] {[456,457] name[458,463] :[463,464] num[465,466] }[467,468] ][468,469] ;[469,470] name[471,478] .[478,479] name[479,482] ([482,483] name[485,492] .[492,493] name[493,496] ([496,497] name[497,504] )[504,505] ,[505,506] name[508,515] .[515,516] name[516,519] ([519,520] name[520,527] )[527,528] ,[528,529] name[531,538] .[538,539] name[539,542] ([542,543] name[543,550] )[550,551] ,[551,552] [[554,555] name[555,564] ,[564,565] null[566,570] ,[570,571] num[572,573] ][573,574] .[574,575] name[575,578] ([578,579] name[579,585] )[585,586] ,[586,587] name[589,599] ([599,600] )[600,601] )[602,603] ;[603,604] end=605
```

## parses: tree

```
Program[0,605] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,16] name="missing"
    params: Identifier[17,23] name="holder"
    body: BlockStatement[25,63]
      body: ReturnStatement[28,61]
        argument: BinaryExpression[35,60] operator=">"
          left: UnaryExpression[35,54] prefix operator="typeof"
            argument: MemberExpression[42,54]
              object: Identifier[42,48] name="holder"
              property: Identifier[49,54] name="value"
          right: Literal[57,60] value="u" raw="\"u\""
  body[1]: FunctionDeclaration[64,127]
    id: Identifier[73,80] name="present"
    params: Identifier[81,87] name="holder"
    body: BlockStatement[89,127]
      body: ReturnStatement[92,125]
        argument: BinaryExpression[99,124] operator="<"
          left: UnaryExpression[99,118] prefix operator="typeof"
            argument: MemberExpression[106,118]
              object: Identifier[106,112] name="holder"
              property: Identifier[113,118] name="value"
          right: Literal[121,124] value="u" raw="\"u\""
  body[2]: FunctionDeclaration[128,220]
    id: Identifier[137,144] name="swapped"
    params: Identifier[145,151] name="holder"
    body: BlockStatement[153,220]
      body: ReturnStatement[156,218]
        argument: ArrayExpression[163,217]
          elements[0]: BinaryExpression[164,189] operator="<"
            left: Literal[164,167] value="u" raw="\"u\""
            right: UnaryExpression[170,189] prefix operator="typeof"
              argument: MemberExpression[177,189]
                object: Identifier[177,183] name="holder"
                property: Identifier[184,189] name="value"
          elements[1]: BinaryExpression[191,216] operator=">"
            left: Literal[191,194] value="u" raw="\"u\""
            right: UnaryExpression[197,216] prefix operator="typeof"
              argument: MemberExpression[204,216]
                object: Identifier[204,210] name="holder"
                property: Identifier[211,216] name="value"
  body[3]: FunctionDeclaration[221,293]
    id: Identifier[230,236] name="paired"
    params: Identifier[237,242] name="value"
    body: BlockStatement[244,293]
      body: ReturnStatement[247,291]
        argument: LogicalExpression[254,290] operator="&&"
          left: BinaryExpression[254,272] operator="<"
            left: UnaryExpression[254,266] prefix operator="typeof"
              argument: Identifier[261,266] name="value"
            right: Literal[269,272] value="u" raw="\"u\""
          right: BinaryExpression[276,290] operator="!=="
            left: Identifier[276,281] name="value"
            right: Literal[286,290] raw="null"
  body[4]: FunctionDeclaration[294,397]
    id: Identifier[303,313] name="undeclared"
    body: BlockStatement[316,397]
      body: ReturnStatement[319,395]
        argument: ArrayExpression[326,394]
          elements[0]: BinaryExpression[327,359] operator=">"
            left: UnaryExpression[327,353] prefix operator="typeof"
              argument: Identifier[334,353] name="notDeclaredAnywhere"
            right: Literal[356,359] value="u" raw="\"u\""
          elements[1]: BinaryExpression[361,393] operator=">"
            left: Literal[361,364] value="u" raw="\"u\""
            right: UnaryExpression[367,393] prefix operator="typeof"
              argument: Identifier[374,393] name="notDeclaredAnywhere"
  body[5]: VariableDeclaration[398,470] kind="var"
    declarations: VariableDeclarator[402,469]
      id: Identifier[402,409] name="holders"
      init: ArrayExpression[412,469]
        elements[0]: ObjectExpression[413,415]
        elements[1]: ObjectExpression[417,437]
          properties: Property[419,435] kind="init"
            key: Identifier[419,424] name="value"
            value: Identifier[426,435] name="undefined"
        elements[2]: ObjectExpression[439,454]
          properties: Property[441,452] kind="init"
            key: Identifier[441,446] name="value"
            value: Literal[448,452] raw="null"
        elements[3]: ObjectExpression[456,468]
          properties: Property[458,466] kind="init"
            key: Identifier[458,463] name="value"
            value: Literal[465,466] value=0 raw="0"
  body[6]: ExpressionStatement[471,604]
    expression: CallExpression[471,603]
      callee: MemberExpression[471,482]
        object: Identifier[471,478] name="console"
        property: Identifier[479,482] name="log"
      arguments[0]: CallExpression[485,505]
        callee: MemberExpression[485,496]
          object: Identifier[485,492] name="holders"
          property: Identifier[493,496] name="map"
        arguments: Identifier[497,504] name="missing"
      arguments[1]: CallExpression[508,528]
        callee: MemberExpression[508,519]
          object: Identifier[508,515] name="holders"
          property: Identifier[516,519] name="map"
        arguments: Identifier[520,527] name="present"
      arguments[2]: CallExpression[531,551]
        callee: MemberExpression[531,542]
          object: Identifier[531,538] name="holders"
          property: Identifier[539,542] name="map"
        arguments: Identifier[543,550] name="swapped"
      arguments[3]: CallExpression[554,586]
        callee: MemberExpression[554,578]
          object: ArrayExpression[554,574]
            elements[0]: Identifier[555,564] name="undefined"
            elements[1]: Literal[566,570] raw="null"
            elements[2]: Literal[572,573] value=0 raw="0"
          property: Identifier[575,578] name="map"
        arguments: Identifier[579,585] name="paired"
      arguments[4]: CallExpression[589,601]
        callee: Identifier[589,599] name="undeclared"
```

## prints {"mode":"beautify"}: code

```
function missing(holder) {
  return typeof holder.value > "u";
}
function present(holder) {
  return typeof holder.value < "u";
}
function swapped(holder) {
  return ["u" < typeof holder.value, "u" > typeof holder.value];
}
function paired(value) {
  return typeof value < "u" && value !== null;
}
function undeclared() {
  return [typeof notDeclaredAnywhere > "u", "u" > typeof notDeclaredAnywhere];
}
var holders = [{}, { value: undefined }, { value: null }, { value: 0 }];
console.log(
  holders.map(missing),
  holders.map(present),
  holders.map(swapped),
  [undefined, null, 0].map(paired),
  undeclared()
);
```

## prints {"mode":"minify"}: code

```
function missing(holder){return typeof holder.value>"u"}function present(holder){return typeof holder.value<"u"}function swapped(holder){return["u"<typeof holder.value,"u">typeof holder.value]}function paired(value){return typeof value<"u"&&value!==null}function undeclared(){return[typeof notDeclaredAnywhere>"u","u">typeof notDeclaredAnywhere]}var holders=[{},{value:undefined},{value:null},{value:0}];console.log(holders.map(missing),holders.map(present),holders.map(swapped),[undefined,null,0].map(paired),undeclared());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function missing(holder){return typeof holder.value>"u"}function present(holder){return typeof holder.value<"u"}function swapped(holder){return[typeof holder.value>"u",typeof holder.value<"u"]}function paired(value){return typeof value<"u"&&value!==null}function undeclared(){return[typeof notDeclaredAnywhere>"u",typeof notDeclaredAnywhere<"u"]}var holders=[{},{value:void 0},{value:null},{value:0}];console.log(holders.map(missing),holders.map(present),holders.map(swapped),[void 0,null,0].map(paired),undeclared());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function missing(e){return typeof e.value>"u"}function present(e){return typeof e.value<"u"}function swapped(e){return[typeof e.value>"u",typeof e.value<"u"]}function paired(e){return typeof e<"u"&&e!==null}function undeclared(){return[typeof notDeclaredAnywhere>"u",typeof notDeclaredAnywhere<"u"]}var holders=[{},{value:void 0},{value:null},{value:0}];console.log(holders.map(missing),holders.map(present),holders.map(swapped),[void 0,null,0].map(paired),undeclared());
```

## prints {"mode":"copy"}: code

```
function missing(holder) {
	return typeof holder.value > "u";
}
function present(holder) {
	return typeof holder.value < "u";
}
function swapped(holder) {
	return ["u" < typeof holder.value, "u" > typeof holder.value];
}
function paired(value) {
	return typeof value < "u" && value !== null;
}
function undeclared() {
	return [typeof notDeclaredAnywhere > "u", "u" > typeof notDeclaredAnywhere];
}
var holders = [{}, { value: undefined }, { value: null }, { value: 0 }];
console.log(
	holders.map(missing),
	holders.map(present),
	holders.map(swapped),
	[undefined, null, 0].map(paired),
	undeclared()
);

```
