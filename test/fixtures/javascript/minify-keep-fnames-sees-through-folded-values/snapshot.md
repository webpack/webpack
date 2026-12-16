## tokenizes: tokens

```
name[0,3] name[4,10] =[11,12] ([13,14] num[14,15] ,[15,16] ([17,18] num[18,19] ,[19,20] function[21,29] ([30,31] )[31,32] {[33,34] }[34,35] )[35,36] )[36,37] ;[37,38] name[39,42] name[43,49] =[50,51] ([52,53] num[53,54] ,[54,55] true[56,60] ?[61,62] function[63,71] ([72,73] )[73,74] {[75,76] }[76,77] :[78,79] num[80,81] )[81,82] ;[82,83] name[84,87] name[88,95] =[96,97] ([98,99] num[99,100] ,[100,101] num[102,103] ||[104,106] function[107,115] ([116,117] )[117,118] {[119,120] }[120,121] )[121,122] ;[122,123] name[124,127] name[128,133] =[134,135] ([136,137] num[137,138] ,[138,139] ([140,141] num[141,142] ,[142,143] ([144,145] num[145,146] ,[146,147] ([148,149] )[149,150] =>[151,153] num[154,155] )[155,156] )[156,157] )[157,158] ;[158,159] name[160,163] name[164,169] =[170,171] ([172,173] num[173,174] ,[174,175] ([176,177] num[177,178] ,[178,179] class[180,185] {[186,187] }[187,188] )[188,189] )[189,190] ;[190,191] name[192,195] name[196,200] =[201,202] ([203,204] ([204,205] num[205,206] ,[206,207] function[208,216] ([217,218] )[218,219] {[220,221] }[221,222] )[222,223] ,[223,224] ([225,226] num[226,227] ,[227,228] function[229,237] ([238,239] )[239,240] {[241,242] }[242,243] )[243,244] )[244,245] ;[245,246] const[247,252] name[253,259] =[260,261] {[262,263] name[264,272] :[272,273] ([274,275] num[275,276] ,[276,277] ([278,279] num[279,280] ,[280,281] function[282,290] ([291,292] )[292,293] {[294,295] }[295,296] )[296,297] )[297,298] }[299,300] ;[300,301] name[302,305] name[306,312] =[313,314] ([315,316] num[316,317] ,[317,318] function[319,327] ([328,329] )[329,330] {[331,332] }[332,333] )[333,334] ;[334,335] name[336,343] .[343,344] name[344,347] ([347,348] name[350,354] .[354,355] name[355,364] ([364,365] [[365,366] name[369,375] .[375,376] name[376,380] ,[380,381] name[384,390] .[390,391] name[391,395] ,[395,396] name[399,406] .[406,407] name[407,411] ,[411,412] name[415,420] .[420,421] name[421,425] ,[425,426] name[429,434] .[434,435] name[435,439] ,[439,440] name[443,447] .[447,448] name[448,452] ,[452,453] name[456,462] .[462,463] name[463,471] .[471,472] name[472,476] ,[476,477] name[480,486] .[486,487] name[487,491] ][493,494] )[494,495] )[496,497] ;[497,498] end=499
```

## parses: tree

