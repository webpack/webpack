## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] )[30,31] {[32,33] const[35,40] name[41,45] =[46,47] new[48,51] ([52,53] class[53,58] {[59,60] name[63,68] ([68,69] )[69,70] {[71,72] return[76,82] ([83,84] )[84,85] =>[86,88] name[89,92] .[92,93] name[93,97] ([97,98] typeof[98,104] this[105,109] )[109,110] ;[110,111] }[114,115] }[117,118] )[118,119] ([119,120] )[120,121] ;[121,122] const[124,129] name[130,135] =[136,137] name[138,142] .[142,143] name[143,148] ([148,149] )[149,150] ;[150,151] name[153,158] ([158,159] )[159,160] ;[160,161] }[162,163] function[164,172] name[173,179] ([179,180] name[180,185] )[185,186] {[187,188] var[190,193] name[194,200] =[201,202] name[203,208] *[209,210] name[211,216] +/-[217,218] name[219,224] ,[224,225] name[228,233] =[234,235] name[236,242] ,[242,243] name[246,251] =[252,253] num[254,255] ;[255,256] name[258,261] .[261,262] name[262,266] ([266,267] name[267,272] +/-[273,274] name[275,280] )[280,281] ;[281,282] }[283,284] name[285,288] name[289,294] =[295,296] {[297,298] name[300,303] name[304,308] ([308,309] )[309,310] {[311,312] return[315,321] name[322,325] .[325,326] name[326,330] ([330,331] string[331,337|332,336]="read" )[337,338] ;[338,339] }[341,342] }[343,344] ;[344,345] name[346,349] name[350,356] =[357,358] {[359,360] name[361,370] :[370,371] name[372,377] }[378,379] ;[379,380] name[381,384] name[385,391] =[392,393] name[394,397] .[397,398] name[398,403] ;[403,404] name[405,411] .[411,412] name[412,416] ;[416,417] name[418,424] ([424,425] )[425,426] ;[426,427] name[428,434] ([434,435] num[435,436] )[436,437] ;[437,438] name[439,446] .[446,447] name[447,450] ([450,451] typeof[451,457] name[458,463] ,[463,464] name[465,468] .[468,469] name[469,473] ([473,474] )[474,475] )[475,476] ;[476,477] end=478
```

## parses: tree

```
Program[0,478] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,163]
    id: Identifier[23,29] name="called"
    body: BlockStatement[32,163]
      body[0]: VariableDeclaration[35,122] kind="const"
        declarations: VariableDeclarator[41,121]
          id: Identifier[41,45] name="made"
          init: NewExpression[48,121]
            callee: ClassExpression[53,118]
              body: ClassBody[59,118]
                body: MethodDefinition[63,115] kind="method"
                  key: Identifier[63,68] name="start"
                  value: FunctionExpression[68,115]
                    body: BlockStatement[71,115]
                      body: ReturnStatement[76,111]
                        argument: ArrowFunctionExpression[83,110] expression
                          body: CallExpression[89,110]
                            callee: MemberExpression[89,97]
                              object: Identifier[89,92] name="log"
                              property: Identifier[93,97] name="push"
                            arguments: UnaryExpression[98,109] prefix operator="typeof"
                              argument: ThisExpression[105,109]
      body[1]: VariableDeclaration[124,151] kind="const"
        declarations: VariableDeclarator[130,150]
          id: Identifier[130,135] name="start"
          init: CallExpression[138,150]
            callee: MemberExpression[138,148]
              object: Identifier[138,142] name="made"
              property: Identifier[143,148] name="start"
      body[2]: ExpressionStatement[153,161]
        expression: CallExpression[153,160]
          callee: Identifier[153,158] name="start"
  body[2]: FunctionDeclaration[164,284]
    id: Identifier[173,179] name="summed"
    params: Identifier[180,185] name="value"
    body: BlockStatement[187,284]
      body[0]: VariableDeclaration[190,256] kind="var"
        declarations[0]: VariableDeclarator[194,224]
          id: Identifier[194,200] name="square"
          init: BinaryExpression[203,224] operator="-"
            left: BinaryExpression[203,216] operator="*"
              left: Identifier[203,208] name="value"
              right: Identifier[211,216] name="value"
            right: Identifier[219,224] name="value"
        declarations[1]: VariableDeclarator[228,242]
          id: Identifier[228,233] name="alias"
          init: Identifier[236,242] name="square"
        declarations[2]: VariableDeclarator[246,255]
          id: Identifier[246,251] name="seven"
          init: Literal[254,255] value=7 raw="7"
      body[1]: ExpressionStatement[258,282]
        expression: CallExpression[258,281]
          callee: MemberExpression[258,266]
            object: Identifier[258,261] name="log"
            property: Identifier[262,266] name="push"
          arguments: BinaryExpression[267,280] operator="+"
            left: Identifier[267,272] name="alias"
            right: Identifier[275,280] name="seven"
  body[3]: VariableDeclaration[285,345] kind="let"
    declarations: VariableDeclarator[289,344]
      id: Identifier[289,294] name="proto"
      init: ObjectExpression[297,344]
        properties: Property[300,342] kind="get"
          key: Identifier[304,308] name="read"
          value: FunctionExpression[308,342]
            body: BlockStatement[311,342]
              body: ReturnStatement[315,339]
                argument: CallExpression[322,338]
                  callee: MemberExpression[322,330]
                    object: Identifier[322,325] name="log"
                    property: Identifier[326,330] name="push"
                  arguments: Literal[331,337] value="read" raw="\"read\""
  body[4]: VariableDeclaration[346,380] kind="let"
    declarations: VariableDeclarator[350,379]
      id: Identifier[350,356] name="object"
      init: ObjectExpression[359,379]
        properties: Property[361,377] kind="init"
          key: Identifier[361,370] name="__proto__"
          value: Identifier[372,377] name="proto"
  body[5]: VariableDeclaration[381,404] kind="let"
    declarations: VariableDeclarator[385,403]
      id: Identifier[385,391] name="unused"
      init: MemberExpression[394,403]
        object: Identifier[394,397] name="log"
        property: Identifier[398,403] name="first"
  body[6]: ExpressionStatement[405,417]
    expression: MemberExpression[405,416]
      object: Identifier[405,411] name="object"
      property: Identifier[412,416] name="read"
  body[7]: ExpressionStatement[418,427]
    expression: CallExpression[418,426]
      callee: Identifier[418,424] name="called"
  body[8]: ExpressionStatement[428,438]
    expression: CallExpression[428,437]
      callee: Identifier[428,434] name="summed"
      arguments: Literal[435,436] value=3 raw="3"
  body[9]: ExpressionStatement[439,477]
    expression: CallExpression[439,476]
      callee: MemberExpression[439,450]
        object: Identifier[439,446] name="console"
        property: Identifier[447,450] name="log"
      arguments[0]: UnaryExpression[451,463] prefix operator="typeof"
        argument: Identifier[458,463] name="proto"
      arguments[1]: CallExpression[465,475]
        callee: MemberExpression[465,473]
          object: Identifier[465,468] name="log"
          property: Identifier[469,473] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function called() {
  const made =
    new class {
      start() {
        return () => log.push(typeof this);
      }
    }();
  const start = made.start();
  start();
}
function summed(value) {
  var square = value * value - value, alias = square, seven = 7;
  log.push(alias + seven);
}
let proto = {
  get read() {
    return log.push("read");
  },
};
let object = { __proto__: proto };
let unused = log.first;
object.read;
called();
summed(3);
console.log(typeof proto, log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function called(){const made=new class{start(){return()=>log.push(typeof this)}};const start=made.start();start()}function summed(value){var square=value*value-value,alias=square,seven=7;log.push(alias+seven)}let proto={get read(){return log.push("read")}};let object={__proto__:proto};let unused=log.first;object.read;called();summed(3);console.log(typeof proto,log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];let proto={get read(){return log.push("read")}};log.first,{__proto__:proto}.read;(new class{start(){return()=>log.push(typeof this)}}).start()();var square=6;log.push(square+7),console.log("object",log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function called(){(new class{start(){return()=>log.push(typeof this)}}).start()()}function summed(e){var t=e*e-e;log.push(t+7)}let proto={get read(){return log.push("read")}},object={__proto__:proto},unused=log.first;object.read,called(),summed(3),console.log(typeof proto,log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function called() {
	const made = new (class {
		start() {
			return () => log.push(typeof this);
		}
	})();
	const start = made.start();
	start();
}
function summed(value) {
	var square = value * value - value,
		alias = square,
		seven = 7;
	log.push(alias + seven);
}
let proto = {
	get read() {
		return log.push("read");
	}
};
let object = { __proto__: proto };
let unused = log.first;
object.read;
called();
summed(3);
console.log(typeof proto, log.join());

```
