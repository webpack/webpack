## tokenizes: tokens

```
name[0,7] .[7,8] name[8,17] =[18,19] function[20,28] ([29,30] name[30,39] )[39,40] {[41,42] var[44,47] name[48,54] =[55,56] {[57,58] }[58,59] ;[59,60] name[62,68] [[68,69] name[69,78] ][78,79] =[80,81] num[82,83] ;[83,84] return[86,92] name[93,99] [[99,100] name[100,109] ][109,110] ;[110,111] }[112,113] ;[113,114] name[115,122] .[122,123] name[123,132] =[133,134] function[135,143] ([144,145] name[145,154] )[154,155] {[156,157] name[159,163] ([163,164] string[164,166|165,165]="" )[166,167] ;[167,168] var[170,173] name[174,180] =[181,182] {[183,184] }[184,185] ;[185,186] name[188,194] [[194,195] name[195,204] ][204,205] =[206,207] num[208,209] ;[209,210] return[212,218] name[219,225] [[225,226] name[226,235] ][235,236] ;[236,237] }[238,239] ;[239,240] name[241,248] .[248,249] name[249,259] =[260,261] {[262,263] name[265,273] ([273,274] )[274,275] {[276,277] name[280,287] .[287,288] name[288,291] ([291,292] string[292,301|293,300]="convert" )[301,302] ;[302,303] return[306,312] string[313,319|314,318]="slot" ;[319,320] }[322,323] }[324,325] ;[325,326] var[327,330] name[331,346] =[347,348] {[349,350] }[350,351] ;[351,352] name[353,368] [[368,369] name[369,376] .[376,377] name[377,387] ][387,388] =[389,390] num[391,392] ;[392,393] name[394,401] .[401,402] name[402,405] ([405,406] name[406,413] .[413,414] name[414,423] ([423,424] string[424,432|425,431]="shadow" )[432,433] ,[433,434] name[435,442] .[442,443] name[443,452] ([452,453] string[453,461|454,460]="pinned" )[461,462] ,[462,463] name[464,479] .[479,480] name[480,484] )[484,485] ;[485,486] name[487,494] .[494,495] name[495,498] ([498,499] ([499,500] {[500,501] [[502,503] name[503,512] ][512,513] :[513,514] function[515,523] ([524,525] )[525,526] {[527,528] }[528,529] }[530,531] )[531,532] .[532,533] name[533,542] .[542,543] name[543,547] )[547,548] ;[548,549] end=550
```

## parses: tree

