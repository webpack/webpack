## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] const[21,26] name[27,28] =[29,30] {[31,32] string[33,44|34,43]="__proto__" :[44,45] null[46,50] }[51,52] ;[52,53] return[55,61] [[62,63] name[63,69] ([69,70] name[70,71] .[71,72] name[72,81] )[81,82] ,[82,83] name[84,90] ([90,91] name[91,92] [[92,93] string[93,104|94,103]="__proto__" ][104,105] )[105,106] ][106,107] ;[107,108] }[109,110] function[111,119] name[120,126] ([126,127] )[127,128] {[129,130] const[132,137] name[138,139] =[140,141] {[142,143] string[144,155|145,154]="__proto__" :[155,156] null[157,161] ,[161,162] name[163,164] :[164,165] num[166,167] }[168,169] ;[169,170] return[172,178] [[179,180] name[180,186] ([186,187] name[187,188] .[188,189] name[189,198] )[198,199] ,[199,200] name[201,202] .[202,203] name[203,204] ][204,205] ;[205,206] }[207,208] function[209,217] name[218,222] ([222,223] )[223,224] {[225,226] const[228,233] name[234,235] =[236,237] {[238,239] string[240,243|241,242]="x" :[243,244] num[245,246] ,[246,247] string[248,259|249,258]="__proto__" :[259,260] null[261,265] }[266,267] ;[267,268] return[270,276] [[277,278] name[278,279] .[279,280] name[280,281] ,[281,282] name[283,289] ([289,290] name[290,291] .[291,292] name[292,301] )[301,302] ][302,303] ;[303,304] }[305,306] function[307,315] name[316,324] ([324,325] )[325,326] {[327,328] const[330,335] name[336,337] =[338,339] {[340,341] [[342,343] string[343,354|344,353]="__proto__" ][354,355] :[355,356] null[357,361] }[362,363] ;[363,364] return[366,372] name[373,379] ([379,380] name[380,381] .[381,382] name[382,391] )[391,392] ;[392,393] }[394,395] function[396,404] name[405,414] ([414,415] )[415,416] {[417,418] const[420,425] name[426,435] =[436,437] num[438,439] ;[439,440] const[442,447] name[448,449] =[450,451] {[452,453] name[454,463] }[464,465] ;[465,466] return[468,474] name[475,476] .[476,477] name[477,486] ;[486,487] }[488,489] name[490,497] .[497,498] name[498,501] ([501,502] name[502,506] .[506,507] name[507,516] ([516,517] [[517,518] name[518,524] ([524,525] )[525,526] ,[526,527] name[528,534] ([534,535] )[535,536] ,[536,537] name[538,542] ([542,543] )[543,544] ,[544,545] name[546,554] ([554,555] )[555,556] ,[556,557] name[558,567] ([567,568] )[568,569] ][569,570] )[570,571] )[571,572] ;[572,573] end=574
```

## parses: tree

```
Program[0,574] sourceType="module"
  body[0]: FunctionDeclaration[0,110]
    id: Identifier[9,15] name="quoted"
    body: BlockStatement[18,110]
      body[0]: VariableDeclaration[21,53] kind="const"
        declarations: VariableDeclarator[27,52]
          id: Identifier[27,28] name="o"
          init: ObjectExpression[31,52]
            properties: Property[33,50] kind="init"
              key: Literal[33,44] value="__proto__" raw="\"__proto__\""
              value: Literal[46,50] raw="null"
      body[1]: ReturnStatement[55,108]
        argument: ArrayExpression[62,107]
          elements[0]: CallExpression[63,82]
            callee: Identifier[63,69] name="String"
            arguments: MemberExpression[70,81]
              object: Identifier[70,71] name="o"
              property: Identifier[72,81] name="__proto__"
          elements[1]: CallExpression[84,106]
            callee: Identifier[84,90] name="String"
            arguments: MemberExpression[91,105] computed
              object: Identifier[91,92] name="o"
              property: Literal[93,104] value="__proto__" raw="\"__proto__\""
  body[1]: FunctionDeclaration[111,208]
    id: Identifier[120,126] name="single"
    body: BlockStatement[129,208]
      body[0]: VariableDeclaration[132,170] kind="const"
        declarations: VariableDeclarator[138,169]
          id: Identifier[138,139] name="o"
          init: ObjectExpression[142,169]
            properties[0]: Property[144,161] kind="init"
              key: Literal[144,155] value="__proto__" raw="'__proto__'"
              value: Literal[157,161] raw="null"
            properties[1]: Property[163,167] kind="init"
              key: Identifier[163,164] name="x"
              value: Literal[166,167] value=1 raw="1"
      body[1]: ReturnStatement[172,206]
        argument: ArrayExpression[179,205]
          elements[0]: CallExpression[180,199]
            callee: Identifier[180,186] name="String"
            arguments: MemberExpression[187,198]
              object: Identifier[187,188] name="o"
              property: Identifier[189,198] name="__proto__"
          elements[1]: MemberExpression[201,204]
            object: Identifier[201,202] name="o"
            property: Identifier[203,204] name="x"
  body[2]: FunctionDeclaration[209,306]
    id: Identifier[218,222] name="last"
    body: BlockStatement[225,306]
      body[0]: VariableDeclaration[228,268] kind="const"
        declarations: VariableDeclarator[234,267]
          id: Identifier[234,235] name="o"
          init: ObjectExpression[238,267]
            properties[0]: Property[240,246] kind="init"
              key: Literal[240,243] value="x" raw="\"x\""
              value: Literal[245,246] value=2 raw="2"
            properties[1]: Property[248,265] kind="init"
              key: Literal[248,259] value="__proto__" raw="\"__proto__\""
              value: Literal[261,265] raw="null"
      body[1]: ReturnStatement[270,304]
        argument: ArrayExpression[277,303]
          elements[0]: MemberExpression[278,281]
            object: Identifier[278,279] name="o"
            property: Identifier[280,281] name="x"
          elements[1]: CallExpression[283,302]
            callee: Identifier[283,289] name="String"
            arguments: MemberExpression[290,301]
              object: Identifier[290,291] name="o"
              property: Identifier[292,301] name="__proto__"
  body[3]: FunctionDeclaration[307,395]
    id: Identifier[316,324] name="computed"
    body: BlockStatement[327,395]
      body[0]: VariableDeclaration[330,364] kind="const"
        declarations: VariableDeclarator[336,363]
          id: Identifier[336,337] name="o"
          init: ObjectExpression[340,363]
            properties: Property[342,361] computed kind="init"
              key: Literal[343,354] value="__proto__" raw="\"__proto__\""
              value: Literal[357,361] raw="null"
      body[1]: ReturnStatement[366,393]
        argument: CallExpression[373,392]
          callee: Identifier[373,379] name="String"
          arguments: MemberExpression[380,391]
            object: Identifier[380,381] name="o"
            property: Identifier[382,391] name="__proto__"
  body[4]: FunctionDeclaration[396,489]
    id: Identifier[405,414] name="shorthand"
    body: BlockStatement[417,489]
      body[0]: VariableDeclaration[420,440] kind="const"
        declarations: VariableDeclarator[426,439]
          id: Identifier[426,435] name="__proto__"
          init: Literal[438,439] value=7 raw="7"
      body[1]: VariableDeclaration[442,466] kind="const"
        declarations: VariableDeclarator[448,465]
          id: Identifier[448,449] name="o"
          init: ObjectExpression[452,465]
            properties: Property[454,463] shorthand kind="init"
              key: Identifier[454,463] name="__proto__"
              value: Identifier[454,463] name="__proto__"
      body[2]: ReturnStatement[468,487]
        argument: MemberExpression[475,486]
          object: Identifier[475,476] name="o"
          property: Identifier[477,486] name="__proto__"
  body[5]: ExpressionStatement[490,573]
    expression: CallExpression[490,572]
      callee: MemberExpression[490,501]
        object: Identifier[490,497] name="console"
        property: Identifier[498,501] name="log"
      arguments: CallExpression[502,571]
        callee: MemberExpression[502,516]
          object: Identifier[502,506] name="JSON"
          property: Identifier[507,516] name="stringify"
        arguments: ArrayExpression[517,570]
          elements[0]: CallExpression[518,526]
            callee: Identifier[518,524] name="quoted"
          elements[1]: CallExpression[528,536]
            callee: Identifier[528,534] name="single"
          elements[2]: CallExpression[538,544]
            callee: Identifier[538,542] name="last"
          elements[3]: CallExpression[546,556]
            callee: Identifier[546,554] name="computed"
          elements[4]: CallExpression[558,569]
            callee: Identifier[558,567] name="shorthand"
