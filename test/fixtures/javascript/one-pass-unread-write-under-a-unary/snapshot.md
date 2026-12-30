## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[15,20] :[20,21] num[22,23] ,[23,24] name[25,29] :[29,30] string[31,33|32,32]="" }[34,35] ;[35,36] function[37,45] name[46,53] ([53,54] name[54,59] )[59,60] {[61,62] return[64,70] !/~[71,72] ([72,73] name[73,78] =[79,80] name[81,87] .[87,88] name[88,92] )[92,93] ;[93,94] }[95,96] function[97,105] name[106,112] ([112,113] name[113,118] ,[118,119] name[120,125] )[125,126] {[127,128] return[130,136] +/-[137,138] ([138,139] name[139,144] =[145,146] name[147,152] )[152,153] ;[153,154] }[155,156] function[157,165] name[166,172] ([172,173] name[173,178] )[178,179] {[180,181] return[183,189] void[190,194] ([195,196] name[196,201] =[202,203] name[204,210] .[210,211] name[211,216] )[216,217] ;[217,218] }[219,220] function[221,229] name[230,235] ([235,236] name[236,241] )[241,242] {[243,244] try[246,249] {[250,251] return[254,260] typeof[261,267] ([268,269] name[269,274] =[275,276] name[277,296] )[296,297] ;[297,298] }[300,301] catch[302,307] ([308,309] name[309,314] )[314,315] {[316,317] return[320,326] name[327,332] .[332,333] name[333,337] ;[337,338] }[340,341] }[342,343] name[344,351] .[351,352] name[352,355] ([355,356] name[356,363] ([363,364] num[364,365] )[365,366] ,[366,367] name[368,374] ([374,375] num[375,376] ,[376,377] num[378,379] )[379,380] ,[380,381] name[382,388] ([388,389] num[389,390] )[390,391] ,[391,392] name[393,398] ([398,399] num[399,400] )[400,401] )[401,402] ;[402,403] end=404
```

## parses: tree

```
Program[0,404] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="var"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,10] name="source"
      init: ObjectExpression[13,35]
        properties[0]: Property[15,23] kind="init"
          key: Identifier[15,20] name="value"
          value: Literal[22,23] value=3 raw="3"
        properties[1]: Property[25,33] kind="init"
          key: Identifier[25,29] name="flag"
          value: Literal[31,33] raw="\"\""
  body[1]: FunctionDeclaration[37,96]
    id: Identifier[46,53] name="negated"
    params: Identifier[54,59] name="value"
    body: BlockStatement[61,96]
      body: ReturnStatement[64,94]
        argument: UnaryExpression[71,93] prefix operator="!"
          argument: AssignmentExpression[73,92] operator="="
            left: Identifier[73,78] name="value"
            right: MemberExpression[81,92]
              object: Identifier[81,87] name="source"
              property: Identifier[88,92] name="flag"
  body[2]: FunctionDeclaration[97,156]
    id: Identifier[106,112] name="signed"
    params[0]: Identifier[113,118] name="value"
    params[1]: Identifier[120,125] name="other"
    body: BlockStatement[127,156]
      body: ReturnStatement[130,154]
        argument: UnaryExpression[137,153] prefix operator="-"
          argument: AssignmentExpression[139,152] operator="="
            left: Identifier[139,144] name="value"
            right: Identifier[147,152] name="other"
  body[3]: FunctionDeclaration[157,220]
    id: Identifier[166,172] name="voided"
    params: Identifier[173,178] name="value"
    body: BlockStatement[180,220]
      body: ReturnStatement[183,218]
        argument: UnaryExpression[190,217] prefix operator="void"
          argument: AssignmentExpression[196,216] operator="="
            left: Identifier[196,201] name="value"
            right: MemberExpression[204,216]
              object: Identifier[204,210] name="source"
              property: Identifier[211,216] name="value"
  body[4]: FunctionDeclaration[221,343]
    id: Identifier[230,235] name="typed"
    params: Identifier[236,241] name="value"
    body: BlockStatement[243,343]
      body: TryStatement[246,341]
        block: BlockStatement[250,301]
          body: ReturnStatement[254,298]
            argument: UnaryExpression[261,297] prefix operator="typeof"
              argument: AssignmentExpression[269,296] operator="="
                left: Identifier[269,274] name="value"
                right: Identifier[277,296] name="notDeclaredAnywhere"
        handler: CatchClause[302,341]
          param: Identifier[309,314] name="error"
          body: BlockStatement[316,341]
            body: ReturnStatement[320,338]
              argument: MemberExpression[327,337]
                object: Identifier[327,332] name="error"
                property: Identifier[333,337] name="name"
  body[5]: ExpressionStatement[344,403]
    expression: CallExpression[344,402]
      callee: MemberExpression[344,355]
        object: Identifier[344,351] name="console"
        property: Identifier[352,355] name="log"
      arguments[0]: CallExpression[356,366]
        callee: Identifier[356,363] name="negated"
        arguments: Literal[364,365] value=1 raw="1"
      arguments[1]: CallExpression[368,380]
        callee: Identifier[368,374] name="signed"
        arguments[0]: Literal[375,376] value=1 raw="1"
        arguments[1]: Literal[378,379] value=4 raw="4"
      arguments[2]: CallExpression[382,391]
        callee: Identifier[382,388] name="voided"
        arguments: Literal[389,390] value=1 raw="1"
      arguments[3]: CallExpression[393,401]
        callee: Identifier[393,398] name="typed"
        arguments: Literal[399,400] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var source = { value: 3, flag: "" };
function negated(value) {
  return !(value = source.flag);
}
function signed(value, other) {
  return -(value = other);
}
function voided(value) {
  return void (value = source.value);
}
function typed(value) {
  try {
    return typeof (value = notDeclaredAnywhere);
  } catch (error) {
    return error.name;
  }
}
console.log(negated(1), signed(1, 4), voided(1), typed(1));
```

## prints {"mode":"minify"}: code

```
var source={value:3,flag:""};function negated(value){return!(value=source.flag)}function signed(value,other){return-(value=other)}function voided(value){return void(value=source.value)}function typed(value){try{return typeof(value=notDeclaredAnywhere)}catch(error){return error.name}}console.log(negated(1),signed(1,4),voided(1),typed(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var source={value:3,flag:""};function negated(value){return!source.flag}function signed(value,other){return-other}function voided(value){source.value}function typed(value){try{return typeof(value=notDeclaredAnywhere)}catch(error){return error.name}}console.log(negated(1),signed(1,4),voided(1),typed(1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var source={value:3,flag:""};function negated(e){return!source.flag}function signed(e,r){return-r}function voided(e){source.value}function typed(e){try{return typeof(e=notDeclaredAnywhere)}catch(e){return e.name}}console.log(negated(1),signed(1,4),voided(1),typed(1));
```

## prints {"mode":"copy"}: code

```
var source = { value: 3, flag: "" };
function negated(value) {
	return !(value = source.flag);
}
function signed(value, other) {
	return -(value = other);
}
function voided(value) {
	return void (value = source.value);
}
function typed(value) {
	try {
		return typeof (value = notDeclaredAnywhere);
	} catch (error) {
		return error.name;
	}
}
console.log(negated(1), signed(1, 4), voided(1), typed(1));

```
