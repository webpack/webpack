## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] function[13,21] ([22,23] )[23,24] {[25,26] for[28,31] ([32,33] name[33,36] name[37,40] in[41,43] {[44,45] name[46,51] :[51,52] num[53,54] }[55,56] )[56,57] name[58,65] .[65,66] name[66,69] ([69,70] string[70,76|71,75]="body" ,[76,77] name[78,81] )[81,82] ;[82,83] try[85,88] {[89,90] name[93,100] .[100,101] name[101,104] ([104,105] string[105,110|106,109]="try" )[110,111] ;[111,112] }[114,115] catch[116,121] ([122,123] name[123,128] )[128,129] {[130,131] name[134,141] .[141,142] name[142,145] ([145,146] name[146,151] .[151,152] name[152,156] )[156,157] ;[157,158] }[160,161] }[162,163] ([163,164] )[164,165] ;[165,166] name[167,174] .[174,175] name[175,178] ([178,179] string[179,185|180,184]="done" )[185,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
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
  body[1]: ExpressionStatement[167,187]
    expression: CallExpression[167,186]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments: Literal[179,185] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
var unused =
  function() {
    for (let key in { value: 1 }) console.log("body", key);
    try {
      console.log("try");
    } catch (error) {
      console.log(error.name);
    }
  }();
console.log("done");
```

## prints {"mode":"minify"}: code

```
var unused=function(){for(let key in{value:1})console.log("body",key);try{console.log("try")}catch(error){console.log(error.name)}}();console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false,"toplevel":true}: code

```
for(let key in{value:1})console.log("body",key);try{console.log("try")}catch(error){console.log(error.name)}console.log("done");
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
for(let o in{value:1})console.log("body",o);try{console.log("try")}catch(o){console.log(o.name)}console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":true,"toplevel":true,"format":{"semicolons":false}}: code

```
for(let o in{value:1})console.log("body",o)
try{console.log("try")}catch(o){console.log(o.name)}console.log("done")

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
console.log("done");

```
