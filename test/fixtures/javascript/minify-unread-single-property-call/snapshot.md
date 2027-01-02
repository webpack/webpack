## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,15] )[15,16] {[17,18] [[20,21] {[21,22] num[23,24] :[24,25] ([26,27] function[27,35] ([36,37] )[37,38] {[39,40] function[43,51] name[52,57] ([57,58] )[58,59] {[60,61] name[65,72] .[72,73] name[73,76] ([76,77] string[77,84|78,83]="local" )[84,85] ;[85,86] }[89,90] name[93,95] ([95,96] name[96,101] )[101,102] ;[102,103] }[105,106] )[106,107] ([107,108] )[108,109] }[110,111] ][111,112] ;[112,113] }[114,115] name[117,120] ([120,121] ([121,122] name[122,130] )[130,131] =>[132,134] name[135,143] ([143,144] )[144,145] )[145,146] ;[146,147] [[148,149] {[149,150] [[151,152] name[152,159] .[159,160] name[160,163] ([163,164] string[164,169|165,168]="key" )[169,170] ][170,171] :[171,172] ([173,174] function[174,182] ([183,184] )[184,185] {[186,187] name[189,196] .[196,197] name[197,200] ([200,201] string[201,208|202,207]="value" )[208,209] ;[209,210] }[211,212] )[212,213] ([213,214] )[214,215] }[216,217] ][217,218] ;[218,219] [[220,221] {[221,222] name[223,228] :[228,229] ([230,231] function[231,239] ([240,241] )[241,242] {[243,244] name[246,253] .[253,254] name[254,257] ([257,258] string[258,265|259,264]="first" )[265,266] ;[266,267] }[268,269] )[269,270] ([270,271] )[271,272] ,[272,273] name[274,280] :[280,281] name[282,289] .[289,290] name[290,293] ([293,294] string[294,302|295,301]="second" )[302,303] }[304,305] ][305,306] ;[306,307] end=308
```

## parses: tree

```
Program[0,308] sourceType="module"
  body[0]: FunctionDeclaration[0,115]
    id: Identifier[9,12] name="run"
    params: Identifier[13,15] name="fn"
    body: BlockStatement[17,115]
      body: ExpressionStatement[20,113]
        expression: ArrayExpression[20,112]
          elements: ObjectExpression[21,111]
            properties: Property[23,109] kind="init"
              key: Literal[23,24] value=3 raw="3"
              value: CallExpression[26,109]
                callee: FunctionExpression[27,106]
                  body: BlockStatement[39,106]
                    body[0]: FunctionDeclaration[43,90]
                      id: Identifier[52,57] name="local"
                      body: BlockStatement[60,90]
                        body: ExpressionStatement[65,86]
                          expression: CallExpression[65,85]
                            callee: MemberExpression[65,76]
                              object: Identifier[65,72] name="console"
                              property: Identifier[73,76] name="log"
                            arguments: Literal[77,84] value="local" raw="\"local\""
                    body[1]: ExpressionStatement[93,103]
                      expression: CallExpression[93,102]
                        callee: Identifier[93,95] name="fn"
                        arguments: Identifier[96,101] name="local"
  body[1]: ExpressionStatement[117,147]
    expression: CallExpression[117,146]
      callee: Identifier[117,120] name="run"
      arguments: ArrowFunctionExpression[121,145] expression
        params: Identifier[122,130] name="callback"
        body: CallExpression[135,145]
          callee: Identifier[135,143] name="callback"
  body[2]: ExpressionStatement[148,219]
    expression: ArrayExpression[148,218]
      elements: ObjectExpression[149,217]
        properties: Property[151,215] computed kind="init"
          key: CallExpression[152,170]
            callee: MemberExpression[152,163]
              object: Identifier[152,159] name="console"
              property: Identifier[160,163] name="log"
            arguments: Literal[164,169] value="key" raw="\"key\""
          value: CallExpression[173,215]
            callee: FunctionExpression[174,212]
              body: BlockStatement[186,212]
                body: ExpressionStatement[189,210]
                  expression: CallExpression[189,209]
                    callee: MemberExpression[189,200]
                      object: Identifier[189,196] name="console"
                      property: Identifier[197,200] name="log"
                    arguments: Literal[201,208] value="value" raw="\"value\""
  body[3]: ExpressionStatement[220,307]
    expression: ArrayExpression[220,306]
      elements: ObjectExpression[221,305]
        properties[0]: Property[223,272] kind="init"
          key: Identifier[223,228] name="first"
          value: CallExpression[230,272]
            callee: FunctionExpression[231,269]
              body: BlockStatement[243,269]
                body: ExpressionStatement[246,267]
                  expression: CallExpression[246,266]
                    callee: MemberExpression[246,257]
                      object: Identifier[246,253] name="console"
                      property: Identifier[254,257] name="log"
                    arguments: Literal[258,265] value="first" raw="\"first\""
        properties[1]: Property[274,303] kind="init"
          key: Identifier[274,280] name="second"
          value: CallExpression[282,303]
            callee: MemberExpression[282,293]
              object: Identifier[282,289] name="console"
              property: Identifier[290,293] name="log"
            arguments: Literal[294,302] value="second" raw="\"second\""
```

## prints {"mode":"beautify"}: code

```
function run(fn) {
  [
    {
      3: function () {
        function local() {
          console.log("local");
        }
        fn(local);
      }(),
    }
  ];
}

run((callback) => callback());
[
  {
    [console.log("key")]: function () {
      console.log("value");
    }(),
  }
];
[
  {
    first: function () {
      console.log("first");
    }(),
    second: console.log("second"),
  }
];
```

## prints {"mode":"minify"}: code

```
function run(fn){[{3:function(){function local(){console.log("local")}fn(local)}()}]}run(callback=>callback());[{[console.log("key")]:function(){console.log("value")}()}];[{first:function(){console.log("first")}(),second:console.log("second")}];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(fn){fn(function(){console.log("local")})}run(callback=>callback()),{[console.log("key")]:void console.log("value")},console.log("first"),console.log("second");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function run(o){o(function(){console.log("local")})}run(o=>o()),{[console.log("key")]:void console.log("value")},console.log("first"),console.log("second");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
!function(fn){fn(function(){console.log("local")})}(callback=>callback()),{[console.log("key")]:void console.log("value")},console.log("first"),console.log("second");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
!function(o){o(function(){console.log("local")})}(o=>o()),{[console.log("key")]:void console.log("value")},console.log("first"),console.log("second");
```

## prints {"mode":"copy"}: code

```
function run(fn) {
	[{ 3: (function () {
		function local() {
			console.log("local");
		}
		fn(local);
	})() }];
}

run((callback) => callback());
[{ [console.log("key")]: (function () {
	console.log("value");
})() }];
[{ first: (function () {
	console.log("first");
})(), second: console.log("second") }];

```
