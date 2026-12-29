## tokenizes: tokens

```
comment[0,81|2,81|0,2]// function[82,90] name[91,99] ([99,100] name[100,101] ,[101,102] name[103,104] )[104,105] {[106,107] var[109,112] name[113,114] =[115,116] ([117,118] ([118,119] name[119,120] =[121,122] name[123,124] )[124,125] ,[125,126] name[127,128] )[128,129] ;[129,130] return[132,138] name[139,140] ;[140,141] }[142,143] name[144,151] .[151,152] name[152,155] ([155,156] name[156,164] ([164,165] num[165,166] ,[166,167] num[168,169] )[169,170] )[170,171] ;[171,172] function[173,181] name[182,187] ([187,188] name[188,189] ,[189,190] name[191,192] )[192,193] {[194,195] var[197,200] name[201,202] =[203,204] ([205,206] ([206,207] name[207,208] =[209,210] name[211,212] )[212,213] ,[213,214] name[215,216] )[216,217] ;[217,218] return[220,226] name[227,228] +/-[229,230] num[231,232] ;[232,233] }[234,235] name[236,243] .[243,244] name[244,247] ([247,248] name[248,253] ([253,254] num[254,255] ,[255,256] num[257,258] )[258,259] )[259,260] ;[260,261] function[262,270] name[271,278] ([278,279] name[279,280] ,[280,281] name[282,283] )[283,284] {[285,286] var[288,291] name[292,293] =[294,295] ([296,297] ([297,298] name[298,299] =[300,301] name[302,303] )[303,304] ,[304,305] name[306,307] )[307,308] ;[308,309] return[311,317] !/~[318,319] name[319,320] ;[320,321] }[322,323] name[324,331] .[331,332] name[332,335] ([335,336] name[336,343] ([343,344] num[344,345] ,[345,346] num[347,348] )[348,349] )[349,350] ;[350,351] function[352,360] name[361,367] ([367,368] name[368,369] ,[369,370] name[371,372] )[372,373] {[374,375] var[377,380] name[381,382] =[383,384] ([385,386] ([386,387] name[387,388] =[389,390] name[391,392] )[392,393] ,[393,394] name[395,396] )[396,397] ;[397,398] return[400,406] name[407,408] ?[409,410] string[411,416|412,415]="yes" :[417,418] string[419,423|420,422]="no" ;[423,424] }[425,426] name[427,434] .[434,435] name[435,438] ([438,439] name[439,445] ([445,446] num[446,447] ,[447,448] num[449,450] )[450,451] )[451,452] ;[452,453] function[454,462] name[463,469] ([469,470] name[470,471] ,[471,472] name[473,474] )[474,475] {[476,477] var[479,482] name[483,484] =[485,486] ([487,488] ([488,489] name[489,490] =[491,492] name[493,494] )[494,495] ,[495,496] name[497,498] )[498,499] ;[499,500] try[502,505] {[506,507] throw[510,515] name[516,517] ;[517,518] }[520,521] catch[522,527] ([528,529] name[529,530] )[530,531] {[532,533] return[536,542] name[543,544] ;[544,545] }[547,548] }[549,550] name[551,558] .[558,559] name[559,562] ([562,563] name[563,569] ([569,570] num[570,571] ,[571,572] num[573,574] )[574,575] )[575,576] ;[576,577] function[578,586] name[587,593] ([593,594] name[594,595] ,[595,596] name[597,598] )[598,599] {[600,601] var[603,606] name[607,608] =[609,610] ([611,612] ([612,613] name[613,614] =[615,616] {[617,618] name[619,620] :[620,621] name[622,623] }[624,625] )[625,626] ,[626,627] name[628,629] )[629,630] ;[630,631] name[633,634] .[634,635] name[635,636] =[637,638] num[639,640] ;[640,641] return[643,649] name[650,651] .[651,652] name[652,653] +/-[654,655] name[656,657] .[657,658] name[658,659] ;[659,660] }[661,662] name[663,670] .[670,671] name[671,674] ([674,675] name[675,681] ([681,682] num[682,683] ,[683,684] num[685,686] )[686,687] )[687,688] ;[688,689] function[690,698] name[699,703] ([703,704] name[704,705] ,[705,706] name[707,708] )[708,709] {[710,711] var[713,716] name[717,718] =[719,720] ([721,722] ([722,723] name[723,724] =[725,726] name[727,728] )[728,729] ,[729,730] name[731,732] )[732,733] ;[733,734] return[736,742] typeof[743,749] name[750,751] ;[751,752] }[753,754] name[755,762] .[762,763] name[763,766] ([766,767] name[767,771] ([771,772] num[772,773] ,[773,774] string[775,778|776,777]="s" )[778,779] )[779,780] ;[780,781] end=782
```

