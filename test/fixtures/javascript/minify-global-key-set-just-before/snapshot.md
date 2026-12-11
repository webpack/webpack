## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,26] ([26,27] name[27,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,55] ;[55,56] }[57,58] name[59,62] name[63,67] =[68,69] string[70,76|71,75]="_foo" ,[76,77] name[79,85] =[86,87] {[88,89] [[90,91] name[91,95] ][95,96] :[96,97] string[98,103|99,102]="bar" }[104,105] ;[105,106] name[107,110] name[111,115] =[116,117] string[118,124|119,123]="_foo" ,[124,125] name[127,131] =[132,133] new[134,137] ([138,139] class[139,144] {[145,146] name[149,152] [[153,154] name[154,158] ][158,159] ([159,160] )[160,161] {[162,163] return[167,173] string[174,179|175,178]="got" ;[179,180] }[183,184] }[186,187] )[187,188] ([188,189] )[189,190] ;[190,191] name[192,195] name[196,201] =[202,203] string[204,210|205,209]="_foo" ,[210,211] name[213,217] =[218,219] class[220,225] {[226,227] name[230,236] [[237,238] name[238,243] ][243,244] =[245,246] string[247,255|248,254]="static" ;[255,256] }[258,259] ;[259,260] name[261,264] name[265,269] =[270,271] string[272,278|273,277]="_foo" ,[278,279] name[281,286] =[287,288] {[289,290] name[291,296] :[296,297] name[298,300] ([300,301] string[301,304|302,303]="x" )[304,305] ,[305,306] [[307,308] name[308,312] ][312,313] :[313,314] string[315,321|316,320]="kept" }[322,323] ;[323,324] var[325,328] name[329,336] =[337,338] string[339,345|340,344]="_foo" ,[345,346] name[348,356] =[357,358] {[359,360] [[361,362] name[362,369] ][369,370] :[370,371] string[372,377|373,376]="var" }[378,379] ;[379,380] name[381,384] name[385,389] =[390,391] string[392,398|393,397]="_foo" ,[398,399] name[401,409] =[410,411] class[412,417] extends[418,425] name[426,432] {[433,434] [[437,438] name[438,442] ][442,443] ([443,444] )[444,445] {[446,447] }[447,448] }[450,451] ;[451,452] name[453,460] .[460,461] name[461,464] ([464,465] name[467,473] [[473,474] name[474,476] ([476,477] string[477,483|478,482]="_foo" )[483,484] ][484,485] ,[485,486] name[488,492] .[492,493] name[493,497] ,[497,498] name[500,504] .[504,505] name[505,509] ,[509,510] name[512,517] .[517,518] name[518,522] ,[522,523] name[525,533] .[533,534] name[534,538] ,[538,539] typeof[541,547] name[548,556] .[556,557] name[557,566] .[566,567] name[567,571] ,[571,572] name[574,579] )[580,581] ;[581,582] end=583
```

## parses: tree

```
Program[0,583] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,58]
    id: Identifier[24,26] name="id"
    params: Identifier[27,30] name="key"
    body: BlockStatement[32,58]
      body[0]: ExpressionStatement[35,43]
        expression: UpdateExpression[35,42] operator="++"
          argument: Identifier[35,40] name="calls"
      body[1]: ReturnStatement[45,56]
        argument: Identifier[52,55] name="key"
  body[2]: VariableDeclaration[59,106] kind="let"
    declarations[0]: VariableDeclarator[63,76]
      id: Identifier[63,67] name="prop"
      init: Literal[70,76] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[79,105]
      id: Identifier[79,85] name="object"
      init: ObjectExpression[88,105]
        properties: Property[90,103] computed kind="init"
          key: Identifier[91,95] name="prop"
          value: Literal[98,103] value="bar" raw="\"bar\""
  body[3]: VariableDeclaration[107,191] kind="let"
    declarations[0]: VariableDeclarator[111,124]
      id: Identifier[111,115] name="name"
      init: Literal[118,124] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[127,190]
      id: Identifier[127,131] name="made"
      init: NewExpression[134,190]
        callee: ClassExpression[139,187]
          body: ClassBody[145,187]
            body: MethodDefinition[149,184] computed kind="get"
              key: Identifier[154,158] name="name"
              value: FunctionExpression[159,184]
                body: BlockStatement[162,184]
                  body: ReturnStatement[167,180]
                    argument: Literal[174,179] value="got" raw="\"got\""
  body[4]: VariableDeclaration[192,260] kind="let"
    declarations[0]: VariableDeclarator[196,210]
      id: Identifier[196,201] name="field"
      init: Literal[204,210] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[213,259]
      id: Identifier[213,217] name="held"
      init: ClassExpression[220,259]
        body: ClassBody[226,259]
          body: PropertyDefinition[230,256] computed static
            key: Identifier[238,243] name="field"
            value: Literal[247,255] value="static" raw="\"static\""
  body[5]: VariableDeclaration[261,324] kind="let"
    declarations[0]: VariableDeclarator[265,278]
      id: Identifier[265,269] name="late"
      init: Literal[272,278] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[281,323]
      id: Identifier[281,286] name="later"
      init: ObjectExpression[289,323]
        properties[0]: Property[291,305] kind="init"
          key: Identifier[291,296] name="first"
          value: CallExpression[298,305]
            callee: Identifier[298,300] name="id"
            arguments: Literal[301,304] value="x" raw="\"x\""
        properties[1]: Property[307,321] computed kind="init"
          key: Identifier[308,312] name="late"
          value: Literal[315,321] value="kept" raw="\"kept\""
  body[6]: VariableDeclaration[325,380] kind="var"
    declarations[0]: VariableDeclarator[329,345]
      id: Identifier[329,336] name="hoisted"
      init: Literal[339,345] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[348,379]
      id: Identifier[348,356] name="accessed"
      init: ObjectExpression[359,379]
        properties: Property[361,377] computed kind="init"
          key: Identifier[362,369] name="hoisted"
          value: Literal[372,377] value="var" raw="\"var\""
  body[7]: VariableDeclaration[381,452] kind="let"
    declarations[0]: VariableDeclarator[385,398]
      id: Identifier[385,389] name="base"
      init: Literal[392,398] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[401,451]
      id: Identifier[401,409] name="heritage"
      init: ClassExpression[412,451]
        superClass: Identifier[426,432] name="Object"
        body: ClassBody[433,451]
          body: MethodDefinition[437,448] computed kind="method"
            key: Identifier[438,442] name="base"
            value: FunctionExpression[443,448]
              body: BlockStatement[446,448]
  body[8]: ExpressionStatement[453,582]
    expression: CallExpression[453,581]
      callee: MemberExpression[453,464]
        object: Identifier[453,460] name="console"
        property: Identifier[461,464] name="log"
      arguments[0]: MemberExpression[467,485] computed
        object: Identifier[467,473] name="object"
        property: CallExpression[474,484]
          callee: Identifier[474,476] name="id"
          arguments: Literal[477,483] value="_foo" raw="\"_foo\""
      arguments[1]: MemberExpression[488,497]
        object: Identifier[488,492] name="made"
        property: Identifier[493,497] name="_foo"
      arguments[2]: MemberExpression[500,509]
        object: Identifier[500,504] name="held"
        property: Identifier[505,509] name="_foo"
      arguments[3]: MemberExpression[512,522]
        object: Identifier[512,517] name="later"
        property: Identifier[518,522] name="_foo"
      arguments[4]: MemberExpression[525,538]
        object: Identifier[525,533] name="accessed"
        property: Identifier[534,538] name="_foo"
      arguments[5]: UnaryExpression[541,571] prefix operator="typeof"
        argument: MemberExpression[548,571]
          object: MemberExpression[548,566]
            object: Identifier[548,556] name="heritage"
            property: Identifier[557,566] name="prototype"
          property: Identifier[567,571] name="_foo"
      arguments[6]: Identifier[574,579] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function id(key) {
  calls++;
  return key;
}
let prop = "_foo", object = { [prop]: "bar" };
let name = "_foo",
made =
  new class {
    get [name]() {
      return "got";
    }
  };
