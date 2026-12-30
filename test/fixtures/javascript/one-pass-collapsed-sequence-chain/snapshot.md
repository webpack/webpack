## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[14,15] :[15,16] num[17,18] ,[18,19] name[20,21] :[21,22] {[23,24] name[25,26] :[26,27] num[28,29] }[30,31] }[32,33] ;[33,34] function[35,43] name[44,48] ([48,49] )[49,50] {[51,52] return[54,60] name[61,66] ;[66,67] }[68,69] function[70,78] name[79,84] ([84,85] name[85,89] )[89,90] {[91,92] name[94,101] .[101,102] name[102,105] ([105,106] ([109,110] function[110,118] ([119,120] name[120,125] )[125,126] {[127,128] return[132,138] name[139,144] .[144,145] name[145,146] ;[146,147] }[150,151] )[151,152] ([152,153] ([153,154] name[154,158] ,[158,159] name[160,164] ([164,165] )[165,166] )[166,167] )[167,168] )[170,171] ;[171,172] }[173,174] function[175,183] name[184,189] ([189,190] name[190,194] )[194,195] {[196,197] name[199,206] .[206,207] name[207,210] ([210,211] ([214,215] function[215,223] ([224,225] name[225,230] )[230,231] {[232,233] return[237,243] name[244,249] ;[249,250] }[253,254] )[254,255] ([255,256] ([256,257] name[257,261] ,[261,262] name[263,268] .[268,269] name[269,270] )[270,271] )[271,272] )[274,275] ;[275,276] }[277,278] function[279,287] name[288,292] ([292,293] name[293,297] )[297,298] {[299,300] name[302,309] .[309,310] name[310,313] ([313,314] ([317,318] function[318,326] ([327,328] name[328,333] )[333,334] {[335,336] return[340,346] name[347,352] .[352,353] name[353,354] .[354,355] name[355,356] +/-[357,358] num[359,360] ;[360,361] }[364,365] )[365,366] ([366,367] ([367,368] name[368,372] ,[372,373] name[374,378] ([378,379] )[379,380] )[380,381] )[381,382] )[384,385] ;[385,386] }[387,388] name[389,394] ([394,395] num[395,396] )[396,397] ;[397,398] name[399,404] ([404,405] num[405,406] )[406,407] ;[407,408] name[409,413] ([413,414] num[414,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,9] name="store"
      init: ObjectExpression[12,33]
        properties[0]: Property[14,18] kind="init"
          key: Identifier[14,15] name="a"
          value: Literal[17,18] value=1 raw="1"
        properties[1]: Property[20,31] kind="init"
          key: Identifier[20,21] name="b"
          value: ObjectExpression[23,31]
            properties: Property[25,29] kind="init"
              key: Identifier[25,26] name="c"
              value: Literal[28,29] value=2 raw="2"
  body[1]: FunctionDeclaration[35,69]
    id: Identifier[44,48] name="make"
    body: BlockStatement[51,69]
      body: ReturnStatement[54,67]
        argument: Identifier[61,66] name="store"
  body[2]: FunctionDeclaration[70,174]
    id: Identifier[79,84] name="first"
    params: Identifier[85,89] name="skip"
    body: BlockStatement[91,174]
      body: ExpressionStatement[94,172]
        expression: CallExpression[94,171]
          callee: MemberExpression[94,105]
            object: Identifier[94,101] name="console"
            property: Identifier[102,105] name="log"
          arguments: CallExpression[109,168]
            callee: FunctionExpression[110,151]
              params: Identifier[120,125] name="value"
              body: BlockStatement[127,151]
                body: ReturnStatement[132,147]
                  argument: MemberExpression[139,146]
                    object: Identifier[139,144] name="value"
                    property: Identifier[145,146] name="a"
            arguments: SequenceExpression[154,166]
              expressions[0]: Identifier[154,158] name="skip"
              expressions[1]: CallExpression[160,166]
                callee: Identifier[160,164] name="make"
  body[3]: FunctionDeclaration[175,278]
    id: Identifier[184,189] name="whole"
    params: Identifier[190,194] name="skip"
    body: BlockStatement[196,278]
      body: ExpressionStatement[199,276]
        expression: CallExpression[199,275]
          callee: MemberExpression[199,210]
            object: Identifier[199,206] name="console"
            property: Identifier[207,210] name="log"
          arguments: CallExpression[214,272]
            callee: FunctionExpression[215,254]
              params: Identifier[225,230] name="value"
              body: BlockStatement[232,254]
                body: ReturnStatement[237,250]
                  argument: Identifier[244,249] name="value"
            arguments: SequenceExpression[257,270]
              expressions[0]: Identifier[257,261] name="skip"
              expressions[1]: MemberExpression[263,270]
                object: Identifier[263,268] name="store"
                property: Identifier[269,270] name="b"
  body[4]: FunctionDeclaration[279,388]
    id: Identifier[288,292] name="deep"
    params: Identifier[293,297] name="skip"
    body: BlockStatement[299,388]
      body: ExpressionStatement[302,386]
        expression: CallExpression[302,385]
          callee: MemberExpression[302,313]
            object: Identifier[302,309] name="console"
            property: Identifier[310,313] name="log"
          arguments: CallExpression[317,382]
            callee: FunctionExpression[318,365]
              params: Identifier[328,333] name="value"
              body: BlockStatement[335,365]
                body: ReturnStatement[340,361]
                  argument: BinaryExpression[347,360] operator="+"
                    left: MemberExpression[347,356]
                      object: MemberExpression[347,354]
                        object: Identifier[347,352] name="value"
                        property: Identifier[353,354] name="b"
                      property: Identifier[355,356] name="c"
                    right: Literal[359,360] value=1 raw="1"
            arguments: SequenceExpression[368,380]
              expressions[0]: Identifier[368,372] name="skip"
              expressions[1]: CallExpression[374,380]
                callee: Identifier[374,378] name="make"
  body[5]: ExpressionStatement[389,398]
    expression: CallExpression[389,397]
      callee: Identifier[389,394] name="first"
      arguments: Literal[395,396] value=1 raw="1"
  body[6]: ExpressionStatement[399,408]
    expression: CallExpression[399,407]
      callee: Identifier[399,404] name="whole"
      arguments: Literal[405,406] value=2 raw="2"
  body[7]: ExpressionStatement[409,417]
    expression: CallExpression[409,416]
      callee: Identifier[409,413] name="deep"
      arguments: Literal[414,415] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var store = { a: 1, b: { c: 2 } };
