## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,19] ,[19,20] name[21,22] )[22,23] {[24,25] name[27,28] ?[29,30] num[31,32] :[33,34] name[35,36] ?[37,38] class[39,44] extends[45,52] [[53,54] void[54,58] num[59,60] ][60,61] [[61,62] num[62,63] ][63,64] {[65,66] }[66,67] :[68,69] num[70,71] ;[71,72] }[73,74] function[76,84] name[85,88] ([88,89] name[89,90] ,[90,91] name[92,93] )[93,94] {[95,96] name[98,99] ?[100,101] num[102,103] :[104,105] name[106,107] ?[108,109] class[110,115] {[116,117] name[118,124] [[125,126] string[126,137|127,136]="prototype" ][137,138] ([138,139] )[139,140] {[141,142] }[142,143] }[144,145] :[146,147] num[148,149] ;[149,150] }[151,152] for[154,157] ([158,159] var[159,162] name[163,169] name[170,172] [[173,174] ([174,175] )[175,176] =>[177,179] name[180,188] ([188,189] false[189,194] ,[194,195] true[196,200] )[200,201] ,[201,202] ([203,204] )[204,205] =>[206,208] name[209,212] ([212,213] false[213,218] ,[218,219] true[220,224] )[224,225] ][225,226] )[226,227] {[228,229] try[231,234] {[235,236] name[239,245] ([245,246] )[246,247] ;[247,248] }[250,251] catch[252,257] ([258,259] name[259,264] )[264,265] {[266,267] name[270,277] .[277,278] name[278,281] ([281,282] name[282,287] .[287,288] name[288,292] )[292,293] ;[293,294] }[296,297] }[298,299] name[300,308] ([308,309] true[309,313] ,[313,314] true[315,319] )[319,320] ;[320,321] name[322,325] ([325,326] false[326,331] ,[331,332] false[333,338] )[338,339] ;[339,340] end=341
```

## parses: tree

```
Program[0,341] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,17] name="heritage"
    params[0]: Identifier[18,19] name="a"
    params[1]: Identifier[21,22] name="b"
    body: BlockStatement[24,74]
      body: ExpressionStatement[27,72]
        expression: ConditionalExpression[27,71]
          test: Identifier[27,28] name="a"
          consequent: Literal[31,32] value=0 raw="0"
          alternate: ConditionalExpression[35,71]
            test: Identifier[35,36] name="b"
            consequent: ClassExpression[39,67]
              superClass: MemberExpression[53,64] computed
                object: ArrayExpression[53,61]
                  elements: UnaryExpression[54,60] prefix operator="void"
                    argument: Literal[59,60] value=0 raw="0"
                property: Literal[62,63] value=0 raw="0"
              body: ClassBody[65,67]
            alternate: Literal[70,71] value=0 raw="0"
  body[1]: FunctionDeclaration[76,152]
    id: Identifier[85,88] name="key"
    params[0]: Identifier[89,90] name="a"
    params[1]: Identifier[92,93] name="b"
    body: BlockStatement[95,152]
      body: ExpressionStatement[98,150]
        expression: ConditionalExpression[98,149]
          test: Identifier[98,99] name="a"
          consequent: Literal[102,103] value=0 raw="0"
          alternate: ConditionalExpression[106,149]
            test: Identifier[106,107] name="b"
            consequent: ClassExpression[110,145]
              body: ClassBody[116,145]
                body: MethodDefinition[118,143] computed static kind="method"
                  key: Literal[126,137] value="prototype" raw="\"prototype\""
                  value: FunctionExpression[138,143]
                    body: BlockStatement[141,143]
            alternate: Literal[148,149] value=0 raw="0"
  body[2]: ForOfStatement[154,299]
    left: VariableDeclaration[159,169] kind="var"
      declarations: VariableDeclarator[163,169]
        id: Identifier[163,169] name="invoke"
    right: ArrayExpression[173,226]
      elements[0]: ArrowFunctionExpression[174,201] expression
        body: CallExpression[180,201]
          callee: Identifier[180,188] name="heritage"
          arguments[0]: Literal[189,194] value=false raw="false"
          arguments[1]: Literal[196,200] value=true raw="true"
      elements[1]: ArrowFunctionExpression[203,225] expression
        body: CallExpression[209,225]
          callee: Identifier[209,212] name="key"
          arguments[0]: Literal[213,218] value=false raw="false"
          arguments[1]: Literal[220,224] value=true raw="true"
    body: BlockStatement[228,299]
      body: TryStatement[231,297]
        block: BlockStatement[235,251]
          body: ExpressionStatement[239,248]
            expression: CallExpression[239,247]
              callee: Identifier[239,245] name="invoke"
        handler: CatchClause[252,297]
          param: Identifier[259,264] name="error"
          body: BlockStatement[266,297]
            body: ExpressionStatement[270,294]
              expression: CallExpression[270,293]
                callee: MemberExpression[270,281]
                  object: Identifier[270,277] name="console"
                  property: Identifier[278,281] name="log"
                arguments: MemberExpression[282,292]
                  object: Identifier[282,287] name="error"
                  property: Identifier[288,292] name="name"
  body[3]: ExpressionStatement[300,321]
    expression: CallExpression[300,320]
      callee: Identifier[300,308] name="heritage"
      arguments[0]: Literal[309,313] value=true raw="true"
      arguments[1]: Literal[315,319] value=true raw="true"
  body[4]: ExpressionStatement[322,340]
    expression: CallExpression[322,339]
      callee: Identifier[322,325] name="key"
      arguments[0]: Literal[326,331] value=false raw="false"
      arguments[1]: Literal[333,338] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function heritage(a, b) {
  a ? 0 : b ? class extends [void 0][0] {} : 0;
}

