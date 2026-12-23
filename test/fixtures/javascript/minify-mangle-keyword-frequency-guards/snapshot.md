## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,15|9,14]="outer" ;[15,16] {[17,18] const[19,24] name[25,31] =[32,33] {[34,35] name[36,39] :[39,40] num[41,42] }[43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] name[58,59] )[59,60] ;[60,61] for[62,65] ([66,67] const[67,72] name[73,77] in[78,80] name[81,87] )[87,88] name[89,96] .[96,97] name[97,100] ([100,101] name[101,107] [[107,108] name[108,112] ][112,113] )[113,114] ;[114,115] }[116,117] {[118,119] const[120,125] name[126,131] =[132,133] {[134,135] name[136,137] :[137,138] num[139,140] }[141,142] ;[142,143] const[144,149] name[150,156] =[157,158] {[159,160] name[161,162] :[162,163] num[164,165] }[166,167] ;[167,168] for[169,172] ([173,174] name[174,177] name[178,181] in[182,184] name[185,190] )[190,191] name[192,199] .[199,200] name[200,203] ([203,204] name[204,209] [[209,210] name[210,213] ][213,214] ,[214,215] name[216,222] .[222,223] name[223,224] )[224,225] ;[225,226] }[227,228] {[229,230] const[231,236] name[237,243] =[244,245] {[246,247] }[247,248] ;[248,249] name[250,257] .[257,258] name[258,261] ([261,262] string[262,268|263,267]="kept" )[268,269] ;[269,270] }[271,272] if[273,275] ([276,277] false[277,282] )[282,283] {[284,285] const[286,291] name[292,296] =[297,298] {[299,300] name[301,302] :[302,303] num[304,305] }[306,307] ;[307,308] for[309,312] ([313,314] const[314,319] name[320,323] in[324,326] name[327,331] )[331,332] name[333,340] .[340,341] name[341,344] ([344,345] name[345,349] [[349,350] name[350,353] ][353,354] )[354,355] ;[355,356] }[357,358] function[359,367] name[368,374] ([374,375] )[375,376] {[377,378] const[379,384] name[385,391] =[392,393] {[394,395] name[396,399] :[399,400] num[401,402] }[403,404] ;[404,405] for[406,409] ([410,411] const[411,416] name[417,420] in[421,423] name[424,430] )[430,431] name[432,439] .[439,440] name[440,443] ([443,444] name[444,450] [[450,451] name[451,454] ][454,455] )[455,456] ;[456,457] }[458,459] name[460,466] ([466,467] )[467,468] ;[468,469] end=470
```

## parses: tree

```
Program[0,470] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,5] name="e"
      init: Literal[8,15] value="outer" raw="'outer'"
  body[1]: BlockStatement[17,117]
    body[0]: VariableDeclaration[19,45] kind="const"
      declarations: VariableDeclarator[25,44]
        id: Identifier[25,31] name="object"
        init: ObjectExpression[34,44]
          properties: Property[36,42] kind="init"
            key: Identifier[36,39] name="foo"
            value: Literal[41,42] value=1 raw="1"
    body[1]: ExpressionStatement[46,61]
      expression: CallExpression[46,60]
        callee: MemberExpression[46,57]
          object: Identifier[46,53] name="console"
          property: Identifier[54,57] name="log"
        arguments: Identifier[58,59] name="e"
    body[2]: ForInStatement[62,115]
      left: VariableDeclaration[67,77] kind="const"
        declarations: VariableDeclarator[73,77]
          id: Identifier[73,77] name="name"
      right: Identifier[81,87] name="object"
      body: ExpressionStatement[89,115]
        expression: CallExpression[89,114]
          callee: MemberExpression[89,100]
            object: Identifier[89,96] name="console"
            property: Identifier[97,100] name="log"
          arguments: MemberExpression[101,113] computed
            object: Identifier[101,107] name="object"
            property: Identifier[108,112] name="name"
  body[2]: BlockStatement[118,228]
    body[0]: VariableDeclaration[120,143] kind="const"
      declarations: VariableDeclarator[126,142]
        id: Identifier[126,131] name="first"
        init: ObjectExpression[134,142]
          properties: Property[136,140] kind="init"
            key: Identifier[136,137] name="a"
            value: Literal[139,140] value=1 raw="1"
    body[1]: VariableDeclaration[144,168] kind="const"
      declarations: VariableDeclarator[150,167]
        id: Identifier[150,156] name="second"
        init: ObjectExpression[159,167]
          properties: Property[161,165] kind="init"
            key: Identifier[161,162] name="b"
            value: Literal[164,165] value=2 raw="2"
    body[2]: ForInStatement[169,226]
      left: VariableDeclaration[174,181] kind="let"
        declarations: VariableDeclarator[178,181]
          id: Identifier[178,181] name="key"
      right: Identifier[185,190] name="first"
      body: ExpressionStatement[192,226]
        expression: CallExpression[192,225]
          callee: MemberExpression[192,203]
            object: Identifier[192,199] name="console"
            property: Identifier[200,203] name="log"
          arguments[0]: MemberExpression[204,214] computed
            object: Identifier[204,209] name="first"
            property: Identifier[210,213] name="key"
          arguments[1]: MemberExpression[216,224]
            object: Identifier[216,222] name="second"
            property: Identifier[223,224] name="b"
  body[3]: BlockStatement[229,272]
    body[0]: VariableDeclaration[231,249] kind="const"
      declarations: VariableDeclarator[237,248]
        id: Identifier[237,243] name="unused"
        init: ObjectExpression[246,248]
    body[1]: ExpressionStatement[250,270]
      expression: CallExpression[250,269]
        callee: MemberExpression[250,261]
          object: Identifier[250,257] name="console"
          property: Identifier[258,261] name="log"
        arguments: Literal[262,268] value="kept" raw="'kept'"
  body[4]: IfStatement[273,358]
    test: Literal[277,282] value=false raw="false"
    consequent: BlockStatement[284,358]
      body[0]: VariableDeclaration[286,308] kind="const"
        declarations: VariableDeclarator[292,307]
          id: Identifier[292,296] name="dead"
          init: ObjectExpression[299,307]
            properties: Property[301,305] kind="init"
              key: Identifier[301,302] name="a"
              value: Literal[304,305] value=1 raw="1"
      body[1]: ForInStatement[309,356]
        left: VariableDeclaration[314,323] kind="const"
          declarations: VariableDeclarator[320,323]
            id: Identifier[320,323] name="key"
        right: Identifier[327,331] name="dead"
        body: ExpressionStatement[333,356]
          expression: CallExpression[333,355]
            callee: MemberExpression[333,344]
              object: Identifier[333,340] name="console"
              property: Identifier[341,344] name="log"
            arguments: MemberExpression[345,354] computed
              object: Identifier[345,349] name="dead"
              property: Identifier[350,353] name="key"
  body[5]: FunctionDeclaration[359,459]
    id: Identifier[368,374] name="nested"
    body: BlockStatement[377,459]
      body[0]: VariableDeclaration[379,405] kind="const"
        declarations: VariableDeclarator[385,404]
          id: Identifier[385,391] name="object"
          init: ObjectExpression[394,404]
            properties: Property[396,402] kind="init"
              key: Identifier[396,399] name="bar"
              value: Literal[401,402] value=2 raw="2"
      body[1]: ForInStatement[406,457]
        left: VariableDeclaration[411,420] kind="const"
          declarations: VariableDeclarator[417,420]
            id: Identifier[417,420] name="key"
        right: Identifier[424,430] name="object"
        body: ExpressionStatement[432,457]
          expression: CallExpression[432,456]
            callee: MemberExpression[432,443]
              object: Identifier[432,439] name="console"
              property: Identifier[440,443] name="log"
            arguments: MemberExpression[444,455] computed
              object: Identifier[444,450] name="object"
              property: Identifier[451,454] name="key"
  body[6]: ExpressionStatement[460,469]
    expression: CallExpression[460,468]
      callee: Identifier[460,466] name="nested"
