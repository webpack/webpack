## tokenizes: tokens

```
comment[0,85|2,85|0,2]// function[86,94] name[95,100] ([100,101] name[101,105] )[105,106] {[107,108] var[110,113] name[114,119] ;[119,120] for[122,125] ([126,127] var[127,130] name[131,134] in[135,137] name[138,142] )[142,143] {[144,145] var[148,151] name[152,157] ;[157,158] return[161,167] name[168,171] +/-[172,173] name[174,178] [[178,179] name[179,182] ][182,183] ;[183,184] }[186,187] name[189,194] &&[195,197] name[198,203] .[203,204] name[204,207] ;[207,208] return[210,216] string[217,223|218,222]="none" ;[223,224] }[225,226] name[227,234] .[234,235] name[235,238] ([238,239] name[239,244] ([244,245] {[245,246] name[247,248] :[248,249] num[250,251] }[252,253] )[253,254] ,[254,255] name[256,261] ([261,262] {[262,263] }[263,264] )[264,265] )[265,266] ;[266,267] function[268,276] name[277,283] ([283,284] name[284,288] )[288,289] {[290,291] var[293,296] name[297,302] ;[302,303] for[305,308] ([309,310] var[310,313] name[314,319] in[320,322] name[323,327] )[327,328] ;[328,329] return[331,337] name[338,343] &&[344,346] name[347,352] .[352,353] name[353,359] ;[359,360] }[361,362] name[363,370] .[370,371] name[371,374] ([374,375] name[375,381] ([381,382] {[382,383] name[384,386] :[386,387] num[388,389] }[390,391] )[391,392] ,[392,393] name[394,400] ([400,401] {[401,402] }[402,403] )[403,404] )[404,405] ;[405,406] function[407,415] name[416,419] ([419,420] name[420,425] )[425,426] {[427,428] var[430,433] name[434,439] ;[439,440] var[442,445] name[446,451] =[452,453] name[454,459] ;[459,460] return[462,468] name[469,474] &&[475,477] name[478,483] .[483,484] name[484,490] ;[490,491] }[492,493] name[494,501] .[501,502] name[502,505] ([505,506] name[506,509] ([509,510] string[510,515|511,514]="abc" )[515,516] ,[516,517] name[518,521] ([521,522] string[522,524|523,523]="" )[524,525] )[525,526] ;[526,527] function[528,536] name[537,544] ([544,545] name[545,550] )[550,551] {[552,553] var[555,558] name[559,564] ;[564,565] if[567,569] ([570,571] name[571,576] )[576,577] name[578,583] =[584,585] name[586,591] ;[591,592] var[594,597] name[598,603] ;[603,604] return[606,612] name[613,618] ?[619,620] name[621,626] .[626,627] name[627,633] :[634,635] +/-[636,637] num[637,638] ;[638,639] }[640,641] name[642,649] .[649,650] name[650,653] ([653,654] name[654,661] ([661,662] string[662,666|663,665]="ab" )[666,667] ,[667,668] name[669,676] ([676,677] num[677,678] )[678,679] )[679,680] ;[680,681] end=682
```

## parses: tree