## parses: tree

```
Program[0,782] sourceType="module"
  body[0]: FunctionDeclaration[82,143]
    id: Identifier[91,99] name="returned"
    params[0]: Identifier[100,101] name="a"
    params[1]: Identifier[103,104] name="b"
    body: BlockStatement[106,143]
      body[0]: VariableDeclaration[109,130] kind="var"
        declarations: VariableDeclarator[113,129]
          id: Identifier[113,114] name="c"
          init: SequenceExpression[118,128]
            expressions[0]: AssignmentExpression[119,124] operator="="
              left: Identifier[119,120] name="a"
              right: Identifier[123,124] name="b"
            expressions[1]: Identifier[127,128] name="a"
      body[1]: ReturnStatement[132,141]
        argument: Identifier[139,140] name="c"
  body[1]: ExpressionStatement[144,172]
    expression: CallExpression[144,171]
      callee: MemberExpression[144,155]
        object: Identifier[144,151] name="console"
        property: Identifier[152,155] name="log"
      arguments: CallExpression[156,170]
        callee: Identifier[156,164] name="returned"
        arguments[0]: Literal[165,166] value=1 raw="1"
        arguments[1]: Literal[168,169] value=2 raw="2"
  body[2]: FunctionDeclaration[173,235]
    id: Identifier[182,187] name="added"
    params[0]: Identifier[188,189] name="a"
    params[1]: Identifier[191,192] name="b"
    body: BlockStatement[194,235]
      body[0]: VariableDeclaration[197,218] kind="var"
        declarations: VariableDeclarator[201,217]
          id: Identifier[201,202] name="c"
          init: SequenceExpression[206,216]
            expressions[0]: AssignmentExpression[207,212] operator="="
              left: Identifier[207,208] name="a"
              right: Identifier[211,212] name="b"
            expressions[1]: Identifier[215,216] name="a"
      body[1]: ReturnStatement[220,233]
        argument: BinaryExpression[227,232] operator="+"
          left: Identifier[227,228] name="c"
          right: Literal[231,232] value=1 raw="1"
  body[3]: ExpressionStatement[236,261]
    expression: CallExpression[236,260]
      callee: MemberExpression[236,247]
        object: Identifier[236,243] name="console"
        property: Identifier[244,247] name="log"
      arguments: CallExpression[248,259]
        callee: Identifier[248,253] name="added"
        arguments[0]: Literal[254,255] value=1 raw="1"
        arguments[1]: Literal[257,258] value=2 raw="2"
  body[4]: FunctionDeclaration[262,323]
    id: Identifier[271,278] name="negated"
    params[0]: Identifier[279,280] name="a"
    params[1]: Identifier[282,283] name="b"
    body: BlockStatement[285,323]
      body[0]: VariableDeclaration[288,309] kind="var"
        declarations: VariableDeclarator[292,308]
          id: Identifier[292,293] name="c"
          init: SequenceExpression[297,307]
            expressions[0]: AssignmentExpression[298,303] operator="="
              left: Identifier[298,299] name="a"
              right: Identifier[302,303] name="b"
            expressions[1]: Identifier[306,307] name="a"
      body[1]: ReturnStatement[311,321]
        argument: UnaryExpression[318,320] prefix operator="!"
          argument: Identifier[319,320] name="c"
  body[5]: ExpressionStatement[324,351]
    expression: CallExpression[324,350]
      callee: MemberExpression[324,335]
        object: Identifier[324,331] name="console"
        property: Identifier[332,335] name="log"
      arguments: CallExpression[336,349]
        callee: Identifier[336,343] name="negated"
        arguments[0]: Literal[344,345] value=1 raw="1"
        arguments[1]: Literal[347,348] value=0 raw="0"
  body[6]: FunctionDeclaration[352,426]
    id: Identifier[361,367] name="tested"
    params[0]: Identifier[368,369] name="a"
    params[1]: Identifier[371,372] name="b"
    body: BlockStatement[374,426]
      body[0]: VariableDeclaration[377,398] kind="var"
        declarations: VariableDeclarator[381,397]
          id: Identifier[381,382] name="c"
          init: SequenceExpression[386,396]
            expressions[0]: AssignmentExpression[387,392] operator="="
              left: Identifier[387,388] name="a"
              right: Identifier[391,392] name="b"
            expressions[1]: Identifier[395,396] name="a"
      body[1]: ReturnStatement[400,424]
        argument: ConditionalExpression[407,423]
          test: Identifier[407,408] name="c"
          consequent: Literal[411,416] value="yes" raw="\"yes\""
          alternate: Literal[419,423] value="no" raw="\"no\""
  body[7]: ExpressionStatement[427,453]
    expression: CallExpression[427,452]
      callee: MemberExpression[427,438]
        object: Identifier[427,434] name="console"
        property: Identifier[435,438] name="log"
      arguments: CallExpression[439,451]
        callee: Identifier[439,445] name="tested"
        arguments[0]: Literal[446,447] value=1 raw="1"
        arguments[1]: Literal[449,450] value=0 raw="0"
  body[8]: FunctionDeclaration[454,550]
    id: Identifier[463,469] name="thrown"
    params[0]: Identifier[470,471] name="a"
    params[1]: Identifier[473,474] name="b"
    body: BlockStatement[476,550]
      body[0]: VariableDeclaration[479,500] kind="var"
        declarations: VariableDeclarator[483,499]
          id: Identifier[483,484] name="c"
          init: SequenceExpression[488,498]
            expressions[0]: AssignmentExpression[489,494] operator="="
              left: Identifier[489,490] name="a"
              right: Identifier[493,494] name="b"
            expressions[1]: Identifier[497,498] name="a"
      body[1]: TryStatement[502,548]
        block: BlockStatement[506,521]
          body: ThrowStatement[510,518]
            argument: Identifier[516,517] name="c"
        handler: CatchClause[522,548]
          param: Identifier[529,530] name="e"
          body: BlockStatement[532,548]
            body: ReturnStatement[536,545]
              argument: Identifier[543,544] name="e"
  body[9]: ExpressionStatement[551,577]
    expression: CallExpression[551,576]
      callee: MemberExpression[551,562]
        object: Identifier[551,558] name="console"
        property: Identifier[559,562] name="log"
      arguments: CallExpression[563,575]
        callee: Identifier[563,569] name="thrown"
        arguments[0]: Literal[570,571] value=1 raw="1"
        arguments[1]: Literal[573,574] value=3 raw="3"
  body[10]: FunctionDeclaration[578,662]
    id: Identifier[587,593] name="member"
    params[0]: Identifier[594,595] name="a"
    params[1]: Identifier[597,598] name="b"
    body: BlockStatement[600,662]
      body[0]: VariableDeclaration[603,631] kind="var"
        declarations: VariableDeclarator[607,630]
          id: Identifier[607,608] name="c"
          init: SequenceExpression[612,629]
            expressions[0]: AssignmentExpression[613,625] operator="="
              left: Identifier[613,614] name="a"
              right: ObjectExpression[617,625]
                properties: Property[619,623] kind="init"
                  key: Identifier[619,620] name="x"
                  value: Identifier[622,623] name="b"
            expressions[1]: Identifier[628,629] name="a"
      body[1]: ExpressionStatement[633,641]
        expression: AssignmentExpression[633,640] operator="="
          left: MemberExpression[633,636]
            object: Identifier[633,634] name="c"
            property: Identifier[635,636] name="y"
          right: Literal[639,640] value=1 raw="1"
      body[2]: ReturnStatement[643,660]
        argument: BinaryExpression[650,659] operator="+"
          left: MemberExpression[650,653]
            object: Identifier[650,651] name="a"
            property: Identifier[652,653] name="x"
          right: MemberExpression[656,659]
            object: Identifier[656,657] name="a"
            property: Identifier[658,659] name="y"
  body[11]: ExpressionStatement[663,689]
    expression: CallExpression[663,688]
      callee: MemberExpression[663,674]
        object: Identifier[663,670] name="console"
        property: Identifier[671,674] name="log"
      arguments: CallExpression[675,687]
        callee: Identifier[675,681] name="member"
        arguments[0]: Literal[682,683] value=1 raw="1"
        arguments[1]: Literal[685,686] value=4 raw="4"
  body[12]: FunctionDeclaration[690,754]
    id: Identifier[699,703] name="kind"
    params[0]: Identifier[704,705] name="a"
    params[1]: Identifier[707,708] name="b"
    body: BlockStatement[710,754]
      body[0]: VariableDeclaration[713,734] kind="var"
        declarations: VariableDeclarator[717,733]
          id: Identifier[717,718] name="c"
          init: SequenceExpression[722,732]
            expressions[0]: AssignmentExpression[723,728] operator="="
              left: Identifier[723,724] name="a"
              right: Identifier[727,728] name="b"
            expressions[1]: Identifier[731,732] name="a"
      body[1]: ReturnStatement[736,752]
        argument: UnaryExpression[743,751] prefix operator="typeof"
          argument: Identifier[750,751] name="c"
  body[13]: ExpressionStatement[755,781]
    expression: CallExpression[755,780]
      callee: MemberExpression[755,766]
        object: Identifier[755,762] name="console"
        property: Identifier[763,766] name="log"
      arguments: CallExpression[767,779]
        callee: Identifier[767,771] name="kind"
        arguments[0]: Literal[772,773] value=1 raw="1"
        arguments[1]: Literal[775,778] value="s" raw="\"s\""
```