```

## prints {"mode":"beautify"}: code

```
function quoted() {
  const o = { __proto__: null };
  return [String(o.__proto__), String(o["__proto__"])];
}
function single() {
  const o = { __proto__: null, x: 1 };
  return [String(o.__proto__), o.x];
}
function last() {
  const o = { x: 2, __proto__: null };
  return [o.x, String(o.__proto__)];
}
function computed() {
  const o = { ["__proto__"]: null };
  return String(o.__proto__);
}
function shorthand() {
  const __proto__ = 7;
  const o = { ["__proto__"]: __proto__ };
  return o.__proto__;
}
console.log(
  JSON.stringify([quoted(), single(), last(), computed(), shorthand()])
);
```

## prints {"mode":"minify"}: code

```
function quoted(){const o={__proto__:null};return[String(o.__proto__),String(o["__proto__"])]}function single(){const o={__proto__:null,x:1};return[String(o.__proto__),o.x]}function last(){const o={x:2,__proto__:null};return[o.x,String(o.__proto__)]}function computed(){const o={["__proto__"]:null};return String(o.__proto__)}function shorthand(){const __proto__=7;const o={["__proto__"]:__proto__};return o.__proto__}console.log(JSON.stringify([quoted(),single(),last(),computed(),shorthand()]));
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
function quoted(){let o={__proto__:null};return[o.__proto__+"",o.__proto__+""]}function single(){let o={__proto__:null,x:1};return[o.__proto__+"",o.x]}function last(){let o={x:2,__proto__:null};return[o.x,o.__proto__+""]}function computed(){return"null"}function shorthand(){return 7}console.log(JSON.stringify([quoted(),single(),last(),computed(),shorthand()]));
```

## prints {"mode":"minify","compress":{"unsafe":true,"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(JSON.stringify([function(){let o={__proto__:null};return[o.__proto__+"",o.__proto__+""]}(),function(){let o={__proto__:null,x:1};return[o.__proto__+"",o.x]}(),function(){let o={x:2,__proto__:null};return[o.x,o.__proto__+""]}(),"null",7]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function quoted(){let o={__proto__:null};return[String(o.__proto__),String(o.__proto__)]}function single(){let o={__proto__:null,x:1};return[String(o.__proto__),o.x]}function last(){let o={x:2,__proto__:null};return[o.x,String(o.__proto__)]}function computed(){return"null"}function shorthand(){return 7}console.log(JSON.stringify([quoted(),single(),last(),computed(),shorthand()]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(JSON.stringify([function(){let o={__proto__:null};return[String(o.__proto__),String(o.__proto__)]}(),function(){let o={__proto__:null,x:1};return[String(o.__proto__),o.x]}(),function(){let o={x:2,__proto__:null};return[o.x,String(o.__proto__)]}(),"null",7]));
```

## prints {"mode":"copy"}: code

```
function quoted() {
	const o = { "__proto__": null };
	return [String(o.__proto__), String(o["__proto__"])];
}
function single() {
	const o = { '__proto__': null, x: 1 };
	return [String(o.__proto__), o.x];
}
function last() {
	const o = { "x": 2, "__proto__": null };
	return [o.x, String(o.__proto__)];
}
function computed() {
	const o = { ["__proto__"]: null };
	return String(o.__proto__);
}
function shorthand() {
	const __proto__ = 7;
	const o = { __proto__ };
	return o.__proto__;
}
console.log(JSON.stringify([quoted(), single(), last(), computed(), shorthand()]));

```
