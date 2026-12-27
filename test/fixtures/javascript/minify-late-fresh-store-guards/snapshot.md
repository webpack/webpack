## tokenizes: tokens

```
([0,1] num[1,2] ,[2,3] {[4,5] }[5,6] )[6,7] .[7,8] name[8,15] =[16,17] name[18,25] .[25,26] name[26,29] ([29,30] string[30,38|31,37]="object" )[38,39] ;[39,40] ([41,42] num[42,43] ,[43,44] [[45,46] ][46,47] )[47,48] .[48,49] name[49,56] =[57,58] name[59,66] .[66,67] name[67,70] ([70,71] string[71,78|72,77]="array" )[78,79] ;[79,80] ([81,82] num[82,83] ,[83,84] function[85,93] ([94,95] )[95,96] {[97,98] }[98,99] )[99,100] .[100,101] name[101,108] =[109,110] name[111,118] .[118,119] name[119,122] ([122,123] string[123,133|124,132]="function" )[133,134] ;[134,135] ([136,137] num[137,138] ,[138,139] regexp[140,143|141,142]=/x/ )[143,144] .[144,145] name[145,152] =[153,154] name[155,162] .[162,163] name[163,166] ([166,167] string[167,175|168,174]="regexp" )[175,176] ;[176,177] var[178,181] name[182,187] =[188,189] ([190,191] function[191,199] ([200,201] )[201,202] {[203,204] function[206,214] name[215,223] ([223,224] )[224,225] {[226,227] }[227,228] return[230,236] name[237,245] ;[245,246] }[247,248] )[248,249] ([249,250] )[250,251] ;[251,252] name[253,258] .[258,259] name[259,266] =[267,268] name[269,276] .[276,277] name[277,280] ([280,281] string[281,288|282,287]="moved" )[288,289] ;[289,290] name[291,298] .[298,299] name[299,302] ([302,303] string[303,309|304,308]="read" ,[309,310] ([311,312] ([312,313] num[313,314] ,[314,315] {[316,317] }[317,318] )[318,319] .[319,320] name[320,324] =[325,326] num[327,328] )[328,329] )[329,330] ;[330,331] name[332,339] .[339,340] name[340,343] ([343,344] string[344,354|345,353]="sequence" ,[354,355] ([356,357] ([357,358] ([358,359] num[359,360] ,[360,361] {[362,363] }[363,364] )[364,365] .[365,366] name[366,373] =[374,375] num[376,377] )[377,378] ,[378,379] num[380,381] )[381,382] )[382,383] ;[383,384] ([385,386] num[386,387] ,[387,388] {[389,390] }[390,391] )[391,392] .[392,393] name[393,400] =[401,402] {[403,404] name[406,409] name[410,415] ([415,416] )[416,417] {[418,419] name[422,429] .[429,430] name[430,433] ([433,434] string[434,446|435,445]="getter-rhs" )[446,447] ;[447,448] return[451,457] num[458,459] ;[459,460] }[462,463] }[464,465] .[465,466] name[466,471] ;[471,472] name[473,480] .[480,481] name[481,484] ([484,485] string[485,491|486,490]="done" )[491,492] ;[492,493] end=494
```

## parses: tree

