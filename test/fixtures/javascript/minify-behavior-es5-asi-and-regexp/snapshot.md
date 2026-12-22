## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] return[21,27] {[29,30] name[31,36] :[36,37] num[38,39] }[40,41] ;[41,42] }[43,44] var[45,48] name[49,54] =[55,56] num[57,58] ;[58,59] var[60,63] name[64,70] =[71,72] {[73,74] name[75,81] :[81,82] num[83,84] }[85,86] ;[86,87] ([88,89] function[89,97] ([98,99] )[99,100] {[101,102] name[103,108] _=[109,111] name[112,118] .[118,119] name[119,125] ;[125,126] }[127,128] )[128,129] ([129,130] )[130,131] ;[131,132] regexp[133,136|134,135]=/x/ .[136,137] name[137,141] ([141,142] string[142,145|143,144]="x" )[145,146] &&[147,149] name[150,155] ++/--[155,157] ;[157,158] var[159,162] name[163,167] =[168,169] name[170,175] ++/--[176,178] name[178,183] ;[183,184] name[185,192] .[192,193] name[193,196] ([196,197] name[197,203] ([203,204] )[204,205] ,[205,206] name[207,211] ,[211,212] name[213,218] )[218,219] ;[219,220] var[221,224] name[225,231] =[232,233] [[234,235] ][235,236] ;[236,237] name[238,244] .[244,245] name[245,249] ([249,250] num[250,251] /[252,253] num[254,255] /[256,257] num[258,259] )[259,260] ;[260,261] if[262,264] ([265,266] name[266,271] )[271,272] regexp[273,276|274,275]=/a/ .[276,277] name[277,281] ([281,282] string[282,285|283,284]="a" )[285,286] &&[287,289] name[290,296] .[296,297] name[297,301] ([301,302] string[302,310|303,309]="regexp" )[310,311] ;[311,312] name[313,320] .[320,321] name[321,324] ([324,325] name[325,331] .[331,332] name[332,336] ([336,337] string[337,340|338,339]="|" )[340,341] ,[341,342] regexp[343,348|344,347]=/[/]/ .[348,349] name[349,353] ([353,354] string[354,357|355,356]="/" )[357,358] )[358,359] ;[359,360] end=361
```

## parses: tree

```
Program[0,361] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,15] name="absent"
    body: BlockStatement[18,44]
      body[0]: ReturnStatement[21,27]
      body[1]: BlockStatement[29,41]
        body: LabeledStatement[31,39]
          label: Identifier[31,36] name="value"
          body: ExpressionStatement[38,39]
            expression: Literal[38,39] value=1 raw="1"
      body[2]: EmptyStatement[41,42]
  body[1]: VariableDeclaration[45,59] kind="var"
    declarations: VariableDeclarator[49,58]
      id: Identifier[49,54] name="value"
      init: Literal[57,58] value=1 raw="1"
  body[2]: VariableDeclaration[60,87] kind="var"
    declarations: VariableDeclarator[64,86]
      id: Identifier[64,70] name="object"
      init: ObjectExpression[73,86]
        properties: Property[75,84] kind="init"
          key: Identifier[75,81] name="number"
          value: Literal[83,84] value=2 raw="2"
  body[3]: ExpressionStatement[88,132]
    expression: CallExpression[88,131]
      callee: FunctionExpression[89,128]
        body: BlockStatement[101,128]
          body: ExpressionStatement[103,126]
            expression: AssignmentExpression[103,125] operator="+="
              left: Identifier[103,108] name="value"
              right: MemberExpression[112,125]
                object: Identifier[112,118] name="object"
                property: Identifier[119,125] name="number"
  body[4]: ExpressionStatement[133,158]
    expression: LogicalExpression[133,157] operator="&&"
      left: CallExpression[133,146]
        callee: MemberExpression[133,141]
          object: Literal[133,136] raw="/x/"
          property: Identifier[137,141] name="test"
        arguments: Literal[142,145] value="x" raw="\"x\""
      right: UpdateExpression[150,157] operator="++"
        argument: Identifier[150,155] name="value"
  body[5]: VariableDeclaration[159,175] kind="var"
    declarations: VariableDeclarator[163,175]
      id: Identifier[163,167] name="copy"
      init: Identifier[170,175] name="value"
  body[6]: ExpressionStatement[176,184]
    expression: UpdateExpression[176,183] prefix operator="++"
      argument: Identifier[178,183] name="value"
  body[7]: ExpressionStatement[185,220]
    expression: CallExpression[185,219]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments[0]: CallExpression[197,205]
        callee: Identifier[197,203] name="absent"
      arguments[1]: Identifier[207,211] name="copy"
      arguments[2]: Identifier[213,218] name="value"
  body[8]: VariableDeclaration[221,237] kind="var"
    declarations: VariableDeclarator[225,236]
      id: Identifier[225,231] name="values"
      init: ArrayExpression[234,236]
  body[9]: ExpressionStatement[238,261]
    expression: CallExpression[238,260]
      callee: MemberExpression[238,249]
        object: Identifier[238,244] name="values"
        property: Identifier[245,249] name="push"
      arguments: BinaryExpression[250,259] operator="/"
        left: BinaryExpression[250,255] operator="/"
          left: Literal[250,251] value=8 raw="8"
          right: Literal[254,255] value=2 raw="2"
        right: Literal[258,259] value=2 raw="2"
  body[10]: IfStatement[262,312]
    test: Identifier[266,271] name="value"
    consequent: ExpressionStatement[273,312]
      expression: LogicalExpression[273,311] operator="&&"
        left: CallExpression[273,286]
          callee: MemberExpression[273,281]
            object: Literal[273,276] raw="/a/"
            property: Identifier[277,281] name="test"
          arguments: Literal[282,285] value="a" raw="\"a\""
        right: CallExpression[290,311]
          callee: MemberExpression[290,301]
            object: Identifier[290,296] name="values"
            property: Identifier[297,301] name="push"
          arguments: Literal[302,310] value="regexp" raw="\"regexp\""
  body[11]: ExpressionStatement[313,360]
    expression: CallExpression[313,359]
      callee: MemberExpression[313,324]
        object: Identifier[313,320] name="console"
        property: Identifier[321,324] name="log"
      arguments[0]: CallExpression[325,341]
        callee: MemberExpression[325,336]
          object: Identifier[325,331] name="values"
          property: Identifier[332,336] name="join"
        arguments: Literal[337,340] value="|" raw="\"|\""
      arguments[1]: CallExpression[343,358]
        callee: MemberExpression[343,353]
          object: Literal[343,348] raw="/[/]/"
          property: Identifier[349,353] name="test"
        arguments: Literal[354,357] value="/" raw="\"/\""