```
Program[0,682] sourceType="module"
  body[0]: FunctionDeclaration[86,226]
    id: Identifier[95,100] name="unset"
    params: Identifier[101,105] name="list"
    body: BlockStatement[107,226]
      body[0]: VariableDeclaration[110,120] kind="var"
        declarations: VariableDeclarator[114,119]
          id: Identifier[114,119] name="found"
      body[1]: ForInStatement[122,187]
        left: VariableDeclaration[127,134] kind="var"
          declarations: VariableDeclarator[131,134]
            id: Identifier[131,134] name="key"
        right: Identifier[138,142] name="list"
        body: BlockStatement[144,187]
          body[0]: VariableDeclaration[148,158] kind="var"
            declarations: VariableDeclarator[152,157]
              id: Identifier[152,157] name="found"
          body[1]: ReturnStatement[161,184]
            argument: BinaryExpression[168,183] operator="+"
              left: Identifier[168,171] name="key"
              right: MemberExpression[174,183] computed
                object: Identifier[174,178] name="list"
                property: Identifier[179,182] name="key"
      body[2]: ExpressionStatement[189,208]
        expression: LogicalExpression[189,207] operator="&&"
          left: Identifier[189,194] name="found"
          right: MemberExpression[198,207]
            object: Identifier[198,203] name="found"
            property: Identifier[204,207] name="NaN"
      body[3]: ReturnStatement[210,224]
        argument: Literal[217,223] value="none" raw="\"none\""
  body[1]: ExpressionStatement[227,267]
    expression: CallExpression[227,266]
      callee: MemberExpression[227,238]
        object: Identifier[227,234] name="console"
        property: Identifier[235,238] name="log"
      arguments[0]: CallExpression[239,254]
        callee: Identifier[239,244] name="unset"
        arguments: ObjectExpression[245,253]
          properties: Property[247,251] kind="init"
            key: Identifier[247,248] name="a"
            value: Literal[250,251] value=1 raw="1"
      arguments[1]: CallExpression[256,265]
        callee: Identifier[256,261] name="unset"
        arguments: ObjectExpression[262,264]
  body[2]: FunctionDeclaration[268,362]
    id: Identifier[277,283] name="looped"
    params: Identifier[284,288] name="list"
    body: BlockStatement[290,362]
      body[0]: VariableDeclaration[293,303] kind="var"
        declarations: VariableDeclarator[297,302]
          id: Identifier[297,302] name="found"
      body[1]: ForInStatement[305,329]
        left: VariableDeclaration[310,319] kind="var"
          declarations: VariableDeclarator[314,319]
            id: Identifier[314,319] name="found"
        right: Identifier[323,327] name="list"
        body: EmptyStatement[328,329]
      body[2]: ReturnStatement[331,360]
        argument: LogicalExpression[338,359] operator="&&"
          left: Identifier[338,343] name="found"
          right: MemberExpression[347,359]
            object: Identifier[347,352] name="found"
            property: Identifier[353,359] name="length"
  body[3]: ExpressionStatement[363,406]
    expression: CallExpression[363,405]
      callee: MemberExpression[363,374]
        object: Identifier[363,370] name="console"
        property: Identifier[371,374] name="log"
      arguments[0]: CallExpression[375,392]
        callee: Identifier[375,381] name="looped"
        arguments: ObjectExpression[382,391]
          properties: Property[384,389] kind="init"
            key: Identifier[384,386] name="ab"
            value: Literal[388,389] value=1 raw="1"
      arguments[1]: CallExpression[394,404]
        callee: Identifier[394,400] name="looped"
        arguments: ObjectExpression[401,403]
  body[4]: FunctionDeclaration[407,493]
    id: Identifier[416,419] name="set"
    params: Identifier[420,425] name="value"
    body: BlockStatement[427,493]
      body[0]: VariableDeclaration[430,440] kind="var"
        declarations: VariableDeclarator[434,439]
          id: Identifier[434,439] name="found"
      body[1]: VariableDeclaration[442,460] kind="var"
        declarations: VariableDeclarator[446,459]
          id: Identifier[446,451] name="found"
          init: Identifier[454,459] name="value"
      body[2]: ReturnStatement[462,491]
        argument: LogicalExpression[469,490] operator="&&"
          left: Identifier[469,474] name="found"
          right: MemberExpression[478,490]
            object: Identifier[478,483] name="found"
            property: Identifier[484,490] name="length"
  body[5]: ExpressionStatement[494,527]
    expression: CallExpression[494,526]
      callee: MemberExpression[494,505]
        object: Identifier[494,501] name="console"
        property: Identifier[502,505] name="log"
      arguments[0]: CallExpression[506,516]
        callee: Identifier[506,509] name="set"
        arguments: Literal[510,515] value="abc" raw="\"abc\""
      arguments[1]: CallExpression[518,525]
        callee: Identifier[518,521] name="set"
        arguments: Literal[522,524] raw="\"\""
  body[6]: FunctionDeclaration[528,641]
    id: Identifier[537,544] name="written"
    params: Identifier[545,550] name="value"
    body: BlockStatement[552,641]
      body[0]: VariableDeclaration[555,565] kind="var"
        declarations: VariableDeclarator[559,564]
          id: Identifier[559,564] name="found"
      body[1]: IfStatement[567,592]
        test: Identifier[571,576] name="value"
        consequent: ExpressionStatement[578,592]
          expression: AssignmentExpression[578,591] operator="="
            left: Identifier[578,583] name="found"
            right: Identifier[586,591] name="value"
      body[2]: VariableDeclaration[594,604] kind="var"
        declarations: VariableDeclarator[598,603]
          id: Identifier[598,603] name="found"
      body[3]: ReturnStatement[606,639]
        argument: ConditionalExpression[613,638]
          test: Identifier[613,618] name="found"
          consequent: MemberExpression[621,633]
            object: Identifier[621,626] name="found"
            property: Identifier[627,633] name="length"
          alternate: UnaryExpression[636,638] prefix operator="-"
            argument: Literal[637,638] value=1 raw="1"
  body[7]: ExpressionStatement[642,681]
    expression: CallExpression[642,680]
      callee: MemberExpression[642,653]
        object: Identifier[642,649] name="console"
        property: Identifier[650,653] name="log"
      arguments[0]: CallExpression[654,667]
        callee: Identifier[654,661] name="written"
        arguments: Literal[662,666] value="ab" raw="\"ab\""
      arguments[1]: CallExpression[669,679]
        callee: Identifier[669,676] name="written"
        arguments: Literal[677,678] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function unset(list) {
  var found;
  for (var key in list) {
    var found;
    return key + list[key];
  }
  found && found.NaN;
  return "none";
}
console.log(unset({ a: 1 }), unset({}));
function looped(list) {
  var found;
  for (var found in list) ;
  return found && found.length;
}
console.log(looped({ ab: 1 }), looped({}));
function set(value) {
  var found;
  var found = value;
  return found && found.length;
}
console.log(set("abc"), set(""));
function written(value) {
  var found;
  if (value) found = value;
  var found;
  return found ? found.length : -1;
}
console.log(written("ab"), written(0));
```

