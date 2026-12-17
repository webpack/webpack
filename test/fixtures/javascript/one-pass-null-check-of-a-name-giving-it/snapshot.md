## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] return[27,33] name[34,39] ==/!=/===/!==[40,42] null[43,47] &&[48,50] name[51,56] ;[56,57] }[58,59] function[60,68] name[69,76] ([76,77] name[77,82] )[82,83] {[84,85] return[87,93] name[94,99] ==/!=/===/!==[100,102] null[103,107] ||[108,110] name[111,116] ;[116,117] }[118,119] function[120,128] name[129,136] ([136,137] name[137,142] )[142,143] {[144,145] return[147,153] name[154,159] ==/!=/===/!==[160,163] null[164,168] &&[169,171] name[172,177] ==/!=/===/!==[178,181] name[182,191] ?[192,193] name[194,199] :[200,201] false[202,207] ;[207,208] }[209,210] function[211,219] name[220,226] ([226,227] name[227,232] )[232,233] {[234,235] return[237,243] null[244,248] ==/!=/===/!==[249,252] name[253,258] &&[259,261] name[262,271] ==/!=/===/!==[272,275] name[276,281] &&[282,284] name[285,290] ;[290,291] }[292,293] function[294,302] name[303,309] ([309,310] name[310,315] ,[315,316] name[317,322] )[322,323] {[324,325] return[327,333] name[334,339] ||[340,342] ([343,344] name[344,349] ==/!=/===/!==[350,352] null[353,357] &&[358,360] name[361,366] )[366,367] ;[367,368] }[369,370] function[371,379] name[380,386] ([386,387] name[387,392] )[392,393] {[394,395] return[397,403] ([404,405] name[405,410] ==/!=/===/!==[411,413] null[414,418] &&[419,421] name[422,427] )[427,428] ?[429,430] string[431,436|432,435]="yes" :[437,438] string[439,443|440,442]="no" ;[443,444] }[445,446] var[447,450] name[451,457] =[458,459] [[460,461] null[461,465] ,[465,466] name[467,476] ,[476,477] num[478,479] ,[479,480] string[481,483|482,482]="" ,[483,484] string[485,490|486,489]="set" ,[490,491] num[492,493] ][493,494] ;[494,495] name[496,503] .[503,504] name[504,507] ([507,508] name[510,516] .[516,517] name[517,520] ([520,521] name[521,528] )[528,529] ,[529,530] name[532,538] .[538,539] name[539,542] ([542,543] name[543,550] )[550,551] ,[551,552] name[554,560] .[560,561] name[561,564] ([564,565] name[565,572] )[572,573] ,[573,574] name[576,582] .[582,583] name[583,586] ([586,587] name[587,593] )[593,594] ,[594,595] name[597,603] .[603,604] name[604,607] ([607,608] ([608,609] name[609,614] )[614,615] =>[616,618] name[619,625] ([625,626] name[626,631] ,[631,632] num[633,634] )[634,635] )[635,636] ,[636,637] name[639,645] .[645,646] name[646,649] ([649,650] name[650,656] )[656,657] )[658,659] ;[659,660] end=661
```

## parses: tree

```
Program[0,661] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,16] name="defined"
    params: Identifier[17,22] name="value"
    body: BlockStatement[24,59]
      body: ReturnStatement[27,57]
        argument: LogicalExpression[34,56] operator="&&"
          left: BinaryExpression[34,47] operator="!="
            left: Identifier[34,39] name="value"
            right: Literal[43,47] raw="null"
          right: Identifier[51,56] name="value"
  body[1]: FunctionDeclaration[60,119]
    id: Identifier[69,76] name="missing"
    params: Identifier[77,82] name="value"
    body: BlockStatement[84,119]
      body: ReturnStatement[87,117]
        argument: LogicalExpression[94,116] operator="||"
          left: BinaryExpression[94,107] operator="=="
            left: Identifier[94,99] name="value"
            right: Literal[103,107] raw="null"
          right: Identifier[111,116] name="value"
  body[2]: FunctionDeclaration[120,210]
    id: Identifier[129,136] name="written"
    params: Identifier[137,142] name="value"
    body: BlockStatement[144,210]
      body: ReturnStatement[147,208]
        argument: ConditionalExpression[154,207]
          test: LogicalExpression[154,191] operator="&&"
            left: BinaryExpression[154,168] operator="!=="
              left: Identifier[154,159] name="value"
              right: Literal[164,168] raw="null"
            right: BinaryExpression[172,191] operator="!=="
              left: Identifier[172,177] name="value"
              right: Identifier[182,191] name="undefined"
          consequent: Identifier[194,199] name="value"
          alternate: Literal[202,207] value=false raw="false"
  body[3]: FunctionDeclaration[211,293]
    id: Identifier[220,226] name="strict"
    params: Identifier[227,232] name="value"
    body: BlockStatement[234,293]
      body: ReturnStatement[237,291]
        argument: LogicalExpression[244,290] operator="&&"
          left: LogicalExpression[244,281] operator="&&"
            left: BinaryExpression[244,258] operator="!=="
              left: Literal[244,248] raw="null"
              right: Identifier[253,258] name="value"
            right: BinaryExpression[262,281] operator="!=="
              left: Identifier[262,271] name="undefined"
              right: Identifier[276,281] name="value"
          right: Identifier[285,290] name="value"
  body[4]: FunctionDeclaration[294,370]
    id: Identifier[303,309] name="nested"
    params[0]: Identifier[310,315] name="value"
    params[1]: Identifier[317,322] name="other"
    body: BlockStatement[324,370]
      body: ReturnStatement[327,368]
        argument: LogicalExpression[334,367] operator="||"
          left: Identifier[334,339] name="other"
          right: LogicalExpression[344,366] operator="&&"
            left: BinaryExpression[344,357] operator="!="
              left: Identifier[344,349] name="value"
              right: Literal[353,357] raw="null"
            right: Identifier[361,366] name="value"
  body[5]: FunctionDeclaration[371,446]
    id: Identifier[380,386] name="tested"
    params: Identifier[387,392] name="value"
    body: BlockStatement[394,446]
      body: ReturnStatement[397,444]
        argument: ConditionalExpression[404,443]
          test: LogicalExpression[405,427] operator="&&"
            left: BinaryExpression[405,418] operator="!="
              left: Identifier[405,410] name="value"
              right: Literal[414,418] raw="null"
            right: Identifier[422,427] name="value"
          consequent: Literal[431,436] value="yes" raw="\"yes\""
          alternate: Literal[439,443] value="no" raw="\"no\""
  body[6]: VariableDeclaration[447,495] kind="var"
    declarations: VariableDeclarator[451,494]
      id: Identifier[451,457] name="values"
      init: ArrayExpression[460,494]
        elements[0]: Literal[461,465] raw="null"
        elements[1]: Identifier[467,476] name="undefined"
        elements[2]: Literal[478,479] value=0 raw="0"
        elements[3]: Literal[481,483] raw="\"\""
        elements[4]: Literal[485,490] value="set" raw="\"set\""
        elements[5]: Literal[492,493] value=2 raw="2"
  body[7]: ExpressionStatement[496,660]
    expression: CallExpression[496,659]
      callee: MemberExpression[496,507]
        object: Identifier[496,503] name="console"
        property: Identifier[504,507] name="log"
      arguments[0]: CallExpression[510,529]
        callee: MemberExpression[510,520]
          object: Identifier[510,516] name="values"
          property: Identifier[517,520] name="map"
        arguments: Identifier[521,528] name="defined"
      arguments[1]: CallExpression[532,551]
        callee: MemberExpression[532,542]
          object: Identifier[532,538] name="values"
          property: Identifier[539,542] name="map"
        arguments: Identifier[543,550] name="missing"
      arguments[2]: CallExpression[554,573]
        callee: MemberExpression[554,564]
          object: Identifier[554,560] name="values"
          property: Identifier[561,564] name="map"
        arguments: Identifier[565,572] name="written"
      arguments[3]: CallExpression[576,594]
        callee: MemberExpression[576,586]
          object: Identifier[576,582] name="values"
          property: Identifier[583,586] name="map"
        arguments: Identifier[587,593] name="strict"
      arguments[4]: CallExpression[597,636]
        callee: MemberExpression[597,607]
          object: Identifier[597,603] name="values"
          property: Identifier[604,607] name="map"
        arguments: ArrowFunctionExpression[608,635] expression
          params: Identifier[609,614] name="value"
          body: CallExpression[619,635]
            callee: Identifier[619,625] name="nested"
            arguments[0]: Identifier[626,631] name="value"
            arguments[1]: Literal[633,634] value=0 raw="0"
      arguments[5]: CallExpression[639,657]
        callee: MemberExpression[639,649]
          object: Identifier[639,645] name="values"
          property: Identifier[646,649] name="map"
        arguments: Identifier[650,656] name="tested"
