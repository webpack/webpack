## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] name[31,36] .[36,37] name[37,41] ;[41,42] }[43,44] function[45,53] name[54,62] ([62,63] )[63,64] {[65,66] var[68,71] name[72,76] ;[76,77] name[79,83] =[84,85] function[86,94] ([95,96] )[96,97] {[98,99] }[99,100] ;[100,101] return[103,109] name[110,114] ([114,115] name[115,119] )[119,120] ;[120,121] }[122,123] function[124,132] name[133,140] ([140,141] name[141,145] )[145,146] {[147,148] return[150,156] ([157,158] name[158,162] =[163,164] function[165,173] ([174,175] )[175,176] {[177,178] }[178,179] )[179,180] .[180,181] name[181,185] ;[185,186] }[187,188] function[189,197] name[198,205] ([205,206] )[206,207] {[208,209] var[211,214] name[215,220] ;[220,221] name[223,228] =[229,230] name[231,236] =[237,238] function[239,247] ([248,249] )[249,250] {[251,252] }[252,253] ;[253,254] return[256,262] name[263,268] .[268,269] name[269,273] ;[273,274] }[275,276] function[277,285] name[286,300] ([300,301] )[301,302] {[303,304] var[306,309] name[310,314] ;[314,315] name[317,321] =[322,323] function[324,332] ([333,334] )[334,335] {[336,337] return[340,346] string[347,355|348,354]="called" ;[355,356] }[358,359] ;[359,360] return[362,368] name[369,373] ([373,374] )[374,375] ;[375,376] }[377,378] var[379,382] name[383,388] ;[388,389] name[390,397] .[397,398] name[398,401] ([401,402] name[402,410] ([410,411] )[411,412] ,[412,413] name[414,421] ([421,422] )[422,423] ,[423,424] name[425,432] ([432,433] )[433,434] ,[434,435] name[436,450] ([450,451] )[451,452] )[452,453] ;[453,454] end=455
```

## parses: tree

```
Program[0,455] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,13] name="show"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,44]
      body: ReturnStatement[24,42]
        argument: MemberExpression[31,41]
          object: Identifier[31,36] name="value"
          property: Identifier[37,41] name="name"
  body[1]: FunctionDeclaration[45,123]
    id: Identifier[54,62] name="assigned"
    body: BlockStatement[65,123]
      body[0]: VariableDeclaration[68,77] kind="var"
        declarations: VariableDeclarator[72,76]
          id: Identifier[72,76] name="made"
      body[1]: ExpressionStatement[79,101]
        expression: AssignmentExpression[79,100] operator="="
          left: Identifier[79,83] name="made"
          right: FunctionExpression[86,100]
            body: BlockStatement[98,100]
      body[2]: ReturnStatement[103,121]
        argument: CallExpression[110,120]
          callee: Identifier[110,114] name="show"
          arguments: Identifier[115,119] name="made"
  body[2]: FunctionDeclaration[124,188]
    id: Identifier[133,140] name="inPlace"
    params: Identifier[141,145] name="made"
    body: BlockStatement[147,188]
      body: ReturnStatement[150,186]
        argument: MemberExpression[157,185]
          object: AssignmentExpression[158,179] operator="="
            left: Identifier[158,162] name="made"
            right: FunctionExpression[165,179]
              body: BlockStatement[177,179]
          property: Identifier[181,185] name="name"
  body[3]: FunctionDeclaration[189,276]
    id: Identifier[198,205] name="chained"
    body: BlockStatement[208,276]
      body[0]: VariableDeclaration[211,221] kind="var"
        declarations: VariableDeclarator[215,220]
          id: Identifier[215,220] name="inner"
      body[1]: ExpressionStatement[223,254]
        expression: AssignmentExpression[223,253] operator="="
          left: Identifier[223,228] name="outer"
          right: AssignmentExpression[231,253] operator="="
            left: Identifier[231,236] name="inner"
            right: FunctionExpression[239,253]
              body: BlockStatement[251,253]
      body[2]: ReturnStatement[256,274]
        argument: MemberExpression[263,273]
          object: Identifier[263,268] name="outer"
          property: Identifier[269,273] name="name"
  body[4]: FunctionDeclaration[277,378]
    id: Identifier[286,300] name="calledAssigned"
    body: BlockStatement[303,378]
      body[0]: VariableDeclaration[306,315] kind="var"
        declarations: VariableDeclarator[310,314]
          id: Identifier[310,314] name="made"
      body[1]: ExpressionStatement[317,360]
        expression: AssignmentExpression[317,359] operator="="
          left: Identifier[317,321] name="made"
          right: FunctionExpression[324,359]
            body: BlockStatement[336,359]
              body: ReturnStatement[340,356]
                argument: Literal[347,355] value="called" raw="\"called\""
      body[2]: ReturnStatement[362,376]
        argument: CallExpression[369,375]
          callee: Identifier[369,373] name="made"
  body[5]: VariableDeclaration[379,389] kind="var"
    declarations: VariableDeclarator[383,388]
      id: Identifier[383,388] name="outer"
  body[6]: ExpressionStatement[390,454]
    expression: CallExpression[390,453]
      callee: MemberExpression[390,401]
        object: Identifier[390,397] name="console"
        property: Identifier[398,401] name="log"
      arguments[0]: CallExpression[402,412]
        callee: Identifier[402,410] name="assigned"
      arguments[1]: CallExpression[414,423]
        callee: Identifier[414,421] name="inPlace"
      arguments[2]: CallExpression[425,434]
        callee: Identifier[425,432] name="chained"
      arguments[3]: CallExpression[436,452]
        callee: Identifier[436,450] name="calledAssigned"
```

## prints {"mode":"beautify"}: code

```
function show(value) {
  return value.name;
}
function assigned() {
  var made;
  made = function () {};
  return show(made);
}
function inPlace(made) {
  return (made = function () {}).name;
}
function chained() {
  var inner;
  outer = inner = function () {};
  return outer.name;
}
function calledAssigned() {
  var made;
  made = function () {
    return "called";
  };
  return made();
}
var outer;
console.log(assigned(), inPlace(), chained(), calledAssigned());
```

## prints {"mode":"minify"}: code

```
function show(value){return value.name}function assigned(){var made;made=function(){};return show(made)}function inPlace(made){return(made=function(){}).name}function chained(){var inner;outer=inner=function(){};return outer.name}function calledAssigned(){var made;made=function(){return"called"};return made()}var outer;console.log(assigned(),inPlace(),chained(),calledAssigned());
```

## prints {"mode":"copy"}: code

```
function show(value) {
	return value.name;
}
function assigned() {
	var made;
	made = function () {};
	return show(made);
}
function inPlace(made) {
	return (made = function () {}).name;
}
function chained() {
	var inner;
	outer = inner = function () {};
	return outer.name;
}
function calledAssigned() {
	var made;
	made = function () {
		return "called";
	};
	return made();
}
var outer;
console.log(assigned(), inPlace(), chained(), calledAssigned());

```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
function show(value){return value.name}function assigned(){var made=function(){};return show(made)}function inPlace(made){return(made=function(){}).name}function chained(){var inner;return outer=inner=function(){},outer.name}function calledAssigned(){return"called"}var outer;console.log(assigned(),inPlace(),chained(),calledAssigned());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function show(value){return value.name}function assigned(){return show(function(){})}function inPlace(made){return function(){}.name}function chained(){return outer=function(){},outer.name}function calledAssigned(){return"called"}var outer;console.log(assigned(),inPlace(),chained(),calledAssigned());
```
