## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] function[13,21] ([22,23] )[23,24] {[25,26] for[28,31] ([32,33] name[33,36] name[37,40] in[41,43] {[44,45] name[46,51] :[51,52] num[53,54] }[55,56] )[56,57] name[58,65] .[65,66] name[66,69] ([69,70] string[70,76|71,75]="body" ,[76,77] name[78,81] )[81,82] ;[82,83] try[85,88] {[89,90] name[93,100] .[100,101] name[101,104] ([104,105] string[105,110|106,109]="try" )[110,111] ;[111,112] }[114,115] catch[116,121] ([122,123] name[123,128] )[128,129] {[130,131] name[134,141] .[141,142] name[142,145] ([145,146] name[146,151] .[151,152] name[152,156] )[156,157] ;[157,158] }[160,161] }[162,163] ([163,164] )[164,165] ;[165,166] function[167,175] name[176,182] ([182,183] name[183,188] )[188,189] {[190,191] var[193,196] name[197,202] =[203,204] ([205,206] function[206,214] ([215,216] )[216,217] {[218,219] name[222,229] .[229,230] name[230,233] ([233,234] string[234,241|235,240]="first" )[241,242] ;[242,243] return[246,252] name[253,260] .[260,261] name[261,264] ([264,265] string[265,273|266,272]="second" )[273,274] ;[274,275] }[277,278] )[278,279] ([279,280] {[280,281] }[281,282] )[282,283] ;[283,284] return[286,292] name[293,298] ;[298,299] }[300,301] name[302,309] .[309,310] name[310,313] ([313,314] string[314,320|315,319]="done" ,[320,321] name[322,328] ([328,329] num[329,330] )[330,331] ,[331,332] name[333,339] ([339,340] num[340,341] )[341,342] )[342,343] ;[343,344] end=345
```

## parses: tree

```
Program[0,345] sourceType="module"
  body[0]: VariableDeclaration[0,166] kind="var"
    declarations: VariableDeclarator[4,165]
      id: Identifier[4,10] name="unused"
      init: CallExpression[13,165]
        callee: FunctionExpression[13,163]
          body: BlockStatement[25,163]
            body[0]: ForInStatement[28,83]
              left: VariableDeclaration[33,40] kind="let"
                declarations: VariableDeclarator[37,40]
                  id: Identifier[37,40] name="key"
              right: ObjectExpression[44,56]
                properties: Property[46,54] kind="init"
                  key: Identifier[46,51] name="value"
                  value: Literal[53,54] value=1 raw="1"
              body: ExpressionStatement[58,83]
                expression: CallExpression[58,82]
                  callee: MemberExpression[58,69]
                    object: Identifier[58,65] name="console"
                    property: Identifier[66,69] name="log"
                  arguments[0]: Literal[70,76] value="body" raw="\"body\""
                  arguments[1]: Identifier[78,81] name="key"
            body[1]: TryStatement[85,161]
              block: BlockStatement[89,115]
                body: ExpressionStatement[93,112]
                  expression: CallExpression[93,111]
                    callee: MemberExpression[93,104]
                      object: Identifier[93,100] name="console"
                      property: Identifier[101,104] name="log"
                    arguments: Literal[105,110] value="try" raw="\"try\""
              handler: CatchClause[116,161]
                param: Identifier[123,128] name="error"
                body: BlockStatement[130,161]
                  body: ExpressionStatement[134,158]
                    expression: CallExpression[134,157]
                      callee: MemberExpression[134,145]
                        object: Identifier[134,141] name="console"
                        property: Identifier[142,145] name="log"
                      arguments: MemberExpression[146,156]
                        object: Identifier[146,151] name="error"
                        property: Identifier[152,156] name="name"
  body[1]: FunctionDeclaration[167,301]
    id: Identifier[176,182] name="folded"
    params: Identifier[183,188] name="value"
    body: BlockStatement[190,301]
      body[0]: VariableDeclaration[193,284] kind="var"
        declarations: VariableDeclarator[197,283]
          id: Identifier[197,202] name="inner"
          init: CallExpression[205,283]
            callee: FunctionExpression[206,278]
              body: BlockStatement[218,278]
                body[0]: ExpressionStatement[222,243]
                  expression: CallExpression[222,242]
                    callee: MemberExpression[222,233]
                      object: Identifier[222,229] name="console"
                      property: Identifier[230,233] name="log"
                    arguments: Literal[234,241] value="first" raw="\"first\""
                body[1]: ReturnStatement[246,275]
                  argument: CallExpression[253,274]
                    callee: MemberExpression[253,264]
                      object: Identifier[253,260] name="console"
                      property: Identifier[261,264] name="log"
                    arguments: Literal[265,273] value="second" raw="\"second\""
            arguments: ObjectExpression[280,282]
      body[1]: ReturnStatement[286,299]
        argument: Identifier[293,298] name="value"
  body[2]: ExpressionStatement[302,344]
    expression: CallExpression[302,343]
      callee: MemberExpression[302,313]
        object: Identifier[302,309] name="console"
        property: Identifier[310,313] name="log"
      arguments[0]: Literal[314,320] value="done" raw="\"done\""
      arguments[1]: CallExpression[322,331]
        callee: Identifier[322,328] name="folded"
        arguments: Literal[329,330] value=1 raw="1"
      arguments[2]: CallExpression[333,342]
        callee: Identifier[333,339] name="folded"
        arguments: Literal[340,341] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var unused =
  function () {
    for (let key in { value: 1 }) console.log("body", key);
    try {
      console.log("try");
    } catch (error) {
      console.log(error.name);
    }
  }();
function folded(value) {
  var inner =
    function () {
      console.log("first");
      return console.log("second");
    }({});
  return value;
}
console.log("done", folded(1), folded(2));
```

## prints {"mode":"minify"}: code

```
var unused=function(){for(let key in{value:1})console.log("body",key);try{console.log("try")}catch(error){console.log(error.name)}}();function folded(value){var inner=function(){console.log("first");return console.log("second")}({});return value}console.log("done",folded(1),folded(2));
```

## prints {"mode":"minify","compress":{},"mangle":false,"toplevel":true}: code

```
for(let key in{value:1})console.log("body",key);try{console.log("try")}catch(error){console.log(error.name)}function folded(value){return console.log("first"),console.log("second"),value}console.log("done",folded(1),folded(2));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
for(let o in{value:1})console.log("body",o);try{console.log("try")}catch(o){console.log(o.name)}function o(o){return console.log("first"),console.log("second"),o}console.log("done",o(1),o(2));
```

## prints {"mode":"minify","compress":{},"mangle":true,"toplevel":true,"format":{"semicolons":false}}: code

```
for(let o in{value:1})console.log("body",o)
try{console.log("try")}catch(o){console.log(o.name)}function o(o){return console.log("first"),console.log("second"),o}console.log("done",o(1),o(2))

```

## prints {"mode":"copy"}: code

```
var unused = function () {
	for (let key in { value: 1 }) console.log("body", key);
	try {
		console.log("try");
	} catch (error) {
		console.log(error.name);
	}
}();
function folded(value) {
	var inner = (function () {
		console.log("first");
		return console.log("second");
	})({});
	return value;
}
console.log("done", folded(1), folded(2));

```

## prints {"mode":"minify","compress":{},"mangle":true,"toplevel":true}: code

```
for(let o in{value:1})console.log("body",o);try{console.log("try")}catch(o){console.log(o.name)}function o(o){return console.log("first"),console.log("second"),o}console.log("done",o(1),o(2));
```
