## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] ,[22,23] name[24,30] )[30,31] {[32,33] const[35,40] name[41,47] =[48,49] void[50,54] name[55,61] .[61,62] name[62,67] ;[67,68] const[70,75] name[76,81] =[82,83] name[84,90] .[90,91] name[91,97] ==/!=/===/!==[98,101] name[102,111] ;[111,112] return[114,120] name[121,127] .[127,128] name[128,132] ([132,133] {[133,134] string[135,143|136,142]="voided" :[143,144] name[145,151] ,[151,152] string[153,160|154,159]="equal" :[160,161] name[162,167] }[168,169] )[169,170] ;[170,171] }[172,173] function[174,182] name[183,188] ([188,189] name[189,195] ,[195,196] name[197,203] )[203,204] {[205,206] const[208,213] name[214,218] =[219,220] void[221,225] name[226,232] .[232,233] name[233,238] ;[238,239] return[241,247] name[248,254] .[254,255] name[255,259] ([259,260] name[260,264] )[264,265] ;[265,266] }[267,268] var[269,272] name[273,279] =[280,281] {[282,283] name[285,288] name[289,294] ([294,295] )[295,296] {[297,298] name[299,306] .[306,307] name[307,310] ([310,311] string[311,318|312,317]="first" )[318,319] ;[319,320] return[321,327] num[328,329] ;[329,330] }[331,332] ,[332,333] name[335,338] name[339,345] ([345,346] )[346,347] {[348,349] name[350,357] .[357,358] name[358,361] ([361,362] string[362,370|363,369]="second" )[370,371] ;[371,372] return[373,379] num[380,381] ;[381,382] }[383,384] }[385,386] ;[386,387] var[388,391] name[392,398] =[399,400] {[401,402] name[404,407] name[408,412] ([412,413] )[413,414] {[415,416] name[419,426] .[426,427] name[427,430] ([430,431] string[431,439|432,438]="callee" )[439,440] ;[440,441] return[444,450] function[451,459] ([460,461] name[461,466] )[466,467] {[468,469] name[470,477] .[477,478] name[478,481] ([481,482] name[482,486] .[486,487] name[487,496] ([496,497] name[497,502] )[502,503] )[503,504] ;[504,505] }[506,507] ;[507,508] }[510,511] }[512,513] ;[513,514] name[515,521] ([521,522] name[522,528] ,[528,529] name[530,536] )[536,537] ;[537,538] name[539,544] ([544,545] name[545,551] ,[551,552] name[553,559] )[559,560] ;[560,561] end=562
```

## parses: tree

```
Program[0,562] sourceType="module"
  body[0]: FunctionDeclaration[0,173]
    id: Identifier[9,15] name="joined"
    params[0]: Identifier[16,22] name="object"
    params[1]: Identifier[24,30] name="target"
    body: BlockStatement[32,173]
      body[0]: VariableDeclaration[35,68] kind="const"
        declarations: VariableDeclarator[41,67]
          id: Identifier[41,47] name="voided"
          init: UnaryExpression[50,67] prefix operator="void"
            argument: MemberExpression[55,67]
              object: Identifier[55,61] name="object"
              property: Identifier[62,67] name="first"
      body[1]: VariableDeclaration[70,112] kind="const"
        declarations: VariableDeclarator[76,111]
          id: Identifier[76,81] name="equal"
          init: BinaryExpression[84,111] operator="==="
            left: MemberExpression[84,97]
              object: Identifier[84,90] name="object"
              property: Identifier[91,97] name="second"
            right: Identifier[102,111] name="undefined"
      body[2]: ReturnStatement[114,171]
        argument: CallExpression[121,170]
          callee: MemberExpression[121,132]
            object: Identifier[121,127] name="target"
            property: Identifier[128,132] name="send"
          arguments: ObjectExpression[133,169]
            properties[0]: Property[135,151] kind="init"
              key: Literal[135,143] value="voided" raw="\"voided\""
              value: Identifier[145,151] name="voided"
            properties[1]: Property[153,167] kind="init"
              key: Literal[153,160] value="equal" raw="\"equal\""
              value: Identifier[162,167] name="equal"
  body[1]: FunctionDeclaration[174,268]
    id: Identifier[183,188] name="alone"
    params[0]: Identifier[189,195] name="object"
    params[1]: Identifier[197,203] name="target"
    body: BlockStatement[205,268]
      body[0]: VariableDeclaration[208,239] kind="const"
        declarations: VariableDeclarator[214,238]
          id: Identifier[214,218] name="only"
          init: UnaryExpression[221,238] prefix operator="void"
            argument: MemberExpression[226,238]
              object: Identifier[226,232] name="object"
              property: Identifier[233,238] name="first"
      body[1]: ReturnStatement[241,266]
        argument: CallExpression[248,265]
          callee: MemberExpression[248,259]
            object: Identifier[248,254] name="target"
            property: Identifier[255,259] name="send"
          arguments: Identifier[260,264] name="only"
  body[2]: VariableDeclaration[269,387] kind="var"
    declarations: VariableDeclarator[273,386]
      id: Identifier[273,279] name="object"
      init: ObjectExpression[282,386]
        properties[0]: Property[285,332] kind="get"
          key: Identifier[289,294] name="first"
          value: FunctionExpression[294,332]
            body: BlockStatement[297,332]
              body[0]: ExpressionStatement[299,320]
                expression: CallExpression[299,319]
                  callee: MemberExpression[299,310]
                    object: Identifier[299,306] name="console"
                    property: Identifier[307,310] name="log"
                  arguments: Literal[311,318] value="first" raw="\"first\""
              body[1]: ReturnStatement[321,330]
                argument: Literal[328,329] value=1 raw="1"
        properties[1]: Property[335,384] kind="get"
          key: Identifier[339,345] name="second"
          value: FunctionExpression[345,384]
            body: BlockStatement[348,384]
              body[0]: ExpressionStatement[350,372]
                expression: CallExpression[350,371]
                  callee: MemberExpression[350,361]
                    object: Identifier[350,357] name="console"
                    property: Identifier[358,361] name="log"
                  arguments: Literal[362,370] value="second" raw="\"second\""
              body[1]: ReturnStatement[373,382]
                argument: Literal[380,381] value=2 raw="2"
  body[3]: VariableDeclaration[388,514] kind="var"
    declarations: VariableDeclarator[392,513]
      id: Identifier[392,398] name="target"
      init: ObjectExpression[401,513]
        properties: Property[404,511] kind="get"
          key: Identifier[408,412] name="send"
          value: FunctionExpression[412,511]
            body: BlockStatement[415,511]
              body[0]: ExpressionStatement[419,441]
                expression: CallExpression[419,440]
                  callee: MemberExpression[419,430]
                    object: Identifier[419,426] name="console"
                    property: Identifier[427,430] name="log"
                  arguments: Literal[431,439] value="callee" raw="\"callee\""
              body[1]: ReturnStatement[444,508]
                argument: FunctionExpression[451,507]
                  params: Identifier[461,466] name="value"
                  body: BlockStatement[468,507]
                    body: ExpressionStatement[470,505]
                      expression: CallExpression[470,504]
                        callee: MemberExpression[470,481]
                          object: Identifier[470,477] name="console"
                          property: Identifier[478,481] name="log"
                        arguments: CallExpression[482,503]
                          callee: MemberExpression[482,496]
                            object: Identifier[482,486] name="JSON"
                            property: Identifier[487,496] name="stringify"
                          arguments: Identifier[497,502] name="value"
  body[4]: ExpressionStatement[515,538]
    expression: CallExpression[515,537]
      callee: Identifier[515,521] name="joined"
      arguments[0]: Identifier[522,528] name="object"
      arguments[1]: Identifier[530,536] name="target"
  body[5]: ExpressionStatement[539,561]
    expression: CallExpression[539,560]
      callee: Identifier[539,544] name="alone"
      arguments[0]: Identifier[545,551] name="object"
      arguments[1]: Identifier[553,559] name="target"