```
Program[0,550] sourceType="module"
  body[0]: ExpressionStatement[0,114]
    expression: AssignmentExpression[0,113] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,7] name="console"
        property: Identifier[8,17] name="shadowKey"
      right: FunctionExpression[20,113]
        params: Identifier[30,39] name="undefined"
        body: BlockStatement[41,113]
          body[0]: VariableDeclaration[44,60] kind="var"
            declarations: VariableDeclarator[48,59]
              id: Identifier[48,54] name="object"
              init: ObjectExpression[57,59]
          body[1]: ExpressionStatement[62,84]
            expression: AssignmentExpression[62,83] operator="="
              left: MemberExpression[62,79] computed
                object: Identifier[62,68] name="object"
                property: Identifier[69,78] name="undefined"
              right: Literal[82,83] value=2 raw="2"
          body[2]: ReturnStatement[86,111]
            argument: MemberExpression[93,110] computed
              object: Identifier[93,99] name="object"
              property: Identifier[100,109] name="undefined"
  body[1]: ExpressionStatement[115,240]
    expression: AssignmentExpression[115,239] operator="="
      left: MemberExpression[115,132]
        object: Identifier[115,122] name="console"
        property: Identifier[123,132] name="pinnedKey"
      right: FunctionExpression[135,239]
        params: Identifier[145,154] name="undefined"
        body: BlockStatement[156,239]
          body[0]: ExpressionStatement[159,168]
            expression: CallExpression[159,167]
              callee: Identifier[159,163] name="eval"
              arguments: Literal[164,166] raw="\"\""
          body[1]: VariableDeclaration[170,186] kind="var"
            declarations: VariableDeclarator[174,185]
              id: Identifier[174,180] name="object"
              init: ObjectExpression[183,185]
          body[2]: ExpressionStatement[188,210]
            expression: AssignmentExpression[188,209] operator="="
              left: MemberExpression[188,205] computed
                object: Identifier[188,194] name="object"
                property: Identifier[195,204] name="undefined"
              right: Literal[208,209] value=3 raw="3"
          body[3]: ReturnStatement[212,237]
            argument: MemberExpression[219,236] computed
              object: Identifier[219,225] name="object"
              property: Identifier[226,235] name="undefined"
  body[2]: ExpressionStatement[241,326]
    expression: AssignmentExpression[241,325] operator="="
      left: MemberExpression[241,259]
        object: Identifier[241,248] name="console"
        property: Identifier[249,259] name="convertKey"
      right: ObjectExpression[262,325]
        properties: Property[265,323] method kind="init"
          key: Identifier[265,273] name="toString"
          value: FunctionExpression[273,323]
            body: BlockStatement[276,323]
              body[0]: ExpressionStatement[280,303]
                expression: CallExpression[280,302]
                  callee: MemberExpression[280,291]
                    object: Identifier[280,287] name="console"
                    property: Identifier[288,291] name="log"
                  arguments: Literal[292,301] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[306,320]
                argument: Literal[313,319] value="slot" raw="\"slot\""
  body[3]: VariableDeclaration[327,352] kind="var"
    declarations: VariableDeclarator[331,351]
      id: Identifier[331,346] name="convertedObject"
      init: ObjectExpression[349,351]
  body[4]: ExpressionStatement[353,393]
    expression: AssignmentExpression[353,392] operator="="
      left: MemberExpression[353,388] computed
        object: Identifier[353,368] name="convertedObject"
        property: MemberExpression[369,387]
          object: Identifier[369,376] name="console"
          property: Identifier[377,387] name="convertKey"
      right: Literal[391,392] value=4 raw="4"
  body[5]: ExpressionStatement[394,486]
    expression: CallExpression[394,485]
      callee: MemberExpression[394,405]
        object: Identifier[394,401] name="console"
        property: Identifier[402,405] name="log"
      arguments[0]: CallExpression[406,433]
        callee: MemberExpression[406,423]
          object: Identifier[406,413] name="console"
          property: Identifier[414,423] name="shadowKey"
        arguments: Literal[424,432] value="shadow" raw="\"shadow\""
      arguments[1]: CallExpression[435,462]
        callee: MemberExpression[435,452]
          object: Identifier[435,442] name="console"
          property: Identifier[443,452] name="pinnedKey"
        arguments: Literal[453,461] value="pinned" raw="\"pinned\""
      arguments[2]: MemberExpression[464,484]
        object: Identifier[464,479] name="convertedObject"
        property: Identifier[480,484] name="slot"
  body[6]: ExpressionStatement[487,549]
    expression: CallExpression[487,548]
      callee: MemberExpression[487,498]
        object: Identifier[487,494] name="console"
        property: Identifier[495,498] name="log"
      arguments: MemberExpression[499,547]
        object: MemberExpression[499,542]
          object: ObjectExpression[500,531]
            properties: Property[502,529] computed kind="init"
              key: Identifier[503,512] name="undefined"
              value: FunctionExpression[515,529]
                body: BlockStatement[527,529]
          property: Identifier[533,542] name="undefined"
        property: Identifier[543,547] name="name"
```

## prints {"mode":"beautify"}: code

```
console.shadowKey =
  function(undefined) {
    var object = {};
    object[undefined] = 2;
    return object[undefined];
  };
console.pinnedKey =
  function(undefined) {
    eval("");
    var object = {};
    object[undefined] = 3;
    return object[undefined];
  };
console.convertKey =
  {
    toString() {
      console.log("convert");
      return "slot";
    }
  };
var convertedObject = {};
convertedObject[console.convertKey] = 4;
console.log(
  console.shadowKey("shadow"),
  console.pinnedKey("pinned"),
  convertedObject.slot
);
console.log({ [undefined]: function() {} }.undefined.name);
```

## prints {"mode":"minify"}: code

```
console.shadowKey=function(undefined){var object={};object[undefined]=2;return object[undefined]};console.pinnedKey=function(undefined){eval("");var object={};object[undefined]=3;return object[undefined]};console.convertKey={toString(){console.log("convert");return"slot"}};var convertedObject={};convertedObject[console.convertKey]=4;console.log(console.shadowKey("shadow"),console.pinnedKey("pinned"),convertedObject.slot);console.log({[undefined]:function(){}}.undefined.name);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
console.shadowKey=function(undefined){var object={};return object[undefined]=2,object[undefined]},console.pinnedKey=function(undefined){eval(``);var object={};return object[undefined]=3,object[undefined]},console.convertKey={toString:()=>(console.log(`convert`),`slot`)};var convertedObject={};convertedObject[console.convertKey]=4,console.log(console.shadowKey(`shadow`),console.pinnedKey(`pinned`),convertedObject.slot),console.log({[undefined]:function(){}}[void 0].name);
```

## prints {"mode":"copy"}: code

```
console.shadowKey = function (undefined) {
	var object = {};
	object[undefined] = 2;
	return object[undefined];
};
console.pinnedKey = function (undefined) {
	eval("");
	var object = {};
	object[undefined] = 3;
	return object[undefined];
};
console.convertKey = {
	toString() {
		console.log("convert");
		return "slot";
	}
};
var convertedObject = {};
convertedObject[console.convertKey] = 4;
console.log(console.shadowKey("shadow"), console.pinnedKey("pinned"), convertedObject.slot);
console.log(({ [undefined]: function () {} }).undefined.name);

```
