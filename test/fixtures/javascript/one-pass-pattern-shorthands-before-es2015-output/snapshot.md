## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,25] )[25,26] {[27,28] const[30,35] {[36,37] name[38,43] ,[43,44] name[45,51] :[51,52] name[53,57] ,[57,58] name[59,64] =[65,66] num[67,68] }[69,70] =[71,72] name[73,80] ;[80,81] return[83,89] [[90,91] name[91,96] ,[96,97] name[98,102] ,[102,103] name[104,109] ][109,110] ;[110,111] }[112,113] function[114,122] name[123,132] ([132,133] {[133,134] name[135,139] ,[139,140] name[141,145] :[145,146] [[147,148] name[148,153] ][153,154] }[155,156] )[156,157] {[158,159] return[161,167] name[168,172] +/-[173,174] name[175,180] ;[180,181] }[182,183] name[184,187] name[188,192] ,[192,193] name[194,199] ;[199,200] ([201,202] {[202,203] name[204,208] ,[208,209] name[210,215] }[216,217] =[218,219] {[220,221] name[222,226] :[226,227] num[228,229] ,[229,230] name[231,236] :[236,237] num[238,239] }[240,241] )[241,242] ;[242,243] for[244,247] ([248,249] const[249,254] {[255,256] name[257,260] }[261,262] name[263,265] [[266,267] {[267,268] name[269,272] :[272,273] string[274,277|275,276]="a" }[278,279] ][279,280] )[280,281] name[282,289] .[289,290] name[290,293] ([293,294] name[294,297] )[297,298] ;[298,299] const[300,305] name[306,313] =[314,315] {[316,317] name[318,322] ,[322,323] name[324,329] }[330,331] ;[331,332] name[333,340] .[340,341] name[341,344] ([344,345] name[345,353] ([353,354] {[354,355] name[356,361] :[361,362] num[363,364] ,[364,365] name[366,372] :[372,373] num[374,375] }[376,377] )[377,378] ,[378,379] name[380,389] ([389,390] {[390,391] name[392,396] :[396,397] string[398,401|399,400]="n" ,[401,402] name[403,407] :[407,408] [[409,410] num[410,411] ][411,412] }[413,414] )[414,415] ,[415,416] name[417,424] )[424,425] ;[425,426] end=427
```

## parses: tree

```
Program[0,427] sourceType="module"
  body[0]: FunctionDeclaration[0,113]
    id: Identifier[9,17] name="declared"
    params: Identifier[18,25] name="options"
    body: BlockStatement[27,113]
      body[0]: VariableDeclaration[30,81] kind="const"
        declarations: VariableDeclarator[36,80]
          id: ObjectPattern[36,70]
            properties[0]: Property[38,43] shorthand kind="init"
              key: Identifier[38,43] name="width"
              value: Identifier[38,43] name="width"
            properties[1]: Property[45,57] kind="init"
              key: Identifier[45,51] name="height"
              value: Identifier[53,57] name="tall"
            properties[2]: Property[59,68] shorthand kind="init"
              key: Identifier[59,64] name="depth"
              value: AssignmentPattern[59,68]
                left: Identifier[59,64] name="depth"
                right: Literal[67,68] value=1 raw="1"
          init: Identifier[73,80] name="options"
      body[1]: ReturnStatement[83,111]
        argument: ArrayExpression[90,110]
          elements[0]: Identifier[91,96] name="width"
          elements[1]: Identifier[98,102] name="tall"
          elements[2]: Identifier[104,109] name="depth"
  body[1]: FunctionDeclaration[114,183]
    id: Identifier[123,132] name="parameter"
    params: ObjectPattern[133,156]
      properties[0]: Property[135,139] shorthand kind="init"
        key: Identifier[135,139] name="name"
        value: Identifier[135,139] name="name"
      properties[1]: Property[141,154] kind="init"
        key: Identifier[141,145] name="list"
        value: ArrayPattern[147,154]
          elements: Identifier[148,153] name="first"
    body: BlockStatement[158,183]
      body: ReturnStatement[161,181]
        argument: BinaryExpression[168,180] operator="+"
          left: Identifier[168,172] name="name"
          right: Identifier[175,180] name="first"
  body[2]: VariableDeclaration[184,200] kind="let"
    declarations[0]: VariableDeclarator[188,192]
      id: Identifier[188,192] name="left"
    declarations[1]: VariableDeclarator[194,199]
      id: Identifier[194,199] name="right"
  body[3]: ExpressionStatement[201,243]
    expression: AssignmentExpression[202,241] operator="="
      left: ObjectPattern[202,217]
        properties[0]: Property[204,208] shorthand kind="init"
          key: Identifier[204,208] name="left"
          value: Identifier[204,208] name="left"
        properties[1]: Property[210,215] shorthand kind="init"
          key: Identifier[210,215] name="right"
          value: Identifier[210,215] name="right"
      right: ObjectExpression[220,241]
        properties[0]: Property[222,229] kind="init"
          key: Identifier[222,226] name="left"
          value: Literal[228,229] value=1 raw="1"
        properties[1]: Property[231,239] kind="init"
          key: Identifier[231,236] name="right"
          value: Literal[238,239] value=2 raw="2"
  body[4]: ForOfStatement[244,299]
    left: VariableDeclaration[249,262] kind="const"
      declarations: VariableDeclarator[255,262]
        id: ObjectPattern[255,262]
          properties: Property[257,260] shorthand kind="init"
            key: Identifier[257,260] name="key"
            value: Identifier[257,260] name="key"
    right: ArrayExpression[266,280]
      elements: ObjectExpression[267,279]
        properties: Property[269,277] kind="init"
          key: Identifier[269,272] name="key"
          value: Literal[274,277] value="a" raw="\"a\""
    body: ExpressionStatement[282,299]
      expression: CallExpression[282,298]
        callee: MemberExpression[282,293]
          object: Identifier[282,289] name="console"
          property: Identifier[290,293] name="log"
        arguments: Identifier[294,297] name="key"
  body[5]: VariableDeclaration[300,332] kind="const"
    declarations: VariableDeclarator[306,331]
      id: Identifier[306,313] name="literal"
      init: ObjectExpression[316,331]
        properties[0]: Property[318,322] shorthand kind="init"
          key: Identifier[318,322] name="left"
          value: Identifier[318,322] name="left"
        properties[1]: Property[324,329] shorthand kind="init"
          key: Identifier[324,329] name="right"
          value: Identifier[324,329] name="right"
  body[6]: ExpressionStatement[333,426]
    expression: CallExpression[333,425]
      callee: MemberExpression[333,344]
        object: Identifier[333,340] name="console"
        property: Identifier[341,344] name="log"
      arguments[0]: CallExpression[345,378]
        callee: Identifier[345,353] name="declared"
        arguments: ObjectExpression[354,377]
          properties[0]: Property[356,364] kind="init"
            key: Identifier[356,361] name="width"
            value: Literal[363,364] value=2 raw="2"
          properties[1]: Property[366,375] kind="init"
            key: Identifier[366,372] name="height"
            value: Literal[374,375] value=3 raw="3"
      arguments[1]: CallExpression[380,415]
        callee: Identifier[380,389] name="parameter"
        arguments: ObjectExpression[390,414]
          properties[0]: Property[392,401] kind="init"
            key: Identifier[392,396] name="name"
            value: Literal[398,401] value="n" raw="\"n\""
          properties[1]: Property[403,412] kind="init"
            key: Identifier[403,407] name="list"
            value: ArrayExpression[409,412]
              elements: Literal[410,411] value=1 raw="1"
      arguments[2]: Identifier[417,424] name="literal"
