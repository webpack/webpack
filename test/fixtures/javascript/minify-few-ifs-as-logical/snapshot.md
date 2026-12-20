## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,35] )[35,36] {[37,38] name[40,43] .[43,44] name[44,48] ([48,49] string[49,56|50,55]="start" )[56,57] ;[57,58] if[60,62] ([63,64] name[64,69] </>/<=/>=[70,71] num[72,73] )[73,74] name[75,78] .[78,79] name[79,83] ([83,84] string[84,89|85,88]="big" )[89,90] ;[90,91] if[93,95] ([96,97] !/~[97,98] name[98,103] )[103,104] name[105,108] .[108,109] name[109,113] ([113,114] string[114,120|115,119]="none" )[120,121] ;[121,122] if[124,126] ([127,128] name[128,133] ==/!=/===/!==[134,137] num[138,139] )[139,140] {[141,142] ([145,146] function[146,154] ([155,156] )[156,157] {[158,159] name[163,166] .[166,167] name[167,171] ([171,172] string[172,177|173,176]="one" )[177,178] ;[178,179] }[182,183] )[183,184] ([184,185] )[185,186] ;[186,187] }[189,190] return[192,198] name[199,202] ;[202,203] }[204,205] name[206,212] ([212,213] num[213,214] )[214,215] ;[215,216] name[217,223] ([223,224] num[224,225] )[225,226] ;[226,227] name[228,235] .[235,236] name[236,239] ([239,240] name[240,246] ([246,247] num[247,248] )[248,249] )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,205]
    id: Identifier[23,29] name="report"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,205]
      body[0]: ExpressionStatement[40,58]
        expression: CallExpression[40,57]
          callee: MemberExpression[40,48]
            object: Identifier[40,43] name="log"
            property: Identifier[44,48] name="push"
          arguments: Literal[49,56] value="start" raw="\"start\""
      body[1]: IfStatement[60,91]
        test: BinaryExpression[64,73] operator=">"
          left: Identifier[64,69] name="value"
          right: Literal[72,73] value=1 raw="1"
        consequent: ExpressionStatement[75,91]
          expression: CallExpression[75,90]
            callee: MemberExpression[75,83]
              object: Identifier[75,78] name="log"
              property: Identifier[79,83] name="push"
            arguments: Literal[84,89] value="big" raw="\"big\""
      body[2]: IfStatement[93,122]
        test: UnaryExpression[97,103] prefix operator="!"
          argument: Identifier[98,103] name="value"
        consequent: ExpressionStatement[105,122]
          expression: CallExpression[105,121]
            callee: MemberExpression[105,113]
              object: Identifier[105,108] name="log"
              property: Identifier[109,113] name="push"
            arguments: Literal[114,120] value="none" raw="\"none\""
      body[3]: IfStatement[124,190]
        test: BinaryExpression[128,139] operator="==="
          left: Identifier[128,133] name="value"
          right: Literal[138,139] value=1 raw="1"
        consequent: BlockStatement[141,190]
          body: ExpressionStatement[145,187]
            expression: CallExpression[145,186]
              callee: FunctionExpression[146,183]
                body: BlockStatement[158,183]
                  body: ExpressionStatement[163,179]
                    expression: CallExpression[163,178]
                      callee: MemberExpression[163,171]
                        object: Identifier[163,166] name="log"
                        property: Identifier[167,171] name="push"
                      arguments: Literal[172,177] value="one" raw="\"one\""
      body[4]: ReturnStatement[192,203]
        argument: Identifier[199,202] name="log"
  body[2]: ExpressionStatement[206,216]
    expression: CallExpression[206,215]
      callee: Identifier[206,212] name="report"
      arguments: Literal[213,214] value=0 raw="0"
  body[3]: ExpressionStatement[217,227]
    expression: CallExpression[217,226]
      callee: Identifier[217,223] name="report"
      arguments: Literal[224,225] value=1 raw="1"
  body[4]: ExpressionStatement[228,251]
    expression: CallExpression[228,250]
      callee: MemberExpression[228,239]
        object: Identifier[228,235] name="console"
        property: Identifier[236,239] name="log"
      arguments: CallExpression[240,249]
        callee: Identifier[240,246] name="report"
        arguments: Literal[247,248] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function report(value) {
  log.push("start");
  if (value > 1) log.push("big");
  if (!value) log.push("none");
  if (value === 1) {
    (
      function () {
        log.push("one");
      }
    )();
  }
  return log;
}
report(0);
report(1);
console.log(report(2));
```

## prints {"mode":"minify"}: code

```
var log=[];function report(value){log.push("start");if(value>1)log.push("big");if(!value)log.push("none");if(value===1){(function(){log.push("one")})()}return log}report(0);report(1);console.log(report(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function report(value){return log.push("start"),value>1&&log.push("big"),value||log.push("none"),value===1&&log.push("one"),log}report(0),report(1),console.log(report(2));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function report(value){return log.push(`start`),value>1&&log.push(`big`),value||log.push(`none`),value===1&&log.push(`one`),log}report(0),report(1),console.log(report(2));
```

## prints {"mode":"copy"}: code

```
var log = [];
function report(value) {
	log.push("start");
	if (value > 1) log.push("big");
	if (!value) log.push("none");
	if (value === 1) {
		(function () {
			log.push("one");
		})();
	}
	return log;
}
report(0);
report(1);
console.log(report(2));

```