```
Program[0,494] sourceType="module"
  body[0]: ExpressionStatement[0,40]
    expression: AssignmentExpression[0,39] operator="="
      left: MemberExpression[0,15]
        object: SequenceExpression[1,6]
          expressions[0]: Literal[1,2] value=0 raw="0"
          expressions[1]: ObjectExpression[4,6]
        property: Identifier[8,15] name="discard"
      right: CallExpression[18,39]
        callee: MemberExpression[18,29]
          object: Identifier[18,25] name="console"
          property: Identifier[26,29] name="log"
        arguments: Literal[30,38] value="object" raw="\"object\""
  body[1]: ExpressionStatement[41,80]
    expression: AssignmentExpression[41,79] operator="="
      left: MemberExpression[41,56]
        object: SequenceExpression[42,47]
          expressions[0]: Literal[42,43] value=0 raw="0"
          expressions[1]: ArrayExpression[45,47]
        property: Identifier[49,56] name="discard"
      right: CallExpression[59,79]
        callee: MemberExpression[59,70]
          object: Identifier[59,66] name="console"
          property: Identifier[67,70] name="log"
        arguments: Literal[71,78] value="array" raw="\"array\""
  body[2]: ExpressionStatement[81,135]
    expression: AssignmentExpression[81,134] operator="="
      left: MemberExpression[81,108]
        object: SequenceExpression[82,99]
          expressions[0]: Literal[82,83] value=0 raw="0"
          expressions[1]: FunctionExpression[85,99]
            body: BlockStatement[97,99]
        property: Identifier[101,108] name="discard"
      right: CallExpression[111,134]
        callee: MemberExpression[111,122]
          object: Identifier[111,118] name="console"
          property: Identifier[119,122] name="log"
        arguments: Literal[123,133] value="function" raw="\"function\""
  body[3]: ExpressionStatement[136,177]
    expression: AssignmentExpression[136,176] operator="="
      left: MemberExpression[136,152]
        object: SequenceExpression[137,143]
          expressions[0]: Literal[137,138] value=0 raw="0"
          expressions[1]: Literal[140,143] raw="/x/"
        property: Identifier[145,152] name="discard"
      right: CallExpression[155,176]
        callee: MemberExpression[155,166]
          object: Identifier[155,162] name="console"
          property: Identifier[163,166] name="log"
        arguments: Literal[167,175] value="regexp" raw="\"regexp\""
  body[4]: VariableDeclaration[178,252] kind="var"
    declarations: VariableDeclarator[182,251]
      id: Identifier[182,187] name="moved"
      init: CallExpression[190,251]
        callee: FunctionExpression[191,248]
          body: BlockStatement[203,248]
            body[0]: FunctionDeclaration[206,228]
              id: Identifier[215,223] name="returned"
              body: BlockStatement[226,228]
            body[1]: ReturnStatement[230,246]
              argument: Identifier[237,245] name="returned"
  body[5]: ExpressionStatement[253,290]
    expression: AssignmentExpression[253,289] operator="="
      left: MemberExpression[253,266]
        object: Identifier[253,258] name="moved"
        property: Identifier[259,266] name="discard"
      right: CallExpression[269,289]
        callee: MemberExpression[269,280]
          object: Identifier[269,276] name="console"
          property: Identifier[277,280] name="log"
        arguments: Literal[281,288] value="moved" raw="\"moved\""
  body[6]: ExpressionStatement[291,331]
    expression: CallExpression[291,330]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments[0]: Literal[303,309] value="read" raw="\"read\""
      arguments[1]: AssignmentExpression[312,328] operator="="
        left: MemberExpression[312,324]
          object: SequenceExpression[313,318]
            expressions[0]: Literal[313,314] value=0 raw="0"
            expressions[1]: ObjectExpression[316,318]
          property: Identifier[320,324] name="keep"
        right: Literal[327,328] value=7 raw="7"
  body[7]: ExpressionStatement[332,384]
    expression: CallExpression[332,383]
      callee: MemberExpression[332,343]
        object: Identifier[332,339] name="console"
        property: Identifier[340,343] name="log"
      arguments[0]: Literal[344,354] value="sequence" raw="\"sequence\""
      arguments[1]: SequenceExpression[357,381]
        expressions[0]: AssignmentExpression[358,377] operator="="
          left: MemberExpression[358,373]
            object: SequenceExpression[359,364]
              expressions[0]: Literal[359,360] value=0 raw="0"
              expressions[1]: ObjectExpression[362,364]
            property: Identifier[366,373] name="discard"
          right: Literal[376,377] value=5 raw="5"
        expressions[1]: Literal[380,381] value=9 raw="9"
  body[8]: ExpressionStatement[385,472]
    expression: AssignmentExpression[385,471] operator="="
      left: MemberExpression[385,400]
        object: SequenceExpression[386,391]
          expressions[0]: Literal[386,387] value=0 raw="0"
          expressions[1]: ObjectExpression[389,391]
        property: Identifier[393,400] name="discard"
      right: MemberExpression[403,471]
        object: ObjectExpression[403,465]
          properties: Property[406,463] kind="get"
            key: Identifier[410,415] name="value"
            value: FunctionExpression[415,463]
              body: BlockStatement[418,463]
                body[0]: ExpressionStatement[422,448]
                  expression: CallExpression[422,447]
                    callee: MemberExpression[422,433]
                      object: Identifier[422,429] name="console"
                      property: Identifier[430,433] name="log"
                    arguments: Literal[434,446] value="getter-rhs" raw="\"getter-rhs\""
                body[1]: ReturnStatement[451,460]
                  argument: Literal[458,459] value=1 raw="1"
        property: Identifier[466,471] name="value"
  body[9]: ExpressionStatement[473,493]
    expression: CallExpression[473,492]
      callee: MemberExpression[473,484]
        object: Identifier[473,480] name="console"
        property: Identifier[481,484] name="log"
      arguments: Literal[485,491] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
(0, {}).discard = console.log("object");
(0, []).discard = console.log("array");
(0, function () {}).discard = console.log("function");
(0, /x/).discard = console.log("regexp");
var moved =
  function () {
    function returned() {}
    return returned;
  }();
moved.discard = console.log("moved");
console.log("read", (0, {}).keep = 7);
console.log("sequence", ((0, {}).discard = 5, 9));
(0, {}).discard =
  {
    get value() {
      console.log("getter-rhs");
      return 1;
    },
  }.value;
console.log("done");
```

## prints {"mode":"minify"}: code

```
(0,{}).discard=console.log("object");(0,[]).discard=console.log("array");(0,function(){}).discard=console.log("function");(0,/x/).discard=console.log("regexp");var moved=function(){function returned(){}return returned}();moved.discard=console.log("moved");console.log("read",(0,{}).keep=7);console.log("sequence",((0,{}).discard=5,9));(0,{}).discard={get value(){console.log("getter-rhs");return 1}}.value;console.log("done");
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log("object"),console.log("array"),console.log("function"),console.log("regexp"),console.log("moved"),console.log("read",{}.keep=7),console.log("sequence",({}.discard=5,9)),{get value(){return console.log("getter-rhs"),1}}.value,console.log("done");
```

## prints {"mode":"copy"}: code

```
(0, {}).discard = console.log("object");
(0, []).discard = console.log("array");
(0, function () {}).discard = console.log("function");
(0, /x/).discard = console.log("regexp");
var moved = (function () {
	function returned() {}
	return returned;
})();
moved.discard = console.log("moved");
console.log("read", ((0, {}).keep = 7));
console.log("sequence", (((0, {}).discard = 5), 9));
(0, {}).discard = {
	get value() {
		console.log("getter-rhs");
		return 1;
	}
}.value;
console.log("done");

```
