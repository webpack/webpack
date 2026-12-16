## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] string[13,21|14,20]="before" ;[21,22] var[23,26] name[27,31] =[32,33] {[34,35] name[37,45] ([45,46] )[46,47] {[48,49] name[52,59] .[59,60] name[60,63] ([63,64] string[64,75|65,74]="converted" )[75,76] ;[76,77] name[80,86] =[87,88] string[89,96|90,95]="after" ;[96,97] return[100,106] string[107,115|108,114]="[loud]" ;[115,116] }[118,119] }[120,121] ;[121,122] function[123,131] name[132,137] ([137,138] name[138,143] ,[143,144] name[145,150] )[150,151] {[152,153] return[155,161] string[162,165|163,164]="a" .[165,166] name[166,172] ([172,173] name[173,178] ,[178,179] name[180,185] )[185,186] ;[186,187] }[188,189] function[190,198] name[199,205] ([205,206] name[206,211] )[211,212] {[213,214] return[216,222] string[223,226|224,225]="b" .[226,227] name[227,233] ([233,234] name[234,239] ,[239,240] name[241,247] )[247,248] ;[248,249] }[250,251] function[252,260] name[261,268] ([268,269] name[269,274] )[274,275] {[276,277] var[279,282] name[283,291] =[292,293] string[294,302|295,301]="before" ;[302,303] var[305,308] name[309,315] =[316,317] {[318,319] name[322,330] ([330,331] )[331,332] {[333,334] name[338,346] =[347,348] string[349,356|350,355]="after" ;[356,357] return[361,367] name[368,374] ([374,375] name[375,380] )[380,381] ;[381,382] }[385,386] }[388,389] ;[389,390] return[392,398] string[399,402|400,401]="c" .[402,403] name[403,409] ([409,410] name[410,416] ,[416,417] name[418,426] )[426,427] ;[427,428] }[429,430] name[431,438] .[438,439] name[439,442] ([442,443] name[443,448] ([448,449] name[449,453] ,[453,454] string[455,458|456,457]="x" )[458,459] )[459,460] ;[460,461] name[462,469] .[469,470] name[470,473] ([473,474] name[474,480] ([480,481] name[481,485] )[485,486] )[486,487] ;[487,488] name[489,496] .[496,497] name[497,500] ([500,501] name[501,508] ([508,509] num[509,510] )[510,511] )[511,512] ;[512,513] end=514
```

## parses: tree

```
Program[0,514] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,10] name="shared"
      init: Literal[13,21] value="before" raw="\"before\""
  body[1]: VariableDeclaration[23,122] kind="var"
    declarations: VariableDeclarator[27,121]
      id: Identifier[27,31] name="loud"
      init: ObjectExpression[34,121]
        properties: Property[37,119] method kind="init"
          key: Identifier[37,45] name="toString"
          value: FunctionExpression[45,119]
            body: BlockStatement[48,119]
              body[0]: ExpressionStatement[52,77]
                expression: CallExpression[52,76]
                  callee: MemberExpression[52,63]
                    object: Identifier[52,59] name="console"
                    property: Identifier[60,63] name="log"
                  arguments: Literal[64,75] value="converted" raw="\"converted\""
              body[1]: ExpressionStatement[80,97]
                expression: AssignmentExpression[80,96] operator="="
                  left: Identifier[80,86] name="shared"
                  right: Literal[89,96] value="after" raw="\"after\""
              body[2]: ReturnStatement[100,116]
                argument: Literal[107,115] value="[loud]" raw="\"[loud]\""
  body[2]: FunctionDeclaration[123,189]
    id: Identifier[132,137] name="local"
    params[0]: Identifier[138,143] name="value"
    params[1]: Identifier[145,150] name="other"
    body: BlockStatement[152,189]
      body: ReturnStatement[155,187]
        argument: CallExpression[162,186]
          callee: MemberExpression[162,172]
            object: Literal[162,165] value="a" raw="\"a\""
            property: Identifier[166,172] name="concat"
          arguments[0]: Identifier[173,178] name="value"
          arguments[1]: Identifier[180,185] name="other"
  body[3]: FunctionDeclaration[190,251]
    id: Identifier[199,205] name="global"
    params: Identifier[206,211] name="value"
    body: BlockStatement[213,251]
      body: ReturnStatement[216,249]
        argument: CallExpression[223,248]
          callee: MemberExpression[223,233]
            object: Literal[223,226] value="b" raw="\"b\""
            property: Identifier[227,233] name="concat"
          arguments[0]: Identifier[234,239] name="value"
          arguments[1]: Identifier[241,247] name="shared"
  body[4]: FunctionDeclaration[252,430]
    id: Identifier[261,268] name="closure"
    params: Identifier[269,274] name="value"
    body: BlockStatement[276,430]
      body[0]: VariableDeclaration[279,303] kind="var"
        declarations: VariableDeclarator[283,302]
          id: Identifier[283,291] name="captured"
          init: Literal[294,302] value="before" raw="\"before\""
      body[1]: VariableDeclaration[305,390] kind="var"
        declarations: VariableDeclarator[309,389]
          id: Identifier[309,315] name="object"
          init: ObjectExpression[318,389]
            properties: Property[322,386] method kind="init"
              key: Identifier[322,330] name="toString"
              value: FunctionExpression[330,386]
                body: BlockStatement[333,386]
                  body[0]: ExpressionStatement[338,357]
                    expression: AssignmentExpression[338,356] operator="="
                      left: Identifier[338,346] name="captured"
                      right: Literal[349,356] value="after" raw="\"after\""
                  body[1]: ReturnStatement[361,382]
                    argument: CallExpression[368,381]
                      callee: Identifier[368,374] name="String"
                      arguments: Identifier[375,380] name="value"
      body[2]: ReturnStatement[392,428]
        argument: CallExpression[399,427]
          callee: MemberExpression[399,409]
            object: Literal[399,402] value="c" raw="\"c\""
            property: Identifier[403,409] name="concat"
          arguments[0]: Identifier[410,416] name="object"
          arguments[1]: Identifier[418,426] name="captured"
  body[5]: ExpressionStatement[431,461]
    expression: CallExpression[431,460]
      callee: MemberExpression[431,442]
        object: Identifier[431,438] name="console"
        property: Identifier[439,442] name="log"
      arguments: CallExpression[443,459]
        callee: Identifier[443,448] name="local"
        arguments[0]: Identifier[449,453] name="loud"
        arguments[1]: Literal[455,458] value="x" raw="\"x\""
  body[6]: ExpressionStatement[462,488]
    expression: CallExpression[462,487]
      callee: MemberExpression[462,473]
        object: Identifier[462,469] name="console"
        property: Identifier[470,473] name="log"
      arguments: CallExpression[474,486]
        callee: Identifier[474,480] name="global"
        arguments: Identifier[481,485] name="loud"
  body[7]: ExpressionStatement[489,513]
    expression: CallExpression[489,512]
      callee: MemberExpression[489,500]
        object: Identifier[489,496] name="console"
        property: Identifier[497,500] name="log"
      arguments: CallExpression[501,511]
        callee: Identifier[501,508] name="closure"
        arguments: Literal[509,510] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var shared = "before";