```

## prints {"mode":"beautify"}: code

```
function defined(value) {
  return value != null && value;
}
function missing(value) {
  return value == null || value;
}
function written(value) {
  return value !== null && value !== undefined ? value : false;
}
function strict(value) {
  return null !== value && undefined !== value && value;
}
function nested(value, other) {
  return other || value != null && value;
}
function tested(value) {
  return value != null && value ? "yes" : "no";
}
var values = [null, undefined, 0, "", "set", 2];
console.log(
  values.map(defined),
  values.map(missing),
  values.map(written),
  values.map(strict),
  values.map((value) => nested(value, 0)),
  values.map(tested)
);
```

## prints {"mode":"minify"}: code

```
function defined(value){return value!=null&&value}function missing(value){return value==null||value}function written(value){return value!==null&&value!==undefined?value:false}function strict(value){return null!==value&&undefined!==value&&value}function nested(value,other){return other||value!=null&&value}function tested(value){return value!=null&&value?"yes":"no"}var values=[null,undefined,0,"","set",2];console.log(values.map(defined),values.map(missing),values.map(written),values.map(strict),values.map(value=>nested(value,0)),values.map(tested));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function defined(value){return value??!1}function missing(value){return value??!0}function written(value){return value??!1}function strict(value){return value??!1}function nested(value,other){return other||value!=null&&value}function tested(value){return value?`yes`:`no`}var values=[null,void 0,0,``,`set`,2];console.log(values.map(defined),values.map(missing),values.map(written),values.map(strict),values.map(value=>nested(value,0)),values.map(tested));
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
function defined(n){return n??!1}function missing(n){return n??!0}function written(n){return n??!1}function strict(n){return n??!1}function nested(n,e){return e||n!=null&&n}function tested(n){return n?`yes`:`no`}var values=[null,void 0,0,``,`set`,2];console.log(values.map(defined),values.map(missing),values.map(written),values.map(strict),values.map(n=>nested(n,0)),values.map(tested));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function defined(value){return value!=null&&value}function missing(value){return value==null||value}function written(value){return value!=null?value:!1}function strict(value){return value!=null&&value}function nested(value,other){return other||value!=null&&value}function tested(value){return value?"yes":"no"}var values=[null,void 0,0,"","set",2];console.log(values.map(defined),values.map(missing),values.map(written),values.map(strict),values.map(value=>nested(value,0)),values.map(tested));
```

## prints {"mode":"copy"}: code

```
function defined(value) {
	return value != null && value;
}
function missing(value) {
	return value == null || value;
}
function written(value) {
	return value !== null && value !== undefined ? value : false;
}
function strict(value) {
	return null !== value && undefined !== value && value;
}
function nested(value, other) {
	return other || (value != null && value);
}
function tested(value) {
	return (value != null && value) ? "yes" : "no";
}
var values = [null, undefined, 0, "", "set", 2];
console.log(
	values.map(defined),
	values.map(missing),
	values.map(written),
	values.map(strict),
	values.map((value) => nested(value, 0)),
	values.map(tested)
);

```