```

## prints {"mode":"beautify"}: code

```
var e = "outer";
{
  const object = { foo: 1 };
  console.log(e);
  for (const name in object) console.log(object[name]);
}
{
  const first = { a: 1 };
  const second = { b: 2 };
  for (let key in first) console.log(first[key], second.b);
}
{
  const unused = {};
  console.log("kept");
}
if (false) {
  const dead = { a: 1 };
  for (const key in dead) console.log(dead[key]);
}
function nested() {
  const object = { bar: 2 };
  for (const key in object) console.log(object[key]);
}
nested();
```

## prints {"mode":"minify"}: code

```
var e="outer";{const object={foo:1};console.log(e);for(const name in object)console.log(object[name])}{const first={a:1};const second={b:2};for(let key in first)console.log(first[key],second.b)}{const unused={};console.log("kept")}if(false){const dead={a:1};for(const key in dead)console.log(dead[key])}function nested(){const object={bar:2};for(const key in object)console.log(object[key])}nested();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var e=`outer`;{let o={foo:1};console.log(e);for(let n in o)console.log(o[n])}{let o={a:1};for(let n in o)console.log(o[n],2)}console.log(`kept`);function nested(){let o={bar:2};for(let n in o)console.log(o[n])}nested();
```

## prints {"compress":false,"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
var e="outer";{const o={foo:1};console.log(e);for(const n in o)console.log(o[n])}{const o={a:1};const n={b:2};for(let s in o)console.log(o[s],n.b)}{const o={};console.log("kept")}if(false){const o={a:1};for(const n in o)console.log(o[n])}function nested(){const o={bar:2};for(const n in o)console.log(o[n])}nested();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":{"properties":true},"module":false,"ecma":2020,"mode":"minify"}: code

```
var e=`outer`;{let o={o:1};console.log(e);for(let n in o)console.log(o[n])}{let o={a:1};for(let n in o)console.log(o[n],2)}console.log(`kept`);function nested(){let o={i:2};for(let n in o)console.log(o[n])}nested();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":{"keep_fnames":true},"module":false,"ecma":2020,"mode":"minify"}: code

```
var e=`outer`;{let o={foo:1};console.log(e);for(let n in o)console.log(o[n])}{let o={a:1};for(let n in o)console.log(o[n],2)}console.log(`kept`);function nested(){let o={bar:2};for(let n in o)console.log(o[n])}nested();
```

## prints {"mode":"copy"}: code

```
var e = 'outer';
{ const object = { foo: 1 }; console.log(e); for (const name in object) console.log(object[name]); }
{ const first = { a: 1 }; const second = { b: 2 }; for (let key in first) console.log(first[key], second.b); }
{ const unused = {}; console.log('kept'); }
if (false) { const dead = { a: 1 }; for (const key in dead) console.log(dead[key]); }
function nested() { const object = { bar: 2 }; for (const key in object) console.log(object[key]); }
nested();

```

## prints {"mode":"minify","compress":true,"mangle":true,"ecma":2020}: code

```
var e=`outer`;{let o={foo:1};console.log(e);for(let n in o)console.log(o[n])}{let o={a:1};for(let n in o)console.log(o[n],2)}console.log(`kept`);function nested(){let o={bar:2};for(let n in o)console.log(o[n])}nested();
```