```
Program[0,499] sourceType="module"
  body[0]: VariableDeclaration[0,38] kind="let"
    declarations: VariableDeclarator[4,37]
      id: Identifier[4,10] name="nested"
      init: SequenceExpression[14,36]
        expressions[0]: Literal[14,15] value=0 raw="0"
        expressions[1]: SequenceExpression[18,35]
          expressions[0]: Literal[18,19] value=0 raw="0"
          expressions[1]: FunctionExpression[21,35]
            body: BlockStatement[33,35]
  body[1]: VariableDeclaration[39,83] kind="let"
    declarations: VariableDeclarator[43,82]
      id: Identifier[43,49] name="folded"
      init: SequenceExpression[53,81]
        expressions[0]: Literal[53,54] value=0 raw="0"
        expressions[1]: ConditionalExpression[56,81]
          test: Literal[56,60] value=true raw="true"
          consequent: FunctionExpression[63,77]
            body: BlockStatement[75,77]
          alternate: Literal[80,81] value=0 raw="0"
  body[2]: VariableDeclaration[84,123] kind="let"
    declarations: VariableDeclarator[88,122]
      id: Identifier[88,95] name="logical"
      init: SequenceExpression[99,121]
        expressions[0]: Literal[99,100] value=0 raw="0"
        expressions[1]: LogicalExpression[102,121] operator="||"
          left: Literal[102,103] value=0 raw="0"
          right: FunctionExpression[107,121]
            body: BlockStatement[119,121]
  body[3]: VariableDeclaration[124,159] kind="let"
    declarations: VariableDeclarator[128,158]
      id: Identifier[128,133] name="arrow"
      init: SequenceExpression[137,157]
        expressions[0]: Literal[137,138] value=0 raw="0"
        expressions[1]: SequenceExpression[141,156]
          expressions[0]: Literal[141,142] value=0 raw="0"
          expressions[1]: SequenceExpression[145,155]
            expressions[0]: Literal[145,146] value=0 raw="0"
            expressions[1]: ArrowFunctionExpression[148,155] expression
              body: Literal[154,155] value=1 raw="1"
  body[4]: VariableDeclaration[160,191] kind="let"
    declarations: VariableDeclarator[164,190]
      id: Identifier[164,169] name="klass"
      init: SequenceExpression[173,189]
        expressions[0]: Literal[173,174] value=0 raw="0"
        expressions[1]: SequenceExpression[177,188]
          expressions[0]: Literal[177,178] value=0 raw="0"
          expressions[1]: ClassExpression[180,188]
            body: ClassBody[186,188]
  body[5]: VariableDeclaration[192,246] kind="let"
    declarations: VariableDeclarator[196,245]
      id: Identifier[196,200] name="last"
      init: SequenceExpression[204,244]
        expressions[0]: SequenceExpression[205,222]
          expressions[0]: Literal[205,206] value=0 raw="0"
          expressions[1]: FunctionExpression[208,222]
            body: BlockStatement[220,222]
        expressions[1]: SequenceExpression[226,243]
          expressions[0]: Literal[226,227] value=0 raw="0"
          expressions[1]: FunctionExpression[229,243]
            body: BlockStatement[241,243]
  body[6]: VariableDeclaration[247,301] kind="const"
    declarations: VariableDeclarator[253,300]
      id: Identifier[253,259] name="object"
      init: ObjectExpression[262,300]
        properties: Property[264,298] kind="init"
          key: Identifier[264,272] name="property"
          value: SequenceExpression[275,297]
            expressions[0]: Literal[275,276] value=0 raw="0"
            expressions[1]: SequenceExpression[279,296]
              expressions[0]: Literal[279,280] value=0 raw="0"
              expressions[1]: FunctionExpression[282,296]
                body: BlockStatement[294,296]
  body[7]: VariableDeclaration[302,335] kind="let"
    declarations: VariableDeclarator[306,334]
      id: Identifier[306,312] name="direct"
      init: SequenceExpression[316,333]
        expressions[0]: Literal[316,317] value=0 raw="0"
        expressions[1]: FunctionExpression[319,333]
          body: BlockStatement[331,333]
  body[8]: ExpressionStatement[336,498]
    expression: CallExpression[336,497]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments: CallExpression[350,495]
        callee: MemberExpression[350,364]
          object: Identifier[350,354] name="JSON"
          property: Identifier[355,364] name="stringify"
        arguments: ArrayExpression[365,494]
          elements[0]: MemberExpression[369,380]
            object: Identifier[369,375] name="nested"
            property: Identifier[376,380] name="name"
          elements[1]: MemberExpression[384,395]
            object: Identifier[384,390] name="folded"
            property: Identifier[391,395] name="name"
          elements[2]: MemberExpression[399,411]
            object: Identifier[399,406] name="logical"
            property: Identifier[407,411] name="name"
          elements[3]: MemberExpression[415,425]
            object: Identifier[415,420] name="arrow"
            property: Identifier[421,425] name="name"
          elements[4]: MemberExpression[429,439]
            object: Identifier[429,434] name="klass"
            property: Identifier[435,439] name="name"
          elements[5]: MemberExpression[443,452]
            object: Identifier[443,447] name="last"
            property: Identifier[448,452] name="name"
          elements[6]: MemberExpression[456,476]
            object: MemberExpression[456,471]
              object: Identifier[456,462] name="object"
              property: Identifier[463,471] name="property"
            property: Identifier[472,476] name="name"
          elements[7]: MemberExpression[480,491]
            object: Identifier[480,486] name="direct"
            property: Identifier[487,491] name="name"
```

## prints {"mode":"beautify"}: code

```
let nested = (0, 0, function () {});
let folded = (0, true ? function () {} : 0);
let logical = (0, 0 || function () {});
let arrow = (0, 0, 0, () => 1);
let klass = (0, 0, class {});
let last = (0, function () {}, 0, function () {});
const object = { property: (0, 0, function () {}) };
let direct = (0, function () {});
console.log(
  JSON.stringify(
    [
      nested.name,
      folded.name,
      logical.name,
      arrow.name,
      klass.name,
      last.name,
      object.property.name,
      direct.name
    ]
  )
);
```

## prints {"mode":"minify"}: code

```
let nested=(0,0,function(){});let folded=(0,true?function(){}:0);let logical=(0,0||function(){});let arrow=(0,0,0,()=>1);let klass=(0,0,class{});let last=(0,function(){},0,function(){});const object={property:(0,0,function(){})};let direct=(0,function(){});console.log(JSON.stringify([nested.name,folded.name,logical.name,arrow.name,klass.name,last.name,object.property.name,direct.name]));
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false,"keep_fnames":true,"keep_classnames":true}: code

```
let nested=(0,function(){}),folded=(0,function(){}),logical=(0,function(){}),arrow=(0,()=>1),klass=(0,class{}),last=(function(){},function(){});const object={property:(0,function(){})};let direct=(0,function(){});console.log(JSON.stringify([nested.name,folded.name,logical.name,arrow.name,klass.name,last.name,object.property.name,direct.name]));
```

## prints {"mode":"minify","compress":{"passes":2},"ecma":2020,"mangle":true,"keep_fnames":true,"keep_classnames":true}: code

```
let nested=(0,function(){}),folded=(0,function(){}),logical=(0,function(){}),arrow=(0,()=>1),klass=(0,class{}),last=(function(){},function(){});const object={property:(0,function(){})};let direct=(0,function(){});console.log(JSON.stringify([nested.name,folded.name,logical.name,arrow.name,klass.name,last.name,object.property.name,direct.name]));
```

## prints {"mode":"copy"}: code

```
let nested = (0, (0, function () {}));
let folded = (0, true ? function () {} : 0);
let logical = (0, 0 || function () {});
let arrow = (0, (0, (0, () => 1)));
let klass = (0, (0, class {}));
let last = ((0, function () {}), (0, function () {}));
const object = { property: (0, (0, function () {})) };
let direct = (0, function () {});
console.log(
	JSON.stringify([
		nested.name,
		folded.name,
		logical.name,
		arrow.name,
		klass.name,
		last.name,
		object.property.name,
		direct.name
	])
);

```