function make() {
  return store;
}
function first(skip) {
  console.log(
    function (value) {
      return value.a;
    }((skip, make()))
  );
}
function whole(skip) {
  console.log(
    function (value) {
      return value;
    }((skip, store.b))
  );
}
function deep(skip) {
  console.log(
    function (value) {
      return value.b.c + 1;
    }((skip, make()))
  );
}
first(1);
whole(2);
deep(3);
```

## prints {"mode":"minify"}: code

```
var store={a:1,b:{c:2}};function make(){return store}function first(skip){console.log(function(value){return value.a}((skip,make())))}function whole(skip){console.log(function(value){return value}((skip,store.b)))}function deep(skip){console.log(function(value){return value.b.c+1}((skip,make())))}first(1);whole(2);deep(3);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var store={a:1,b:{c:2}};function make(){return store}console.log(make().a),console.log(store.b),console.log(make().b.c+1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var store={a:1,b:{c:2}};function make(){return store}function first(skip){console.log(make().a)}function whole(skip){console.log(store.b)}function deep(skip){console.log(make().b.c+1)}first(1),whole(2),deep(3);
```

## prints {"mode":"copy"}: code

```
var store = { a: 1, b: { c: 2 } };
function make() {
	return store;
}
function first(skip) {
	console.log(
		(function (value) {
			return value.a;
		})((skip, make()))
	);
}
function whole(skip) {
	console.log(
		(function (value) {
			return value;
		})((skip, store.b))
	);
}
function deep(skip) {
	console.log(
		(function (value) {
			return value.b.c + 1;
		})((skip, make()))
	);
}
first(1);
whole(2);
deep(3);

```
