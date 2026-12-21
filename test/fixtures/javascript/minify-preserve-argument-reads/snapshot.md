## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] return[26,32] {[33,34] name[35,36] :[36,37] name[38,43] .[43,44] name[44,48] ,[48,49] name[50,51] :[51,52] name[53,58] .[58,59] name[59,64] }[65,66] ;[66,67] }[68,69] name[70,77] .[77,78] name[78,81] ([81,82] name[82,88] ([88,89] {[89,90] name[91,94] name[95,99] ([99,100] )[100,101] {[102,103] name[104,111] .[111,112] name[112,115] ([115,116] string[116,121|117,120]="get" )[121,122] ;[122,123] return[124,130] num[131,132] ;[132,133] }[134,135] ,[135,136] name[137,142] :[142,143] num[144,145] }[146,147] )[147,148] )[148,149] ;[149,150] function[151,159] name[160,167] ([167,168] name[168,172] )[172,173] {[174,175] var[177,180] name[181,185] =[186,187] function[188,196] ([197,198] name[198,203] )[203,204] {[205,206] var[209,212] name[213,217] =[218,219] name[220,225] .[225,226] name[226,230] ;[230,231] return[234,240] name[241,245] &&[246,248] name[249,253] ([253,254] )[254,255] ;[255,256] }[258,259] ;[259,260] while[262,267] ([268,269] name[269,273] ([273,274] name[274,278] )[278,279] )[279,280] name[281,285] =[286,287] name[288,292] .[292,293] name[293,297] ;[297,298] return[300,306] name[307,311] ;[311,312] }[313,314] name[315,322] .[322,323] name[323,326] ([326,327] name[327,334] ([334,335] {[335,336] name[337,341] :[341,342] ([343,344] )[344,345] =>[346,348] false[349,354] }[355,356] )[356,357] .[357,358] name[358,362] ([362,363] )[363,364] )[364,365] ;[365,366] end=367
```

## parses: tree

```
Program[0,367] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,15] name="fields"
    params: Identifier[16,21] name="input"
    body: BlockStatement[23,69]
      body: ReturnStatement[26,67]
        argument: ObjectExpression[33,66]
          properties[0]: Property[35,48] kind="init"
            key: Identifier[35,36] name="a"
            value: MemberExpression[38,48]
              object: Identifier[38,43] name="input"
              property: Identifier[44,48] name="left"
          properties[1]: Property[50,64] kind="init"
            key: Identifier[50,51] name="b"
            value: MemberExpression[53,64]
              object: Identifier[53,58] name="input"
              property: Identifier[59,64] name="right"
  body[1]: ExpressionStatement[70,150]
    expression: CallExpression[70,149]
      callee: MemberExpression[70,81]
        object: Identifier[70,77] name="console"
        property: Identifier[78,81] name="log"
      arguments: CallExpression[82,148]
        callee: Identifier[82,88] name="fields"
        arguments: ObjectExpression[89,147]
          properties[0]: Property[91,135] kind="get"
            key: Identifier[95,99] name="left"
            value: FunctionExpression[99,135]
              body: BlockStatement[102,135]
                body[0]: ExpressionStatement[104,123]
                  expression: CallExpression[104,122]
                    callee: MemberExpression[104,115]
                      object: Identifier[104,111] name="console"
                      property: Identifier[112,115] name="log"
                    arguments: Literal[116,121] value="get" raw="\"get\""
                body[1]: ReturnStatement[124,133]
                  argument: Literal[131,132] value=1 raw="1"
          properties[1]: Property[137,145] kind="init"
            key: Identifier[137,142] name="right"
            value: Literal[144,145] value=2 raw="2"
  body[2]: FunctionDeclaration[151,314]
    id: Identifier[160,167] name="collect"
    params: Identifier[168,172] name="item"
    body: BlockStatement[174,314]
      body[0]: VariableDeclaration[177,260] kind="var"
        declarations: VariableDeclarator[181,259]
          id: Identifier[181,185] name="more"
          init: FunctionExpression[188,259]
            params: Identifier[198,203] name="value"
            body: BlockStatement[205,259]
              body[0]: VariableDeclaration[209,231] kind="var"
                declarations: VariableDeclarator[213,230]
                  id: Identifier[213,217] name="next"
                  init: MemberExpression[220,230]
                    object: Identifier[220,225] name="value"
                    property: Identifier[226,230] name="next"
              body[1]: ReturnStatement[234,256]
                argument: LogicalExpression[241,255] operator="&&"
                  left: Identifier[241,245] name="next"
                  right: CallExpression[249,255]
                    callee: Identifier[249,253] name="next"
      body[1]: WhileStatement[262,298]
        test: CallExpression[269,279]
          callee: Identifier[269,273] name="more"
          arguments: Identifier[274,278] name="item"
        body: ExpressionStatement[281,298]
          expression: AssignmentExpression[281,297] operator="="
            left: Identifier[281,285] name="item"
            right: MemberExpression[288,297]
              object: Identifier[288,292] name="item"
              property: Identifier[293,297] name="next"
      body[2]: ReturnStatement[300,312]
        argument: Identifier[307,311] name="item"
  body[3]: ExpressionStatement[315,366]
    expression: CallExpression[315,365]
      callee: MemberExpression[315,326]
        object: Identifier[315,322] name="console"
        property: Identifier[323,326] name="log"
      arguments: CallExpression[327,364]
        callee: MemberExpression[327,362]
          object: CallExpression[327,357]
            callee: Identifier[327,334] name="collect"
            arguments: ObjectExpression[335,356]
              properties: Property[337,354] kind="init"
                key: Identifier[337,341] name="next"
                value: ArrowFunctionExpression[343,354] expression
                  body: Literal[349,354] value=false raw="false"
          property: Identifier[358,362] name="next"
```

## prints {"mode":"beautify"}: code

```
function fields(input) {
  return { a: input.left, b: input.right };
}
console.log(
  fields({
    get left() {
      console.log("get");
      return 1;
    },
    right: 2,
  })
);
function collect(item) {
  var more = function (value) {
    var next = value.next;
    return next && next();
  };
  while (more(item)) item = item.next;
  return item;
}
console.log(collect({ next: () => false }).next());
```

## prints {"mode":"minify"}: code

```
function fields(input){return{a:input.left,b:input.right}}console.log(fields({get left(){console.log("get");return 1},right:2}));function collect(item){var more=function(value){var next=value.next;return next&&next()};while(more(item))item=item.next;return item}console.log(collect({next:()=>false}).next());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(input){return{a:input.left,b:input.right}}({get left(){return console.log("get"),1},right:2})),console.log(function(item){for(var more=function(value){var next=value.next;return next&&next()};more(item);)item=item.next;return item}({next:()=>!1}).next());
```

## prints {"mode":"copy"}: code

```
function fields(input) {
	return { a: input.left, b: input.right };
}
console.log(fields({ get left() { console.log("get"); return 1; }, right: 2 }));
function collect(item) {
	var more = function (value) {
		var next = value.next;
		return next && next();
	};
	while (more(item)) item = item.next;
	return item;
}
console.log(collect({ next: () => false }).next());

```
