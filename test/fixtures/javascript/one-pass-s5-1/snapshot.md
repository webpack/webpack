## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] name[31,36] .[36,37] name[37,41] ;[41,42] }[43,44] function[45,53] name[54,62] ([62,63] )[63,64] {[65,66] var[68,71] name[72,76] =[77,78] function[79,87] ([88,89] )[89,90] {[91,92] }[92,93] ;[93,94] return[96,102] name[103,107] ([107,108] name[108,112] )[112,113] ;[113,114] }[115,116] function[117,125] name[126,133] ([133,134] )[134,135] {[136,137] var[139,142] name[143,147] =[148,149] class[150,155] {[156,157] }[157,158] ;[158,159] return[161,167] name[168,172] .[172,173] name[173,177] ;[177,178] }[179,180] function[181,189] name[190,196] ([196,197] )[197,198] {[199,200] var[202,205] name[206,210] =[211,212] ([213,214] )[214,215] =>[216,218] num[219,220] ;[220,221] return[223,229] [[230,231] name[231,235] ][235,236] [[236,237] num[237,238] ][238,239] .[239,240] name[240,244] ;[244,245] }[246,247] function[248,256] name[257,267] ([267,268] )[268,269] {[270,271] var[273,276] name[277,281] =[282,283] function[284,292] ([293,294] )[294,295] {[296,297] }[297,298] ;[298,299] return[301,307] {[308,309] name[310,315] :[315,316] name[317,321] }[322,323] .[323,324] name[324,329] .[329,330] name[330,334] ;[334,335] }[336,337] function[338,346] name[347,353] ([353,354] )[354,355] {[356,357] var[359,362] name[363,367] =[368,369] function[370,378] ([379,380] )[380,381] {[382,383] return[386,392] string[393,401|394,400]="called" ;[401,402] }[404,405] ;[405,406] return[408,414] name[415,419] ([419,420] )[420,421] ;[421,422] }[423,424] function[425,433] name[434,440] ([440,441] )[441,442] {[443,444] var[446,449] name[450,454] =[455,456] ([457,458] name[458,463] )[463,464] =>[465,467] name[468,473] [[473,474] num[474,475] ][475,476] ;[476,477] return[479,485] name[486,490] `[490,491] template[491,497] `[497,498] ;[498,499] }[500,501] function[502,510] name[511,517] ([517,518] )[518,519] {[520,521] var[523,526] name[527,531] =[532,533] function[534,542] ([543,544] )[544,545] {[546,547] return[550,556] name[557,566] .[566,567] name[567,573] .[573,574] name[574,578] ;[578,579] }[581,582] ;[582,583] return[585,591] name[592,596] ([596,597] )[597,598] ;[598,599] }[600,601] function[602,610] name[611,621] ([621,622] )[622,623] {[624,625] var[627,630] name[631,635] =[636,637] class[638,643] {[644,645] name[648,654] {[655,656] name[660,667] .[667,668] name[668,671] ([671,672] string[672,680|673,679]="static" ,[680,681] this[682,686] .[686,687] name[687,691] )[691,692] ;[692,693] }[696,697] }[699,700] ;[700,701] try[703,706] {[707,708] name[711,715] ([715,716] )[716,717] ;[717,718] }[720,721] catch[722,727] ([728,729] name[729,734] )[734,735] {[736,737] return[740,746] name[747,752] .[752,753] name[753,764] .[764,765] name[765,769] ;[769,770] }[772,773] }[774,775] name[776,783] .[783,784] name[784,787] ([787,788] name[788,796] ([796,797] )[797,798] ,[798,799] name[800,807] ([807,808] )[808,809] ,[809,810] name[811,817] ([817,818] )[818,819] ,[819,820] name[821,831] ([831,832] )[832,833] ,[833,834] name[835,841] ([841,842] )[842,843] ,[843,844] name[845,851] ([851,852] )[852,853] ,[853,854] name[855,861] ([861,862] )[862,863] ,[863,864] name[865,875] ([875,876] )[876,877] )[877,878] ;[878,879] end=880
```

## parses: tree

```
Program[0,880] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,13] name="show"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,44]
      body: ReturnStatement[24,42]
        argument: MemberExpression[31,41]
          object: Identifier[31,36] name="value"
          property: Identifier[37,41] name="name"
  body[1]: FunctionDeclaration[45,116]
    id: Identifier[54,62] name="declared"
    body: BlockStatement[65,116]
      body[0]: VariableDeclaration[68,94] kind="var"
        declarations: VariableDeclarator[72,93]
          id: Identifier[72,76] name="made"
          init: FunctionExpression[79,93]
            body: BlockStatement[91,93]
      body[1]: ReturnStatement[96,114]
        argument: CallExpression[103,113]
          callee: Identifier[103,107] name="show"
          arguments: Identifier[108,112] name="made"
  body[2]: FunctionDeclaration[117,180]
    id: Identifier[126,133] name="classes"
    body: BlockStatement[136,180]
      body[0]: VariableDeclaration[139,159] kind="var"
        declarations: VariableDeclarator[143,158]
          id: Identifier[143,147] name="made"
          init: ClassExpression[150,158]
            body: ClassBody[156,158]
      body[1]: ReturnStatement[161,178]
        argument: MemberExpression[168,177]
          object: Identifier[168,172] name="made"
          property: Identifier[173,177] name="name"
  body[3]: FunctionDeclaration[181,247]
    id: Identifier[190,196] name="arrows"
    body: BlockStatement[199,247]
      body[0]: VariableDeclaration[202,221] kind="var"
        declarations: VariableDeclarator[206,220]
          id: Identifier[206,210] name="made"
          init: ArrowFunctionExpression[213,220] expression
            body: Literal[219,220] value=1 raw="1"
      body[1]: ReturnStatement[223,245]
        argument: MemberExpression[230,244]
          object: MemberExpression[230,239] computed
            object: ArrayExpression[230,236]
              elements: Identifier[231,235] name="made"
            property: Literal[237,238] value=0 raw="0"
          property: Identifier[240,244] name="name"
  body[4]: FunctionDeclaration[248,337]
    id: Identifier[257,267] name="properties"
    body: BlockStatement[270,337]
      body[0]: VariableDeclaration[273,299] kind="var"
        declarations: VariableDeclarator[277,298]
          id: Identifier[277,281] name="made"
          init: FunctionExpression[284,298]
            body: BlockStatement[296,298]
      body[1]: ReturnStatement[301,335]
        argument: MemberExpression[308,334]
          object: MemberExpression[308,329]
            object: ObjectExpression[308,323]
              properties: Property[310,321] kind="init"
                key: Identifier[310,315] name="other"
                value: Identifier[317,321] name="made"
            property: Identifier[324,329] name="other"
          property: Identifier[330,334] name="name"
  body[5]: FunctionDeclaration[338,424]
    id: Identifier[347,353] name="called"
    body: BlockStatement[356,424]
      body[0]: VariableDeclaration[359,406] kind="var"
        declarations: VariableDeclarator[363,405]
          id: Identifier[363,367] name="made"
          init: FunctionExpression[370,405]
            body: BlockStatement[382,405]
              body: ReturnStatement[386,402]
                argument: Literal[393,401] value="called" raw="\"called\""
      body[1]: ReturnStatement[408,422]
        argument: CallExpression[415,421]
          callee: Identifier[415,419] name="made"
  body[6]: FunctionDeclaration[425,501]
    id: Identifier[434,440] name="tagged"
    body: BlockStatement[443,501]
      body[0]: VariableDeclaration[446,477] kind="var"
        declarations: VariableDeclarator[450,476]
          id: Identifier[450,454] name="made"
          init: ArrowFunctionExpression[457,476] expression
            params: Identifier[458,463] name="parts"
            body: MemberExpression[468,476] computed
              object: Identifier[468,473] name="parts"
              property: Literal[474,475] value=0 raw="0"
      body[1]: ReturnStatement[479,499]
        argument: TaggedTemplateExpression[486,498]
          tag: Identifier[486,490] name="made"
          quasi: TemplateLiteral[490,498]
            quasis: TemplateElement[491,497] value={"raw":"tagged","cooked":"tagged"} tail
  body[7]: FunctionDeclaration[502,601]
    id: Identifier[511,517] name="callee"
    body: BlockStatement[520,601]
      body[0]: VariableDeclaration[523,583] kind="var"
        declarations: VariableDeclarator[527,582]
          id: Identifier[527,531] name="made"
          init: FunctionExpression[534,582]
            body: BlockStatement[546,582]
              body: ReturnStatement[550,579]
                argument: MemberExpression[557,578]
                  object: MemberExpression[557,573]
                    object: Identifier[557,566] name="arguments"
                    property: Identifier[567,573] name="callee"
                  property: Identifier[574,578] name="name"
      body[1]: ReturnStatement[585,599]
        argument: CallExpression[592,598]
          callee: Identifier[592,596] name="made"
  body[8]: FunctionDeclaration[602,775]
    id: Identifier[611,621] name="staticName"
    body: BlockStatement[624,775]
      body[0]: VariableDeclaration[627,701] kind="var"
        declarations: VariableDeclarator[631,700]
          id: Identifier[631,635] name="made"
          init: ClassExpression[638,700]
            body: ClassBody[644,700]
              body: StaticBlock[648,697]
                body: ExpressionStatement[660,693]
                  expression: CallExpression[660,692]
                    callee: MemberExpression[660,671]
                      object: Identifier[660,667] name="console"
                      property: Identifier[668,671] name="log"
                    arguments[0]: Literal[672,680] value="static" raw="\"static\""
                    arguments[1]: MemberExpression[682,691]
                      object: ThisExpression[682,686]
                      property: Identifier[687,691] name="name"
      body[1]: TryStatement[703,773]
        block: BlockStatement[707,721]
          body: ExpressionStatement[711,718]
            expression: CallExpression[711,717]
              callee: Identifier[711,715] name="made"
        handler: CatchClause[722,773]
          param: Identifier[729,734] name="error"
          body: BlockStatement[736,773]
            body: ReturnStatement[740,770]
              argument: MemberExpression[747,769]
                object: MemberExpression[747,764]
                  object: Identifier[747,752] name="error"
                  property: Identifier[753,764] name="constructor"
                property: Identifier[765,769] name="name"
  body[9]: ExpressionStatement[776,879]
    expression: CallExpression[776,878]
      callee: MemberExpression[776,787]
        object: Identifier[776,783] name="console"
        property: Identifier[784,787] name="log"
      arguments[0]: CallExpression[788,798]
        callee: Identifier[788,796] name="declared"
      arguments[1]: CallExpression[800,809]
        callee: Identifier[800,807] name="classes"
      arguments[2]: CallExpression[811,819]
        callee: Identifier[811,817] name="arrows"
      arguments[3]: CallExpression[821,833]
        callee: Identifier[821,831] name="properties"
      arguments[4]: CallExpression[835,843]
        callee: Identifier[835,841] name="called"
      arguments[5]: CallExpression[845,853]
        callee: Identifier[845,851] name="tagged"
      arguments[6]: CallExpression[855,863]
        callee: Identifier[855,861] name="callee"
      arguments[7]: CallExpression[865,877]
        callee: Identifier[865,875] name="staticName"