function key(a, b) {
  a ? 0 : b ? class {
    static ["prototype"]() {}
  } : 0;
}

for (var invoke of [() => heritage(false, true), () => key(false, true)]) {
  try {
    invoke();
  } catch (error) {
    console.log(error.name);
  }
}
heritage(true, true);
key(false, false);
```

## prints {"mode":"minify"}: code

```
function heritage(a,b){a?0:b?class extends[void 0][0]{}:0}function key(a,b){a?0:b?class{static["prototype"](){}}:0}for(var invoke of[()=>heritage(false,true),()=>key(false,true)]){try{invoke()}catch(error){console.log(error.name)}}heritage(true,true);key(false,false);
```

## prints {"compress":{"defaults":false,"conditionals":true,"side_effects":true,"if_return":true,"pure_conversions":false},"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function heritage(a,b){a||b&&class extends(void 0){}}function key(a,b){a||b&&class{static[`prototype`](){}}}for(var invoke of[()=>heritage(!1,!0),()=>key(!1,!0)])try{invoke()}catch(error){console.log(error.name)}heritage(!0,!0);key(!1,!1);
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"side_effects":true,"if_return":true,"pure_conversions":false},"mangle":false,"ecma":2020,"format":{"comments":false}}: code

```
function heritage(a,b){a||b&&class extends(void 0){}}function key(a,b){a||b&&class{static[`prototype`](){}}}for(var invoke of[()=>heritage(!1,!0),()=>key(!1,!0)])try{invoke()}catch(error){console.log(error.name)}heritage(!0,!0);key(!1,!1);
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"side_effects":true,"if_return":true,"pure_conversions":false},"mangle":false,"ecma":2020,"format":{"comments":false,"ecma":2020}}: code

```
function heritage(a,b){a||b&&class extends(void 0){}}function key(a,b){a||b&&class{static[`prototype`](){}}}for(var invoke of[()=>heritage(!1,!0),()=>key(!1,!0)])try{invoke()}catch(error){console.log(error.name)}heritage(!0,!0);key(!1,!1);
```

## prints {"mode":"copy"}: code

```
function heritage(a, b) {
	a ? 0 : b ? class extends [void 0][0] {} : 0;
}

function key(a, b) {
	a ? 0 : b ? class { static ["prototype"]() {} } : 0;
}

for (var invoke of [() => heritage(false, true), () => key(false, true)]) {
	try {
		invoke();
	} catch (error) {
		console.log(error.name);
	}
}
heritage(true, true);
key(false, false);

```