```

## prints {"mode":"beautify"}: code

```
function declared(options) {
  const { width, height: tall, depth = 1 } = options;
  return [width, tall, depth];
}
function parameter({ name, list: [first] }) {
  return name + first;
}
let left, right;
({ left, right } = { left: 1, right: 2 });
for (const { key } of [{ key: "a" }]) console.log(key);
const literal = { left: left, right: right };
console.log(
  declared({ width: 2, height: 3 }),
  parameter({ name: "n", list: [1] }),
  literal
);
```

## prints {"mode":"minify"}: code

```
function declared(options){const{width,height:tall,depth=1}=options;return[width,tall,depth]}function parameter({name,list:[first]}){return name+first}let left,right;({left,right}={left:1,right:2});for(const{key}of[{key:"a"}])console.log(key);const literal={left:left,right:right};console.log(declared({width:2,height:3}),parameter({name:"n",list:[1]}),literal);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function declared(options){let{width,height:tall,depth=1}=options;return[width,tall,depth]}function parameter({name,list:[first]}){return name+first}let left,right;({left,right}={left:1,right:2});for(let{key}of[{key:"a"}])console.log(key);const literal={left:left,right:right};console.log(declared({width:2,height:3}),parameter({name:"n",list:[1]}),literal);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function declared(t){let{width:e,height:l,depth:i=1}=t;return[e,l,i]}function parameter({name:t,list:[e]}){return t+e}let left,right;({left,right}={left:1,right:2});for(let{key:t}of[{key:"a"}])console.log(t);const literal={left:left,right:right};console.log(declared({width:2,height:3}),parameter({name:"n",list:[1]}),literal);
```

## prints {"mode":"copy"}: code

```
function declared(options) {
	const { width, height: tall, depth = 1 } = options;
	return [width, tall, depth];
}
function parameter({ name, list: [first] }) {
	return name + first;
}
let left, right;
({ left, right } = { left: 1, right: 2 });
for (const { key } of [{ key: "a" }]) console.log(key);
const literal = { left, right };
console.log(declared({ width: 2, height: 3 }), parameter({ name: "n", list: [1] }), literal);

```