var loud =
  {
    toString() {
      console.log("converted");
      shared = "after";
      return "[loud]";
    }
  };
function local(value, other) {
  return "a".concat(value, other);
}
function global(value) {
  return "b".concat(value, shared);
}
function closure(value) {
  var captured = "before";
  var object =
    {
      toString() {
        captured = "after";
        return String(value);
      }
    };
  return "c".concat(object, captured);
}
console.log(local(loud, "x"));
console.log(global(loud));
console.log(closure(1));
```

## prints {"mode":"minify"}: code

```
var shared="before";var loud={toString(){console.log("converted");shared="after";return"[loud]"}};function local(value,other){return"a".concat(value,other)}function global(value){return"b".concat(value,shared)}function closure(value){var captured="before";var object={toString(){captured="after";return String(value)}};return"c".concat(object,captured)}console.log(local(loud,"x"));console.log(global(loud));console.log(closure(1));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var shared=`before`,loud={toString:()=>(console.log(`converted`),shared=`after`,`[loud]`)};function local(value,other){return`a${value}${other}`}function global(value){return`b`.concat(value,shared)}function closure(value){var captured=`before`;return`c`.concat({toString:()=>(captured=`after`,String(value))},captured)}console.log(local(loud,`x`)),console.log(global(loud)),console.log(closure(1));
```

## prints {"mode":"copy"}: code

```
var shared = "before";
var loud = {
	toString() {
		console.log("converted");
		shared = "after";
		return "[loud]";
	}
};
function local(value, other) {
	return "a".concat(value, other);
}
function global(value) {
	return "b".concat(value, shared);
}
function closure(value) {
	var captured = "before";
	var object = {
		toString() {
			captured = "after";
			return String(value);
		}
	};
	return "c".concat(object, captured);
}
console.log(local(loud, "x"));
console.log(global(loud));
console.log(closure(1));

```