```

## prints {"mode":"beautify"}: code

```
function absent() {
  return;
  {
    value: 1;
  }
}
var value = 1;
var object = { number: 2 };
(
  function () {
    value += object.number;
  }
)();
/x/.test("x") && value++;
var copy = value;
++value;
console.log(absent(), copy, value);
var values = [];
values.push(8 / 2 / 2);
if (value) /a/.test("a") && values.push("regexp");
console.log(values.join("|"), /[/]/.test("/"));
```

## prints {"mode":"minify"}: code

```
function absent(){return;{value:1}}var value=1;var object={number:2};(function(){value+=object.number})();/x/.test("x")&&value++;var copy=value;++value;console.log(absent(),copy,value);var values=[];values.push(8/2/2);if(value)/a/.test("a")&&values.push("regexp");console.log(values.join("|"),/[/]/.test("/"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
function absent(){return;{value:1}}var value=1;var object={number:2};(function(){value+=object.number})();/x/.test("x")&&value++;var copy=value;++value;console.log(absent(),copy,value);var values=[];values.push(8/2/2);if(value)/a/.test("a")&&values.push("regexp");console.log(values.join("|"),/[/]/.test("/"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
function absent(){}var value=1,object={number:2};value+=object.number,/x/.test("x")&&value++;var copy=value;++value,console.log(absent(),copy,value);var values=[];values.push(2),value&&/a/.test("a")&&values.push("regexp"),console.log(values.join("|"),/[/]/.test("/"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var e=1;e+=2,/x/.test("x")&&e++;var a=e;++e,console.log(void 0,a,e);var u=[];u.push(2),e&&/a/.test("a")&&u.push("regexp"),console.log(u.join("|"),/[/]/.test("/"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
function absent(){}var value=1,object={number:2};value+=object.number,/x/.test("x")&&value++;var copy=value;++value,console.log(absent(),copy,value);var values=[];values.push(2),value&&/a/.test("a")&&values.push("regexp"),console.log(values.join("|"),/[/]/.test("/"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
function absent(){}var value=1,object={number:2}
value+=object.number;/x/.test("x")&&value++
var copy=value;++value
console.log(absent(),copy,value)
var values=[]
values.push(2)
value&&/a/.test("a")&&values.push("regexp")
console.log(values.join("|"),/[/]/.test("/"))

```

## prints {"mode":"copy"}: code

```
function absent() {
	return
	{ value: 1 };
}
var value = 1;
var object = { number: 2 };
(function () { value += object.number; })();
/x/.test("x") && value++;
var copy = value
++value;
console.log(absent(), copy, value);
var values = [];
values.push(8 / 2 / 2);
if (value) /a/.test("a") && values.push("regexp");
console.log(values.join("|"), /[/]/.test("/"));

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false,"format":{"comments":"all"}}: code

```
var value=1;value+=2,/x/.test("x")&&value++;var copy=value;++value,console.log(void 0,copy,value);var values=[];values.push(2),value&&/a/.test("a")&&values.push("regexp"),console.log(values.join("|"),/[/]/.test("/"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true,"format":{"comments":"all"}}: code

```
var value=1;value+=2,/x/.test("x")&&value++;var copy=value;++value,console.log(void 0,copy,value);var values=[];values.push(2),value&&/a/.test("a")&&values.push("regexp"),console.log(values.join("|"),/[/]/.test("/"));
```