```

## prints {"mode":"beautify"}: code

```
function joined(object, target) {
  const voided = void object.first;
  const equal = object.second === undefined;
  return target.send({ voided: voided, equal: equal });
}
function alone(object, target) {
  const only = void object.first;
  return target.send(only);
}
var object = {
  get first() {
    console.log("first");
    return 1;
  },
  get second() {
    console.log("second");
    return 2;
  },
};
var target = {
  get send() {
    console.log("callee");
    return function (value) {
      console.log(JSON.stringify(value));
    };
  },
};
joined(object, target);
alone(object, target);
```

## prints {"mode":"minify"}: code

```
function joined(object,target){const voided=void object.first;const equal=object.second===undefined;return target.send({voided:voided,equal:equal})}function alone(object,target){const only=void object.first;return target.send(only)}var object={get first(){console.log("first");return 1},get second(){console.log("second");return 2}};var target={get send(){console.log("callee");return function(value){console.log(JSON.stringify(value))}}};joined(object,target);alone(object,target);
```

## prints {"mode":"minify","module":false,"mangle":false}: code

```
function joined(object,target){let voided=void object.first,equal=object.second===void 0;return target.send({voided:voided,equal:equal})}function alone(object,target){return object.first,target.send(void 0)}var object={get first(){return console.log("first"),1},get second(){return console.log("second"),2}},target={get send(){return console.log("callee"),function(value){console.log(JSON.stringify(value))}}};joined(object,target),alone(object,target);
```

## prints {"mode":"minify","module":false,"mangle":true}: code

```
function joined(e,t){let o=void e.first,n=e.second===void 0;return t.send({voided:o,equal:n})}function alone(e,t){return e.first,t.send(void 0)}var object={get first(){return console.log("first"),1},get second(){return console.log("second"),2}},target={get send(){return console.log("callee"),function(e){console.log(JSON.stringify(e))}}};joined(object,target),alone(object,target);
```

## prints {"mode":"copy"}: code

```
function joined(object, target) {
	const voided = void object.first;
	const equal = object.second === undefined;
	return target.send({ "voided": voided, "equal": equal });
}
function alone(object, target) {
	const only = void object.first;
	return target.send(only);
}
var object = {
	get first() { console.log("first"); return 1; },
	get second() { console.log("second"); return 2; }
};
var target = {
	get send() {
		console.log("callee");
		return function (value) { console.log(JSON.stringify(value)); };
	}
};
joined(object, target);
alone(object, target);

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
function joined(object,target){let voided=void object.first,equal=object.second===void 0;return target.send({voided:voided,equal:equal})}function alone(object,target){return object.first,target.send(void 0)}var object={get first(){return console.log("first"),1},get second(){return console.log("second"),2}},target={get send(){return console.log("callee"),function(value){console.log(JSON.stringify(value))}}};joined(object,target),alone(object,target);
```
