## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] ,[22,23] name[24,33] )[33,34] {[35,36] var[38,41] name[42,48] ;[48,49] if[51,53] ([54,55] name[55,64] )[64,65] {[66,67] name[70,76] =[77,78] name[79,85] .[85,86] name[86,89] ;[89,90] if[93,95] ([96,97] name[97,103] ==/!=/===/!==[104,106] null[107,111] )[111,112] name[113,119] =[120,121] name[122,128] .[128,129] name[129,137] ;[137,138] }[140,141] else[142,146] {[147,148] name[151,157] =[158,159] name[160,166] ;[166,167] }[169,170] return[172,178] name[179,185] ;[185,186] }[187,188] function[189,197] name[198,205] ([205,206] name[206,212] ,[212,213] name[214,223] )[223,224] {[225,226] var[228,231] name[232,238] ;[238,239] name[241,247] .[247,248] name[248,252] =[253,254] ([255,256] )[256,257] =>[258,260] name[261,267] ;[267,268] if[270,272] ([273,274] name[274,283] )[283,284] {[285,286] name[289,295] =[296,297] name[298,304] .[304,305] name[305,308] ;[308,309] if[312,314] ([315,316] name[316,322] ==/!=/===/!==[323,325] null[326,330] )[330,331] name[332,338] =[339,340] name[341,347] .[347,348] name[348,356] ;[356,357] }[359,360] else[361,365] {[366,367] name[370,376] =[377,378] name[379,385] ;[385,386] }[388,389] return[391,397] name[398,404] ;[404,405] }[406,407] function[408,416] name[417,422] ([422,423] name[423,429] ,[429,430] name[431,440] )[440,441] {[442,443] name[445,452] .[452,453] name[453,456] ([456,457] name[457,463] ([463,464] name[464,470] ,[470,471] name[472,481] )[481,482] ==/!=/===/!==[483,486] name[487,494] ([494,495] name[495,501] ,[501,502] name[503,512] )[512,513] ,[513,514] name[515,522] ([522,523] name[523,529] ,[529,530] name[531,540] )[540,541] ==/!=/===/!==[542,545] name[546,552] .[552,553] name[553,557] ([557,558] )[558,559] )[559,560] ;[560,561] }[562,563] name[564,569] ([569,570] {[570,571] name[571,574] :[574,575] num[576,577] }[577,578] ,[578,579] true[580,584] )[584,585] ;[585,586] name[587,592] ([592,593] {[593,594] name[594,597] :[597,598] null[599,603] ,[603,604] name[605,613] :[613,614] num[615,617] }[617,618] ,[618,619] true[620,624] )[624,625] ;[625,626] name[627,632] ([632,633] {[633,634] name[634,642] :[642,643] num[644,645] }[645,646] ,[646,647] false[648,653] )[653,654] ;[654,655] end=656
```

## parses: tree

```
Program[0,656] sourceType="module"
  body[0]: FunctionDeclaration[0,188]
    id: Identifier[9,15] name="lookup"
    params[0]: Identifier[16,22] name="record"
    params[1]: Identifier[24,33] name="lookupKey"
    body: BlockStatement[35,188]
      body[0]: VariableDeclaration[38,49] kind="var"
        declarations: VariableDeclarator[42,48]
          id: Identifier[42,48] name="result"
      body[1]: IfStatement[51,170]
        test: Identifier[55,64] name="lookupKey"
        consequent: BlockStatement[66,141]
          body[0]: ExpressionStatement[70,90]
            expression: AssignmentExpression[70,89] operator="="
              left: Identifier[70,76] name="result"
              right: MemberExpression[79,89]
                object: Identifier[79,85] name="record"
                property: Identifier[86,89] name="key"
          body[1]: IfStatement[93,138]
            test: BinaryExpression[97,111] operator="=="
              left: Identifier[97,103] name="result"
              right: Literal[107,111] raw="null"
            consequent: ExpressionStatement[113,138]
              expression: AssignmentExpression[113,137] operator="="
                left: Identifier[113,119] name="result"
                right: MemberExpression[122,137]
                  object: Identifier[122,128] name="record"
                  property: Identifier[129,137] name="fallback"
        alternate: BlockStatement[147,170]
          body: ExpressionStatement[151,167]
            expression: AssignmentExpression[151,166] operator="="
              left: Identifier[151,157] name="result"
              right: Identifier[160,166] name="record"
      body[2]: ReturnStatement[172,186]
        argument: Identifier[179,185] name="result"
  body[1]: FunctionDeclaration[189,407]
    id: Identifier[198,205] name="observe"
    params[0]: Identifier[206,212] name="record"
    params[1]: Identifier[214,223] name="lookupKey"
    body: BlockStatement[225,407]
      body[0]: VariableDeclaration[228,239] kind="var"
        declarations: VariableDeclarator[232,238]
          id: Identifier[232,238] name="result"
      body[1]: ExpressionStatement[241,268]
        expression: AssignmentExpression[241,267] operator="="
          left: MemberExpression[241,252]
            object: Identifier[241,247] name="record"
            property: Identifier[248,252] name="read"
          right: ArrowFunctionExpression[255,267] expression
            body: Identifier[261,267] name="result"
      body[2]: IfStatement[270,389]
        test: Identifier[274,283] name="lookupKey"
        consequent: BlockStatement[285,360]
          body[0]: ExpressionStatement[289,309]
            expression: AssignmentExpression[289,308] operator="="
              left: Identifier[289,295] name="result"
              right: MemberExpression[298,308]
                object: Identifier[298,304] name="record"
                property: Identifier[305,308] name="key"
          body[1]: IfStatement[312,357]
            test: BinaryExpression[316,330] operator="=="
              left: Identifier[316,322] name="result"
              right: Literal[326,330] raw="null"
            consequent: ExpressionStatement[332,357]
              expression: AssignmentExpression[332,356] operator="="
                left: Identifier[332,338] name="result"
                right: MemberExpression[341,356]
                  object: Identifier[341,347] name="record"
                  property: Identifier[348,356] name="fallback"
        alternate: BlockStatement[366,389]
          body: ExpressionStatement[370,386]
            expression: AssignmentExpression[370,385] operator="="
              left: Identifier[370,376] name="result"
              right: Identifier[379,385] name="record"
      body[3]: ReturnStatement[391,405]
        argument: Identifier[398,404] name="result"
  body[2]: FunctionDeclaration[408,563]
    id: Identifier[417,422] name="check"
    params[0]: Identifier[423,429] name="record"
    params[1]: Identifier[431,440] name="lookupKey"
    body: BlockStatement[442,563]
      body: ExpressionStatement[445,561]
        expression: CallExpression[445,560]
          callee: MemberExpression[445,456]
            object: Identifier[445,452] name="console"
            property: Identifier[453,456] name="log"
          arguments[0]: BinaryExpression[457,513] operator="==="
            left: CallExpression[457,482]
              callee: Identifier[457,463] name="lookup"
              arguments[0]: Identifier[464,470] name="record"
              arguments[1]: Identifier[472,481] name="lookupKey"
            right: CallExpression[487,513]
              callee: Identifier[487,494] name="observe"
              arguments[0]: Identifier[495,501] name="record"
              arguments[1]: Identifier[503,512] name="lookupKey"
          arguments[1]: BinaryExpression[515,559] operator="==="
            left: CallExpression[515,541]
              callee: Identifier[515,522] name="observe"
              arguments[0]: Identifier[523,529] name="record"
              arguments[1]: Identifier[531,540] name="lookupKey"
            right: CallExpression[546,559]
              callee: MemberExpression[546,557]
                object: Identifier[546,552] name="record"
                property: Identifier[553,557] name="read"
  body[3]: ExpressionStatement[564,586]
    expression: CallExpression[564,585]
      callee: Identifier[564,569] name="check"
      arguments[0]: ObjectExpression[570,578]
        properties: Property[571,577] kind="init"
          key: Identifier[571,574] name="key"
          value: Literal[576,577] value=0 raw="0"
      arguments[1]: Literal[580,584] value=true raw="true"
  body[4]: ExpressionStatement[587,626]
    expression: CallExpression[587,625]
      callee: Identifier[587,592] name="check"
      arguments[0]: ObjectExpression[593,618]
        properties[0]: Property[594,603] kind="init"
          key: Identifier[594,597] name="key"
          value: Literal[599,603] raw="null"
        properties[1]: Property[605,617] kind="init"
          key: Identifier[605,613] name="fallback"
          value: Literal[615,617] value=42 raw="42"
      arguments[1]: Literal[620,624] value=true raw="true"
  body[5]: ExpressionStatement[627,655]
    expression: CallExpression[627,654]
      callee: Identifier[627,632] name="check"
      arguments[0]: ObjectExpression[633,646]
        properties: Property[634,645] kind="init"
          key: Identifier[634,642] name="fallback"
          value: Literal[644,645] value=1 raw="1"
      arguments[1]: Literal[648,653] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function lookup(record, lookupKey) {
  var result;
  if (lookupKey) {
    result = record.key;
    if (result == null) result = record.fallback;
  } else {
    result = record;
  }
  return result;
}
function observe(record, lookupKey) {
  var result;
  record.read = () => result;
  if (lookupKey) {
    result = record.key;
    if (result == null) result = record.fallback;
  } else {
    result = record;
  }
  return result;
}
function check(record, lookupKey) {
  console.log(
    lookup(record, lookupKey) === observe(record, lookupKey),
    observe(record, lookupKey) === record.read()
  );
}
check({ key: 0 }, true);
check({ key: null, fallback: 42 }, true);
check({ fallback: 1 }, false);
```

## prints {"mode":"minify"}: code

```
function lookup(record,lookupKey){var result;if(lookupKey){result=record.key;if(result==null)result=record.fallback}else{result=record}return result}function observe(record,lookupKey){var result;record.read=()=>result;if(lookupKey){result=record.key;if(result==null)result=record.fallback}else{result=record}return result}function check(record,lookupKey){console.log(lookup(record,lookupKey)===observe(record,lookupKey),observe(record,lookupKey)===record.read())}check({key:0},true);check({key:null,fallback:42},true);check({fallback:1},false);
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false,"ecma":2020}: code

```
function lookup(e,l){return l?e.key??e.fallback:e}function observe(e,l){var c;return e.read=()=>c,l?(c=e.key)??(c=e.fallback):c=e,c}function check(e,l){console.log(lookup(e,l)===observe(e,l),observe(e,l)===e.read())}check({key:0},!0),check({key:null,fallback:42},!0),check({fallback:1},!1);
```

## prints {"mode":"copy"}: code

```
function lookup(record, lookupKey) {
	var result;
	if (lookupKey) {
		result = record.key;
		if (result == null) result = record.fallback;
	} else {
		result = record;
	}
	return result;
}
function observe(record, lookupKey) {
	var result;
	record.read = () => result;
	if (lookupKey) {
		result = record.key;
		if (result == null) result = record.fallback;
	} else {
		result = record;
	}
	return result;
}
function check(record, lookupKey) {
	console.log(lookup(record, lookupKey) === observe(record, lookupKey), observe(record, lookupKey) === record.read());
}
check({key: 0}, true);
check({key: null, fallback: 42}, true);
check({fallback: 1}, false);

```
