## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] )[34,35] {[36,37] return[39,45] typeof[46,52] typeof[53,59] name[60,65] ;[65,66] }[67,68] function[69,77] name[78,88] ([88,89] )[89,90] {[91,92] return[94,100] typeof[101,107] typeof[108,114] name[115,134] ;[134,135] }[136,137] function[138,146] name[147,153] ([153,154] name[154,159] )[159,160] {[161,162] return[164,170] typeof[171,177] ([178,179] name[179,184] +/-[185,186] string[187,191|188,190]="px" )[191,192] ;[192,193] }[194,195] function[196,204] name[205,211] ([211,212] )[212,213] {[214,215] return[217,223] typeof[224,230] ([231,232] name[232,238] ([238,239] name[239,242] .[242,243] name[243,247] ([247,248] num[248,249] )[249,250] )[250,251] +/-[252,253] string[254,256|255,255]="" )[256,257] ;[257,258] }[259,260] function[261,269] name[270,279] ([279,280] )[280,281] {[282,283] try[285,288] {[289,290] return[293,299] typeof[300,306] typeof[307,313] name[314,319] ;[319,320] }[322,323] catch[324,329] ([330,331] name[331,336] )[336,337] {[338,339] return[342,348] name[349,354] .[354,355] name[355,359] ;[359,360] }[362,363] name[365,368] name[369,374] ;[374,375] }[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,395] ([395,396] num[396,397] )[397,398] ,[398,399] name[400,410] ([410,411] )[411,412] ,[412,413] name[414,420] ([420,421] num[421,422] )[422,423] ,[423,424] name[425,431] ([431,432] )[432,433] ,[433,434] name[435,444] ([444,445] )[445,446] ,[446,447] name[448,451] )[451,452] ;[452,453] end=454
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,68]
    id: Identifier[23,28] name="twice"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,68]
      body: ReturnStatement[39,66]
        argument: UnaryExpression[46,65] prefix operator="typeof"
          argument: UnaryExpression[53,65] prefix operator="typeof"
            argument: Identifier[60,65] name="value"
  body[2]: FunctionDeclaration[69,137]
    id: Identifier[78,88] name="undeclared"
    body: BlockStatement[91,137]
      body: ReturnStatement[94,135]
        argument: UnaryExpression[101,134] prefix operator="typeof"
          argument: UnaryExpression[108,134] prefix operator="typeof"
            argument: Identifier[115,134] name="notDeclaredAnywhere"
  body[3]: FunctionDeclaration[138,195]
    id: Identifier[147,153] name="joined"
    params: Identifier[154,159] name="value"
    body: BlockStatement[161,195]
      body: ReturnStatement[164,193]
        argument: UnaryExpression[171,192] prefix operator="typeof"
          argument: BinaryExpression[179,191] operator="+"
            left: Identifier[179,184] name="value"
            right: Literal[187,191] value="px" raw="\"px\""
  body[4]: FunctionDeclaration[196,260]
    id: Identifier[205,211] name="called"
    body: BlockStatement[214,260]
      body: ReturnStatement[217,258]
        argument: UnaryExpression[224,257] prefix operator="typeof"
          argument: BinaryExpression[232,256] operator="+"
            left: CallExpression[232,251]
              callee: Identifier[232,238] name="String"
              arguments: CallExpression[239,250]
                callee: MemberExpression[239,247]
                  object: Identifier[239,242] name="log"
                  property: Identifier[243,247] name="push"
                arguments: Literal[248,249] value=1 raw="1"
            right: Literal[254,256] raw="\"\""
  body[5]: FunctionDeclaration[261,377]
    id: Identifier[270,279] name="beforeLet"
    body: BlockStatement[282,377]
      body[0]: TryStatement[285,363]
        block: BlockStatement[289,323]
          body: ReturnStatement[293,320]
            argument: UnaryExpression[300,319] prefix operator="typeof"
              argument: UnaryExpression[307,319] prefix operator="typeof"
                argument: Identifier[314,319] name="later"
        handler: CatchClause[324,363]
          param: Identifier[331,336] name="error"
          body: BlockStatement[338,363]
            body: ReturnStatement[342,360]
              argument: MemberExpression[349,359]
                object: Identifier[349,354] name="error"
                property: Identifier[355,359] name="name"
      body[1]: VariableDeclaration[365,375] kind="let"
        declarations: VariableDeclarator[369,374]
          id: Identifier[369,374] name="later"
  body[6]: ExpressionStatement[378,453]
    expression: CallExpression[378,452]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments[0]: CallExpression[390,398]
        callee: Identifier[390,395] name="twice"
        arguments: Literal[396,397] value=1 raw="1"
      arguments[1]: CallExpression[400,412]
        callee: Identifier[400,410] name="undeclared"
      arguments[2]: CallExpression[414,423]
        callee: Identifier[414,420] name="joined"
        arguments: Literal[421,422] value=2 raw="2"
      arguments[3]: CallExpression[425,433]
        callee: Identifier[425,431] name="called"
      arguments[4]: CallExpression[435,446]
        callee: Identifier[435,444] name="beforeLet"
      arguments[5]: Identifier[448,451] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function twice(value) {
  return typeof typeof value;
}
function undeclared() {
  return typeof typeof notDeclaredAnywhere;
}
function joined(value) {
  return typeof (value + "px");
}
function called() {
  return typeof (String(log.push(1)) + "");
}
function beforeLet() {
  try {
    return typeof typeof later;
  } catch (error) {
    return error.name;
  }
  let later;
}
console.log(twice(1), undeclared(), joined(2), called(), beforeLet(), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function twice(value){return typeof typeof value}function undeclared(){return typeof typeof notDeclaredAnywhere}function joined(value){return typeof(value+"px")}function called(){return typeof(String(log.push(1))+"")}function beforeLet(){try{return typeof typeof later}catch(error){return error.name}let later}console.log(twice(1),undeclared(),joined(2),called(),beforeLet(),log);
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
var log=[];function twice(value){return"string"}function undeclared(){return"string"}function joined(value){return typeof(value+"px")}function called(){return typeof(String(log.push(1))+"")}function beforeLet(){try{return typeof typeof later}catch(error){return error.name}let later}console.log(twice(1),undeclared(),joined(2),called(),beforeLet(),log);
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":true}: code

```
var log=[];function twice(e){return"string"}function undeclared(){return"string"}function joined(e){return typeof(e+"px")}function called(){return typeof(String(log.push(1))+"")}function beforeLet(){try{return typeof typeof e}catch(e){return e.name}let e}console.log(twice(1),undeclared(),joined(2),called(),beforeLet(),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function twice(value) {
	return typeof typeof value;
}
function undeclared() {
	return typeof typeof notDeclaredAnywhere;
}
function joined(value) {
	return typeof (value + "px");
}
function called() {
	return typeof (String(log.push(1)) + "");
}
function beforeLet() {
	try {
		return typeof typeof later;
	} catch (error) {
		return error.name;
	}
	let later;
}
console.log(twice(1), undeclared(), joined(2), called(), beforeLet(), log);

```
