## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,27] ,[27,28] name[29,34] )[34,35] {[36,37] for[39,42] ([43,44] ;[44,45] ([46,47] name[47,52] =[53,54] name[55,60] )[60,61] ,[61,62] name[63,68] ([68,69] )[69,70] &&[71,73] name[74,79] ==/!=/===/!==[80,83] name[84,89] ;[89,90] )[91,92] {[93,94] name[97,104] .[104,105] name[105,108] ([108,109] name[109,114] )[114,115] ;[115,116] return[119,125] num[126,127] ;[127,128] }[130,131] var[133,136] name[137,142] ;[142,143] return[145,151] num[152,153] ;[153,154] }[155,156] function[157,165] name[166,172] ([172,173] name[173,178] )[178,179] {[180,181] var[183,186] name[187,192] ;[192,193] for[195,198] ([199,200] ;[200,201] ([202,203] name[203,208] =[209,210] name[211,216] )[216,217] ,[217,218] name[219,226] .[226,227] name[227,230] ([230,231] name[231,240] ,[240,241] num[242,243] ,[243,244] num[245,246] )[246,247] &&[248,250] name[251,256] ==/!=/===/!==[257,260] name[261,266] ;[266,267] )[268,269] {[270,271] return[274,280] true[281,285] ;[285,286] }[288,289] return[291,297] false[298,303] ;[303,304] }[305,306] function[307,315] name[316,324] ([324,325] name[325,330] )[330,331] {[332,333] var[335,338] name[339,344] ;[344,345] function[347,355] name[356,361] ([361,362] )[362,363] {[364,365] name[368,373] =[374,375] num[376,377] ;[377,378] return[381,387] true[388,392] ;[392,393] }[395,396] for[398,401] ([402,403] ;[403,404] ([405,406] name[406,411] =[412,413] name[414,419] )[419,420] ,[420,421] name[422,427] ([427,428] )[428,429] &&[430,432] name[433,438] ==/!=/===/!==[439,442] name[443,448] ;[448,449] )[450,451] return[452,458] true[459,463] ;[463,464] return[466,472] false[473,478] ;[478,479] }[480,481] name[482,492] .[492,493] name[493,499] =[500,501] name[502,508] ;[508,509] name[510,520] .[520,521] name[521,529] =[530,531] name[532,540] ;[540,541] name[542,549] .[549,550] name[550,553] ([553,554] name[554,559] ([559,560] num[560,561] ,[561,562] num[563,564] ,[564,565] ([566,567] )[567,568] =>[569,571] true[572,576] )[576,577] ,[577,578] name[579,584] ([584,585] num[585,586] ,[586,587] num[588,589] ,[589,590] ([591,592] )[592,593] =>[594,596] false[597,602] )[602,603] ,[603,604] name[605,611] ([611,612] num[612,613] )[613,614] ,[614,615] name[616,624] ([624,625] num[625,626] )[626,627] )[627,628] ;[628,629] end=630
```

## parses: tree

```
Program[0,630] sourceType="module"
  body[0]: FunctionDeclaration[0,156]
    id: Identifier[9,14] name="count"
    params[0]: Identifier[15,20] name="value"
    params[1]: Identifier[22,27] name="limit"
    params[2]: Identifier[29,34] name="touch"
    body: BlockStatement[36,156]
      body[0]: ForStatement[39,131]
        test: SequenceExpression[46,89]
          expressions[0]: AssignmentExpression[47,60] operator="="
            left: Identifier[47,52] name="saved"
            right: Identifier[55,60] name="value"
          expressions[1]: LogicalExpression[63,89] operator="&&"
            left: CallExpression[63,70]
              callee: Identifier[63,68] name="touch"
            right: BinaryExpression[74,89] operator="!=="
              left: Identifier[74,79] name="saved"
              right: Identifier[84,89] name="limit"
        body: BlockStatement[93,131]
          body[0]: ExpressionStatement[97,116]
            expression: CallExpression[97,115]
              callee: MemberExpression[97,108]
                object: Identifier[97,104] name="console"
                property: Identifier[105,108] name="log"
              arguments: Identifier[109,114] name="value"
          body[1]: ReturnStatement[119,128]
            argument: Literal[126,127] value=1 raw="1"
      body[1]: VariableDeclaration[133,143] kind="var"
        declarations: VariableDeclarator[137,142]
          id: Identifier[137,142] name="saved"
      body[2]: ReturnStatement[145,154]
        argument: Literal[152,153] value=0 raw="0"
  body[1]: FunctionDeclaration[157,306]
    id: Identifier[166,172] name="mapped"
    params: Identifier[173,178] name="value"
    body: BlockStatement[180,306]
      body[0]: VariableDeclaration[183,193] kind="var"
        declarations: VariableDeclarator[187,192]
          id: Identifier[187,192] name="saved"
      body[1]: ForStatement[195,289]
        test: SequenceExpression[202,266]
          expressions[0]: AssignmentExpression[203,216] operator="="
            left: Identifier[203,208] name="saved"
            right: Identifier[211,216] name="value"
          expressions[1]: LogicalExpression[219,266] operator="&&"
            left: CallExpression[219,247]
              callee: MemberExpression[219,230]
                object: Identifier[219,226] name="Reflect"
                property: Identifier[227,230] name="set"
              arguments[0]: Identifier[231,240] name="arguments"
              arguments[1]: Literal[242,243] value=0 raw="0"
              arguments[2]: Literal[245,246] value=5 raw="5"
            right: BinaryExpression[251,266] operator="!=="
              left: Identifier[251,256] name="saved"
              right: Identifier[261,266] name="value"
        body: BlockStatement[270,289]
          body: ReturnStatement[274,286]
            argument: Literal[281,285] value=true raw="true"
      body[2]: ReturnStatement[291,304]
        argument: Literal[298,303] value=false raw="false"
  body[2]: FunctionDeclaration[307,481]
    id: Identifier[316,324] name="captured"
    params: Identifier[325,330] name="value"
    body: BlockStatement[332,481]
      body[0]: VariableDeclaration[335,345] kind="var"
        declarations: VariableDeclarator[339,344]
          id: Identifier[339,344] name="saved"
      body[1]: FunctionDeclaration[347,396]
        id: Identifier[356,361] name="touch"
        body: BlockStatement[364,396]
          body[0]: ExpressionStatement[368,378]
            expression: AssignmentExpression[368,377] operator="="
              left: Identifier[368,373] name="value"
              right: Literal[376,377] value=5 raw="5"
          body[1]: ReturnStatement[381,393]
            argument: Literal[388,392] value=true raw="true"
      body[2]: ForStatement[398,464]
        test: SequenceExpression[405,448]
          expressions[0]: AssignmentExpression[406,419] operator="="
            left: Identifier[406,411] name="saved"
            right: Identifier[414,419] name="value"
          expressions[1]: LogicalExpression[422,448] operator="&&"
            left: CallExpression[422,429]
              callee: Identifier[422,427] name="touch"
            right: BinaryExpression[433,448] operator="!=="
              left: Identifier[433,438] name="saved"
              right: Identifier[443,448] name="value"
        body: ReturnStatement[452,464]
          argument: Literal[459,463] value=true raw="true"
      body[3]: ReturnStatement[466,479]
        argument: Literal[473,478] value=false raw="false"
  body[3]: ExpressionStatement[482,509]
    expression: AssignmentExpression[482,508] operator="="
      left: MemberExpression[482,499]
        object: Identifier[482,492] name="globalThis"
        property: Identifier[493,499] name="mapped"
      right: Identifier[502,508] name="mapped"
  body[4]: ExpressionStatement[510,541]
    expression: AssignmentExpression[510,540] operator="="
      left: MemberExpression[510,529]
        object: Identifier[510,520] name="globalThis"
        property: Identifier[521,529] name="captured"
      right: Identifier[532,540] name="captured"
  body[5]: ExpressionStatement[542,629]
    expression: CallExpression[542,628]
      callee: MemberExpression[542,553]
        object: Identifier[542,549] name="console"
        property: Identifier[550,553] name="log"
      arguments[0]: CallExpression[554,577]
        callee: Identifier[554,559] name="count"
        arguments[0]: Literal[560,561] value=1 raw="1"
        arguments[1]: Literal[563,564] value=2 raw="2"
        arguments[2]: ArrowFunctionExpression[566,576] expression
          body: Literal[572,576] value=true raw="true"
      arguments[1]: CallExpression[579,603]
        callee: Identifier[579,584] name="count"
        arguments[0]: Literal[585,586] value=2 raw="2"
        arguments[1]: Literal[588,589] value=2 raw="2"
        arguments[2]: ArrowFunctionExpression[591,602] expression
          body: Literal[597,602] value=false raw="false"
      arguments[2]: CallExpression[605,614]
        callee: Identifier[605,611] name="mapped"
        arguments: Literal[612,613] value=1 raw="1"
      arguments[3]: CallExpression[616,627]
        callee: Identifier[616,624] name="captured"
        arguments: Literal[625,626] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function count(value, limit, touch) {
  for (;saved = value, touch() && saved !== limit;) {
    console.log(value);
    return 1;
  }
  var saved;
  return 0;
}
function mapped(value) {
  var saved;
  for (;saved = value, Reflect.set(arguments, 0, 5) && saved !== value;) {
    return true;
  }
  return false;
}
function captured(value) {
  var saved;
  function touch() {
    value = 5;
    return true;
  }
  for (;saved = value, touch() && saved !== value;) return true;
  return false;
}
globalThis.mapped = mapped;
globalThis.captured = captured;
console.log(
  count(1, 2, () => true),
  count(2, 2, () => false),
  mapped(1),
  captured(1)
);
```

## prints {"mode":"minify"}: code

```
function count(value,limit,touch){for(;saved=value,touch()&&saved!==limit;){console.log(value);return 1}var saved;return 0}function mapped(value){var saved;for(;saved=value,Reflect.set(arguments,0,5)&&saved!==value;){return true}return false}function captured(value){var saved;function touch(){value=5;return true}for(;saved=value,touch()&&saved!==value;)return true;return false}globalThis.mapped=mapped;globalThis.captured=captured;console.log(count(1,2,()=>true),count(2,2,()=>false),mapped(1),captured(1));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":10},"mangle":false}: code

```
function count(value,limit,touch){for(;touch()&&value!==limit;)return console.log(value),1;return 0}function mapped(value){for(var saved;saved=value,Reflect.set(arguments,0,5)&&saved!==value;)return!0;return!1}function captured(value){for(var saved;saved=value,value=5,saved!==value;)return!0;return!1}globalThis.mapped=mapped,globalThis.captured=captured,console.log(count(1,2,()=>!0),count(2,2,()=>!1),mapped(1),captured(1));
```

## prints {"mode":"copy"}: code

```
function count(value, limit, touch) {
	for (; (saved = value), touch() && saved !== limit; ) {
		console.log(value);
		return 1;
	}
	var saved;
	return 0;
}
function mapped(value) {
	var saved;
	for (; (saved = value), Reflect.set(arguments, 0, 5) && saved !== value; ) {
		return true;
	}
	return false;
}
function captured(value) {
	var saved;
	function touch() {
		value = 5;
		return true;
	}
	for (; (saved = value), touch() && saved !== value; ) return true;
	return false;
}
globalThis.mapped = mapped;
globalThis.captured = captured;
console.log(count(1, 2, () => true), count(2, 2, () => false), mapped(1), captured(1));

```
