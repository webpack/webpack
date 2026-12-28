## tokenizes: tokens

```
comment[0,98|2,98|0,2]// var[99,102] name[103,107] =[108,109] function[110,118] ([119,120] name[120,125] )[125,126] {[127,128] return[129,135] name[136,143] .[143,144] name[144,147] ([147,148] string[148,158|149,157]="function" )[158,159] ,[159,160] name[161,166] ;[166,167] }[168,169] ([169,170] function[170,178] ([179,180] )[180,181] {[182,183] }[183,184] )[184,185] ;[185,186] name[187,194] .[194,195] name[195,198] ([198,199] name[199,203] .[203,204] name[204,208] )[208,209] ;[209,210] var[211,214] name[215,221] =[222,223] function[224,232] ([233,234] name[234,239] )[239,240] {[241,242] return[243,249] name[250,257] .[257,258] name[258,261] ([261,262] string[262,269|263,268]="class" )[269,270] ,[270,271] [[272,273] name[273,278] ,[278,279] name[280,285] ][285,286] ;[286,287] }[288,289] ([289,290] name[290,300] .[300,301] name[301,308] ||[309,311] class[312,317] {[318,319] }[319,320] )[320,321] ;[321,322] name[323,330] .[330,331] name[331,334] ([334,335] name[335,341] [[341,342] num[342,343] ][343,344] .[344,345] name[345,349] )[349,350] ;[350,351] end=352
```

## parses: tree

```
Program[0,352] sourceType="module"
  body[0]: VariableDeclaration[99,186] kind="var"
    declarations: VariableDeclarator[103,185]
      id: Identifier[103,107] name="made"
      init: CallExpression[110,185]
        callee: FunctionExpression[110,169]
          params: Identifier[120,125] name="value"
          body: BlockStatement[127,169]
            body: ReturnStatement[129,167]
              argument: SequenceExpression[136,166]
                expressions[0]: CallExpression[136,159]
                  callee: MemberExpression[136,147]
                    object: Identifier[136,143] name="console"
                    property: Identifier[144,147] name="log"
                  arguments: Literal[148,158] value="function" raw="\"function\""
                expressions[1]: Identifier[161,166] name="value"
        arguments: FunctionExpression[170,184]
          body: BlockStatement[182,184]
  body[1]: ExpressionStatement[187,210]
    expression: CallExpression[187,209]
      callee: MemberExpression[187,198]
        object: Identifier[187,194] name="console"
        property: Identifier[195,198] name="log"
      arguments: MemberExpression[199,208]
        object: Identifier[199,203] name="made"
        property: Identifier[204,208] name="name"
  body[2]: VariableDeclaration[211,322] kind="var"
    declarations: VariableDeclarator[215,321]
      id: Identifier[215,221] name="picked"
      init: CallExpression[224,321]
        callee: FunctionExpression[224,289]
          params: Identifier[234,239] name="value"
          body: BlockStatement[241,289]
            body: ReturnStatement[243,287]
              argument: SequenceExpression[250,286]
                expressions[0]: CallExpression[250,270]
                  callee: MemberExpression[250,261]
                    object: Identifier[250,257] name="console"
                    property: Identifier[258,261] name="log"
                  arguments: Literal[262,269] value="class" raw="\"class\""
                expressions[1]: ArrayExpression[272,286]
                  elements[0]: Identifier[273,278] name="value"
                  elements[1]: Identifier[280,285] name="value"
        arguments: LogicalExpression[290,320] operator="||"
          left: MemberExpression[290,308]
            object: Identifier[290,300] name="globalThis"
            property: Identifier[301,308] name="missing"
          right: ClassExpression[312,320]
            body: ClassBody[318,320]
  body[3]: ExpressionStatement[323,351]
    expression: CallExpression[323,350]
      callee: MemberExpression[323,334]
        object: Identifier[323,330] name="console"
        property: Identifier[331,334] name="log"
      arguments: MemberExpression[335,349]
        object: MemberExpression[335,344] computed
          object: Identifier[335,341] name="picked"
          property: Literal[342,343] value=0 raw="0"
        property: Identifier[345,349] name="name"
```

## prints {"mode":"beautify"}: code

```
var made =
  function (value) {
    return console.log("function"), value;
  }(function () {});
console.log(made.name);
var picked =
  function (value) {
    return console.log("class"), [value, value];
  }(globalThis.missing || class {});
console.log(picked[0].name);
```

## prints {"mode":"minify"}: code

```
var made=function(value){return console.log("function"),value}(function(){});console.log(made.name);var picked=function(value){return console.log("class"),[value,value]}(globalThis.missing||class{});console.log(picked[0].name);
```

## prints {"mode":"minify","compress":{"keep_fnames":true,"keep_classnames":true,"toplevel":true},"keep_fnames":true,"keep_classnames":true,"mangle":false}: code

```
var made=function(value){return console.log("function"),value}(function(){});console.log(made.name);var picked=function(value){return console.log("class"),[value,value]}(globalThis.missing||class{});console.log(picked[0].name);
```

## prints {"mode":"minify","compress":{"keep_fnames":true,"keep_classnames":true,"toplevel":true},"keep_fnames":true,"keep_classnames":true,"mangle":true}: code

```
var made=function(e){return console.log("function"),e}(function(){});console.log(made.name);var picked=function(e){return console.log("class"),[e,e]}(globalThis.missing||class{});console.log(picked[0].name);
```

## prints {"mode":"copy"}: code

```
// an anonymous function a call is passed has no name, which declaring the parameter would give it
var made = function (value) { return console.log("function"), value; }(function () {});
console.log(made.name);
var picked = function (value) { return console.log("class"), [value, value]; }(globalThis.missing || class {});
console.log(picked[0].name);

```