```

## prints {"mode":"beautify"}: code

```
function show(value) {
  return value.name;
}
function declared() {
  var made = function () {};
  return show(made);
}
function classes() {
  var made = class {};
  return made.name;
}
function arrows() {
  var made = () => 1;
  return [made][0].name;
}
function properties() {
  var made = function () {};
  return { other: made }.other.name;
}
function called() {
  var made = function () {
    return "called";
  };
  return made();
}
function tagged() {
  var made = (parts) => parts[0];
  return made`tagged`;
}
function callee() {
  var made = function () {
    return arguments.callee.name;
  };
  return made();
}
function staticName() {
  var made = class {
    static {
      console.log("static", this.name);
    }
  };
  try {
    made();
  } catch (error) {
    return error.constructor.name;
  }
}
console.log(
  declared(),
  classes(),
  arrows(),
  properties(),
  called(),
  tagged(),
  callee(),
  staticName()
);
```

## prints {"mode":"minify"}: code

```
function show(value){return value.name}function declared(){var made=function(){};return show(made)}function classes(){var made=class{};return made.name}function arrows(){var made=()=>1;return[made][0].name}function properties(){var made=function(){};return{other:made}.other.name}function called(){var made=function(){return"called"};return made()}function tagged(){var made=parts=>parts[0];return made`tagged`}function callee(){var made=function(){return arguments.callee.name};return made()}function staticName(){var made=class{static{console.log("static",this.name)}};try{made()}catch(error){return error.constructor.name}}console.log(declared(),classes(),arrows(),properties(),called(),tagged(),callee(),staticName());
```

## prints {"mode":"copy"}: code

```
function show(value) {
	return value.name;
}
function declared() {
	var made = function () {};
	return show(made);
}
function classes() {
	var made = class {};
	return made.name;
}
function arrows() {
	var made = () => 1;
	return [made][0].name;
}
function properties() {
	var made = function () {};
	return { other: made }.other.name;
}
function called() {
	var made = function () {
		return "called";
	};
	return made();
}
function tagged() {
	var made = (parts) => parts[0];
	return made`tagged`;
}
function callee() {
	var made = function () {
		return arguments.callee.name;
	};
	return made();
}
function staticName() {
	var made = class {
		static {
			console.log("static", this.name);
		}
	};
	try {
		made();
	} catch (error) {
		return error.constructor.name;
	}
}
console.log(declared(), classes(), arrows(), properties(), called(), tagged(), callee(), staticName());

```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
function show(value){return value.name}function declared(){var made=function(){};return show(made)}function classes(){var made=class{};return made.name}function arrows(){var made=()=>1;return made.name}function properties(){var made=function(){};return made.name}function called(){return"called"}function tagged(){return(parts=>parts[0])`tagged`}function callee(){var made=function(){return arguments.callee.name};return made()}function staticName(){var made=class{static{console.log("static",this.name)}};try{made()}catch(error){return error.constructor.name}}console.log(declared(),classes(),arrows(),properties(),called(),tagged(),callee(),staticName());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function show(value){return value.name}function declared(){return show(function(){})}function classes(){return class{}.name}function arrows(){return[()=>1][0].name}function properties(){return{other:function(){}}.other.name}function called(){return"called"}function tagged(){return(parts=>parts[0])`tagged`}function callee(){return function(){return arguments.callee.name}()}function staticName(){var made=class{static{console.log("static",this.name)}};try{made()}catch(error){return error.constructor.name}}console.log(declared(),classes(),arrows(),properties(),called(),tagged(),callee(),staticName());
```