## prints {"mode":"minify"}: code

```
function unset(list){var found;for(var key in list){var found;return key+list[key]}found&&found.NaN;return"none"}console.log(unset({a:1}),unset({}));function looped(list){var found;for(var found in list);return found&&found.length}console.log(looped({ab:1}),looped({}));function set(value){var found;var found=value;return found&&found.length}console.log(set("abc"),set(""));function written(value){var found;if(value)found=value;var found;return found?found.length:-1}console.log(written("ab"),written(0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function unset(list){for(var key in list)return key+list[key];return"none"}console.log(unset({a:1}),unset({}));function looped(list){var found;for(var found in list);return found&&found.length}console.log(looped({ab:1}),looped({}));function set(value){var found=value;return found&&found.length}console.log(set("abc"),set(""));function written(value){var found,found;if(value)found=value;return found?found.length:-1}console.log(written("ab"),written(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unset(list){for(var key in list)return key+list[key];return"none"}console.log(unset({a:1}),unset({}));function looped(list){var found;for(var found in list);return found&&found.length}console.log(looped({ab:1}),looped({}));function set(value){var found=value;return found&&found.length}console.log(set("abc"),set(""));function written(value){var found,found;if(value)found=value;return found?found.length:-1}console.log(written("ab"),written(0));
```

## prints {"mode":"copy"}: code

```
// A `var` each declaration of which sets nothing is `undefined` wherever it is read.
function unset(list) {
	var found;
	for (var key in list) {
		var found;
		return key + list[key];
	}
	found && found.NaN;
	return "none";
}
console.log(unset({ a: 1 }), unset({}));
function looped(list) {
	var found;
	for (var found in list);
	return found && found.length;
}
console.log(looped({ ab: 1 }), looped({}));
function set(value) {
	var found;
	var found = value;
	return found && found.length;
}
console.log(set("abc"), set(""));
function written(value) {
	var found;
	if (value) found = value;
	var found;
	return found ? found.length : -1;
}
console.log(written("ab"), written(0));

```