## prints {"mode":"beautify"}: code

```
function returned(a, b) {
  var c = (a = b, a);
  return c;
}
console.log(returned(1, 2));
function added(a, b) {
  var c = (a = b, a);
  return c + 1;
}
console.log(added(1, 2));
function negated(a, b) {
  var c = (a = b, a);
  return !c;
}
console.log(negated(1, 0));
function tested(a, b) {
  var c = (a = b, a);
  return c ? "yes" : "no";
}
console.log(tested(1, 0));
function thrown(a, b) {
  var c = (a = b, a);
  try {
    throw c;
  } catch (e) {
    return e;
  }
}
console.log(thrown(1, 3));
function member(a, b) {
  var c = (a = { x: b }, a);
  c.y = 1;
  return a.x + a.y;
}
console.log(member(1, 4));
function kind(a, b) {
  var c = (a = b, a);
  return typeof c;
}
console.log(kind(1, "s"));
```

## prints {"mode":"minify"}: code

```
function returned(a,b){var c=(a=b,a);return c}console.log(returned(1,2));function added(a,b){var c=(a=b,a);return c+1}console.log(added(1,2));function negated(a,b){var c=(a=b,a);return!c}console.log(negated(1,0));function tested(a,b){var c=(a=b,a);return c?"yes":"no"}console.log(tested(1,0));function thrown(a,b){var c=(a=b,a);try{throw c}catch(e){return e}}console.log(thrown(1,3));function member(a,b){var c=(a={x:b},a);c.y=1;return a.x+a.y}console.log(member(1,4));function kind(a,b){var c=(a=b,a);return typeof c}console.log(kind(1,"s"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(2),console.log(3),console.log(!0),console.log("no"),console.log(function(){var c=3;try{throw c}catch(e){return e}}()),console.log(function(a){return(a={x:4}).y=1,a.x+a.y}(1)),console.log("string");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function returned(a,b){return a=b}console.log(returned(1,2));function added(a,b){return(a=b)+1}console.log(added(1,2));function negated(a,b){return!(a=b)}console.log(negated(1,0));function tested(a,b){return(a=b)?"yes":"no"}console.log(tested(1,0));function thrown(a,b){var c=a=b;try{throw c}catch(e){return e}}console.log(thrown(1,3));function member(a,b){return(a={x:b}).y=1,a.x+a.y}console.log(member(1,4));function kind(a,b){return typeof(a=b)}console.log(kind(1,"s"));
```

## prints {"mode":"copy"}: code

```
// A value `(a=b,a)` printing as its assignment takes the parentheses that needs.
function returned(a, b) {
	var c = ((a = b), a);
	return c;
}
console.log(returned(1, 2));
function added(a, b) {
	var c = ((a = b), a);
	return c + 1;
}
console.log(added(1, 2));
function negated(a, b) {
	var c = ((a = b), a);
	return !c;
}
console.log(negated(1, 0));
function tested(a, b) {
	var c = ((a = b), a);
	return c ? "yes" : "no";
}
console.log(tested(1, 0));
function thrown(a, b) {
	var c = ((a = b), a);
	try {
		throw c;
	} catch (e) {
		return e;
	}
}
console.log(thrown(1, 3));
function member(a, b) {
	var c = ((a = { x: b }), a);
	c.y = 1;
	return a.x + a.y;
}
console.log(member(1, 4));
function kind(a, b) {
	var c = ((a = b), a);
	return typeof c;
}
console.log(kind(1, "s"));

```
