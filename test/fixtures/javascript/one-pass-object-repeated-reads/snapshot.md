## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] typeof[31,37] name[38,43] ;[43,44] }[45,46] function[47,55] name[56,60] ([60,61] name[61,64] )[64,65] {[66,67] var[69,72] name[73,79] =[80,81] {[82,83] name[84,85] :[85,86] num[87,88] ,[88,89] name[90,92] :[92,93] function[94,102] ([103,104] )[104,105] {[106,107] }[107,108] }[109,110] ;[110,111] return[113,119] [[120,121] name[124,130] .[130,131] name[131,132] ,[132,133] name[136,140] ([140,141] name[141,147] .[147,148] name[148,150] )[150,151] ,[151,152] name[155,159] ([159,160] name[160,166] [[166,167] string[167,171|168,170]="fn" ][171,172] )[172,173] ,[173,174] name[177,181] ([181,182] name[182,188] .[188,189] name[189,191] )[191,192] ,[192,193] typeof[196,202] name[203,209] [[209,210] name[210,213] ][213,214] ,[214,215] name[218,224] .[224,225] name[225,226] ][228,229] ;[229,230] }[231,232] name[233,240] .[240,241] name[241,244] ([244,245] name[245,249] ([249,250] string[250,259|251,258]="missing" )[259,260] .[260,261] name[261,265] ([265,266] string[266,269|267,268]="," )[269,270] )[270,271] ;[271,272] name[273,280] .[280,281] name[281,284] ([284,285] name[285,289] ([289,290] string[290,294|291,293]="fn" )[294,295] .[295,296] name[296,300] ([300,301] string[301,304|302,303]="," )[304,305] )[305,306] ;[306,307] end=308
```

## parses: tree

```
Program[0,308] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,13] name="sink"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,46]
      body: ReturnStatement[24,44]
        argument: UnaryExpression[31,43] prefix operator="typeof"
          argument: Identifier[38,43] name="value"
  body[1]: FunctionDeclaration[47,232]
    id: Identifier[56,60] name="read"
    params: Identifier[61,64] name="key"
    body: BlockStatement[66,232]
      body[0]: VariableDeclaration[69,111] kind="var"
        declarations: VariableDeclarator[73,110]
          id: Identifier[73,79] name="object"
          init: ObjectExpression[82,110]
            properties[0]: Property[84,88] kind="init"
              key: Identifier[84,85] name="x"
              value: Literal[87,88] value=1 raw="1"
            properties[1]: Property[90,108] kind="init"
              key: Identifier[90,92] name="fn"
              value: FunctionExpression[94,108]
                body: BlockStatement[106,108]
      body[1]: ReturnStatement[113,230]
        argument: ArrayExpression[120,229]
          elements[0]: MemberExpression[124,132]
            object: Identifier[124,130] name="object"
            property: Identifier[131,132] name="x"
          elements[1]: CallExpression[136,151]
            callee: Identifier[136,140] name="sink"
            arguments: MemberExpression[141,150]
              object: Identifier[141,147] name="object"
              property: Identifier[148,150] name="fn"
          elements[2]: CallExpression[155,173]
            callee: Identifier[155,159] name="sink"
            arguments: MemberExpression[160,172] computed
              object: Identifier[160,166] name="object"
              property: Literal[167,171] value="fn" raw="\"fn\""
          elements[3]: CallExpression[177,192]
            callee: Identifier[177,181] name="sink"
            arguments: MemberExpression[182,191]
              object: Identifier[182,188] name="object"
              property: Identifier[189,191] name="fn"
          elements[4]: UnaryExpression[196,214] prefix operator="typeof"
            argument: MemberExpression[203,214] computed
              object: Identifier[203,209] name="object"
              property: Identifier[210,213] name="key"
          elements[5]: MemberExpression[218,226]
            object: Identifier[218,224] name="object"
            property: Identifier[225,226] name="x"
  body[2]: ExpressionStatement[233,272]
    expression: CallExpression[233,271]
      callee: MemberExpression[233,244]
        object: Identifier[233,240] name="console"
        property: Identifier[241,244] name="log"
      arguments: CallExpression[245,270]
        callee: MemberExpression[245,265]
          object: CallExpression[245,260]
            callee: Identifier[245,249] name="read"
            arguments: Literal[250,259] value="missing" raw="\"missing\""
          property: Identifier[261,265] name="join"
        arguments: Literal[266,269] value="," raw="\",\""
  body[3]: ExpressionStatement[273,307]
    expression: CallExpression[273,306]
      callee: MemberExpression[273,284]
        object: Identifier[273,280] name="console"
        property: Identifier[281,284] name="log"
      arguments: CallExpression[285,305]
        callee: MemberExpression[285,300]
          object: CallExpression[285,295]
            callee: Identifier[285,289] name="read"
            arguments: Literal[290,294] value="fn" raw="\"fn\""
          property: Identifier[296,300] name="join"
        arguments: Literal[301,304] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
function sink(value) {
  return typeof value;
}
function read(key) {
  var object = { x: 1, fn: function () {} };
  return [
    object.x,
    sink(object.fn),
    sink(object["fn"]),
    sink(object.fn),
    typeof object[key],
    object.x
  ];
}
console.log(read("missing").join(","));
console.log(read("fn").join(","));
```

## prints {"mode":"minify"}: code

```
function sink(value){return typeof value}function read(key){var object={x:1,fn:function(){}};return[object.x,sink(object.fn),sink(object["fn"]),sink(object.fn),typeof object[key],object.x]}console.log(read("missing").join(","));console.log(read("fn").join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sink(value){return typeof value}function read(key){var object={x:1,fn:function(){}};return[object.x,sink(object.fn),sink(object.fn),sink(object.fn),typeof object[key],object.x]}console.log(read("missing").join(",")),console.log(read("fn").join(","));
```

## prints {"mode":"copy"}: code

```
function sink(value) {
	return typeof value;
}
function read(key) {
	var object = { x: 1, fn: function () {} };
	return [
		object.x,
		sink(object.fn),
		sink(object["fn"]),
		sink(object.fn),
		typeof object[key],
		object.x
	];
}
console.log(read("missing").join(","));
console.log(read("fn").join(","));

```