let field = "_foo",
held =
  class {
    static [field]="static";
  };
let late = "_foo", later = { first: id("x"), [late]: "kept" };
var hoisted = "_foo", accessed = { [hoisted]: "var" };
let base = "_foo",
heritage =
  class extends Object {
    [base]() {}
  };
console.log(
  object[id("_foo")],
  made._foo,
  held._foo,
  later._foo,
  accessed._foo,
  typeof heritage.prototype._foo,
  calls
);
```

## prints {"mode":"minify"}: code

```
var calls=0;function id(key){calls++;return key}let prop="_foo",object={[prop]:"bar"};let name="_foo",made=new class{get[name](){return"got"}};let field="_foo",held=class{static[field]="static"};let late="_foo",later={first:id("x"),[late]:"kept"};var hoisted="_foo",accessed={[hoisted]:"var"};let base="_foo",heritage=class extends Object{[base](){}};console.log(object[id("_foo")],made._foo,held._foo,later._foo,accessed._foo,typeof heritage.prototype._foo,calls);
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var calls=0;function id(key){return calls++,key}let prop="_foo",object={_foo:"bar"},name="_foo",made=new class{get _foo(){return"got"}},field="_foo",held=class{static _foo="static"},late="_foo",later={first:id("x"),[late]:"kept"};var hoisted="_foo",accessed={[hoisted]:"var"};let base="_foo",heritage=class extends Object{[base](){}};console.log(object[id("_foo")],made._foo,held._foo,later._foo,accessed._foo,typeof heritage.prototype._foo,calls);
```

## prints {"mode":"minify","sourceType":"script","compress":{}}: code

```
var calls=0;function id(e){return calls++,e}let prop="_foo",object={_foo:"bar"},name="_foo",made=new class{get _foo(){return"got"}},field="_foo",held=class{static _foo="static"},late="_foo",later={first:id("x"),[late]:"kept"};var hoisted="_foo",accessed={[hoisted]:"var"};let base="_foo",heritage=class extends Object{[base](){}};console.log(object[id("_foo")],made._foo,held._foo,later._foo,accessed._foo,typeof heritage.prototype._foo,calls);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function id(key) {
	calls++;
	return key;
}
let prop = "_foo",
	object = { [prop]: "bar" };
let name = "_foo",
	made = new (class {
		get [name]() {
			return "got";
		}
	})();
let field = "_foo",
	held = class {
		static [field] = "static";
	};
let late = "_foo",
	later = { first: id("x"), [late]: "kept" };
var hoisted = "_foo",
	accessed = { [hoisted]: "var" };
let base = "_foo",
	heritage = class extends Object {
		[base]() {}
	};
console.log(
	object[id("_foo")],
	made._foo,
	held._foo,
	later._foo,
	accessed._foo,
	typeof heritage.prototype._foo,
	calls
);

```
