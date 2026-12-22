## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[17,20] name[21,22] ,[22,23] name[24,25] ;[25,26] return[28,34] !/~[35,36] ([36,37] ([37,38] name[38,39] =[40,41] ([42,43] name[43,44] =[45,46] name[47,48] .[48,49] name[49,50] )[50,51] .[51,52] name[52,53] )[53,54] ==/!=/===/!==[55,58] null[59,63] &&[64,66] name[67,68] ==/!=/===/!==[69,72] void[73,77] num[78,79] &&[80,82] name[83,84] .[84,85] name[85,89] ([89,90] name[90,91] )[91,92] )[92,93] ||[94,96] name[97,98] .[98,99] name[99,100] ;[100,101] }[102,103] function[105,113] name[114,126] ([126,127] name[127,128] )[128,129] {[130,131] var[133,136] name[137,138] ;[138,139] if[141,143] ([144,145] ([145,146] name[146,147] =[148,149] name[150,151] .[151,152] name[152,153] )[153,154] ==/!=/===/!==[155,158] null[159,163] &&[164,166] name[167,168] ==/!=/===/!==[169,172] void[173,177] num[178,179] &&[180,182] name[183,184] .[184,185] name[185,189] ([189,190] name[190,191] )[191,192] )[192,193] return[194,200] num[201,202] ;[202,203] return[205,211] num[212,213] ;[213,214] }[215,216] function[218,226] name[227,241] ([241,242] name[242,243] )[243,244] {[245,246] return[248,254] name[255,256] .[256,257] name[257,260] ==/!=/===/!==[261,263] null[264,268] &&[269,271] name[272,273] .[273,274] name[274,277] .[277,278] name[278,283] ?[284,285] num[286,287] :[288,289] num[290,291] ;[291,292] }[293,294] name[296,303] .[303,304] name[304,307] ([307,308] name[310,311] ([311,312] {[312,313] name[314,315] :[315,316] {[317,318] }[318,319] ,[319,320] name[321,322] :[322,323] false[324,329] }[330,331] )[331,332] ,[332,333] name[335,336] ([336,337] {[337,338] name[339,340] :[340,341] {[342,343] name[344,345] :[345,346] function[347,355] ([356,357] )[357,358] {[359,360] return[361,367] true[368,372] ;[372,373] }[374,375] }[376,377] ,[377,378] name[379,380] :[380,381] false[382,387] }[388,389] )[389,390] ,[390,391] name[393,394] ([394,395] {[395,396] name[397,398] :[398,399] {[400,401] name[402,403] :[403,404] function[405,413] ([414,415] )[415,416] {[417,418] return[419,425] false[426,431] ;[431,432] }[433,434] }[435,436] ,[436,437] name[438,439] :[439,440] false[441,446] }[447,448] )[448,449] ,[449,450] name[452,464] ([464,465] {[465,466] name[467,468] :[468,469] function[470,478] ([479,480] )[480,481] {[482,483] return[484,490] true[491,495] ;[495,496] }[497,498] }[499,500] )[500,501] ,[501,502] name[504,516] ([516,517] {[517,518] name[519,520] :[520,521] function[522,530] ([531,532] )[532,533] {[534,535] return[536,542] false[543,548] ;[548,549] }[550,551] }[552,553] )[553,554] ,[554,555] name[557,569] ([569,570] {[570,571] }[571,572] )[572,573] ,[573,574] name[576,590] ([590,591] {[591,592] name[593,596] :[596,597] {[598,599] name[600,605] :[605,606] num[607,608] }[609,610] }[611,612] )[612,613] ,[613,614] name[616,630] ([630,631] {[631,632] name[633,636] :[636,637] {[638,639] name[640,645] :[645,646] num[647,648] }[649,650] }[651,652] )[652,653] ,[653,654] name[656,670] ([670,671] {[671,672] }[672,673] )[673,674] )[675,676] ;[676,677] end=678
```

## parses: tree

```
Program[0,678] sourceType="module"
  body[0]: FunctionDeclaration[0,103]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="r"
    body: BlockStatement[14,103]
      body[0]: VariableDeclaration[17,26] kind="var"
        declarations[0]: VariableDeclarator[21,22]
          id: Identifier[21,22] name="n"
        declarations[1]: VariableDeclarator[24,25]
          id: Identifier[24,25] name="o"
      body[1]: ReturnStatement[28,101]
        argument: LogicalExpression[35,100] operator="||"
          left: UnaryExpression[35,93] prefix operator="!"
            argument: LogicalExpression[37,92] operator="&&"
              left: LogicalExpression[37,79] operator="&&"
                left: BinaryExpression[37,63] operator="!=="
                  left: AssignmentExpression[38,53] operator="="
                    left: Identifier[38,39] name="n"
                    right: MemberExpression[42,53]
                      object: AssignmentExpression[43,50] operator="="
                        left: Identifier[43,44] name="o"
                        right: MemberExpression[47,50]
                          object: Identifier[47,48] name="r"
                          property: Identifier[49,50] name="t"
                      property: Identifier[52,53] name="h"
                  right: Literal[59,63] raw="null"
                right: BinaryExpression[67,79] operator="!=="
                  left: Identifier[67,68] name="n"
                  right: UnaryExpression[73,79] prefix operator="void"
                    argument: Literal[78,79] value=0 raw="0"
              right: CallExpression[83,92]
                callee: MemberExpression[83,89]
                  object: Identifier[83,84] name="n"
                  property: Identifier[85,89] name="call"
                arguments: Identifier[90,91] name="o"
          right: MemberExpression[97,100]
            object: Identifier[97,98] name="r"
            property: Identifier[99,100] name="x"
  body[1]: FunctionDeclaration[105,216]
    id: Identifier[114,126] name="optionalCall"
    params: Identifier[127,128] name="r"
    body: BlockStatement[130,216]
      body[0]: VariableDeclaration[133,139] kind="var"
        declarations: VariableDeclarator[137,138]
          id: Identifier[137,138] name="h"
      body[1]: IfStatement[141,203]
        test: LogicalExpression[145,192] operator="&&"
          left: LogicalExpression[145,179] operator="&&"
            left: BinaryExpression[145,163] operator="!=="
              left: AssignmentExpression[146,153] operator="="
                left: Identifier[146,147] name="h"
                right: MemberExpression[150,153]
                  object: Identifier[150,151] name="r"
                  property: Identifier[152,153] name="h"
              right: Literal[159,163] raw="null"
            right: BinaryExpression[167,179] operator="!=="
              left: Identifier[167,168] name="h"
              right: UnaryExpression[173,179] prefix operator="void"
                argument: Literal[178,179] value=0 raw="0"
          right: CallExpression[183,192]
            callee: MemberExpression[183,189]
              object: Identifier[183,184] name="h"
              property: Identifier[185,189] name="call"
            arguments: Identifier[190,191] name="r"
        consequent: ReturnStatement[194,203]
          argument: Literal[201,202] value=1 raw="1"
      body[2]: ReturnStatement[205,214]
        argument: Literal[212,213] value=0 raw="0"
  body[2]: FunctionDeclaration[218,294]
    id: Identifier[227,241] name="optionalMember"
    params: Identifier[242,243] name="r"
    body: BlockStatement[245,294]
      body: ReturnStatement[248,292]
        argument: ConditionalExpression[255,291]
          test: LogicalExpression[255,283] operator="&&"
            left: BinaryExpression[255,268] operator="!="
              left: MemberExpression[255,260]
                object: Identifier[255,256] name="r"
                property: Identifier[257,260] name="obj"
              right: Literal[264,268] raw="null"
            right: MemberExpression[272,283]
              object: MemberExpression[272,277]
                object: Identifier[272,273] name="r"
                property: Identifier[274,277] name="obj"
              property: Identifier[278,283] name="value"
          consequent: Literal[286,287] value=1 raw="1"
          alternate: Literal[290,291] value=0 raw="0"
  body[3]: ExpressionStatement[296,677]
    expression: CallExpression[296,676]
      callee: MemberExpression[296,307]
        object: Identifier[296,303] name="console"
        property: Identifier[304,307] name="log"
      arguments[0]: CallExpression[310,332]
        callee: Identifier[310,311] name="f"
        arguments: ObjectExpression[312,331]
          properties[0]: Property[314,319] kind="init"
            key: Identifier[314,315] name="t"
            value: ObjectExpression[317,319]
          properties[1]: Property[321,329] kind="init"
            key: Identifier[321,322] name="x"
            value: Literal[324,329] value=false raw="false"
      arguments[1]: CallExpression[335,390]
        callee: Identifier[335,336] name="f"
        arguments: ObjectExpression[337,389]
          properties[0]: Property[339,377] kind="init"
            key: Identifier[339,340] name="t"
            value: ObjectExpression[342,377]
              properties: Property[344,375] kind="init"
                key: Identifier[344,345] name="h"
                value: FunctionExpression[347,375]
                  body: BlockStatement[359,375]
                    body: ReturnStatement[361,373]
                      argument: Literal[368,372] value=true raw="true"
          properties[1]: Property[379,387] kind="init"
            key: Identifier[379,380] name="x"
            value: Literal[382,387] value=false raw="false"
      arguments[2]: CallExpression[393,449]
        callee: Identifier[393,394] name="f"
        arguments: ObjectExpression[395,448]
          properties[0]: Property[397,436] kind="init"
            key: Identifier[397,398] name="t"
            value: ObjectExpression[400,436]
              properties: Property[402,434] kind="init"
                key: Identifier[402,403] name="h"
                value: FunctionExpression[405,434]
                  body: BlockStatement[417,434]
                    body: ReturnStatement[419,432]
                      argument: Literal[426,431] value=false raw="false"
          properties[1]: Property[438,446] kind="init"
            key: Identifier[438,439] name="x"
            value: Literal[441,446] value=false raw="false"
      arguments[3]: CallExpression[452,501]
        callee: Identifier[452,464] name="optionalCall"
        arguments: ObjectExpression[465,500]
          properties: Property[467,498] kind="init"
            key: Identifier[467,468] name="h"
            value: FunctionExpression[470,498]
              body: BlockStatement[482,498]
                body: ReturnStatement[484,496]
                  argument: Literal[491,495] value=true raw="true"
      arguments[4]: CallExpression[504,554]
        callee: Identifier[504,516] name="optionalCall"
        arguments: ObjectExpression[517,553]
          properties: Property[519,551] kind="init"
            key: Identifier[519,520] name="h"
            value: FunctionExpression[522,551]
              body: BlockStatement[534,551]
                body: ReturnStatement[536,549]
                  argument: Literal[543,548] value=false raw="false"
      arguments[5]: CallExpression[557,573]
        callee: Identifier[557,569] name="optionalCall"
        arguments: ObjectExpression[570,572]
      arguments[6]: CallExpression[576,613]
        callee: Identifier[576,590] name="optionalMember"
        arguments: ObjectExpression[591,612]
          properties: Property[593,610] kind="init"
            key: Identifier[593,596] name="obj"
            value: ObjectExpression[598,610]
              properties: Property[600,608] kind="init"
                key: Identifier[600,605] name="value"
                value: Literal[607,608] value=1 raw="1"
      arguments[7]: CallExpression[616,653]
        callee: Identifier[616,630] name="optionalMember"
        arguments: ObjectExpression[631,652]
          properties: Property[633,650] kind="init"
            key: Identifier[633,636] name="obj"
            value: ObjectExpression[638,650]
              properties: Property[640,648] kind="init"
                key: Identifier[640,645] name="value"
                value: Literal[647,648] value=0 raw="0"
      arguments[8]: CallExpression[656,674]
        callee: Identifier[656,670] name="optionalMember"
        arguments: ObjectExpression[671,673]
```

## prints {"mode":"beautify"}: code

```
function f(r) {
  var n, o;
  return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

function optionalCall(r) {
  var h;
  if ((h = r.h) !== null && h !== void 0 && h.call(r)) return 1;
  return 0;
}

function optionalMember(r) {
  return r.obj != null && r.obj.value ? 1 : 0;
}

console.log(
  f({ t: {}, x: false }),
  f({
    t: {
      h: function () {
        return true;
      },
    },
    x: false,
  }),
  f({
    t: {
      h: function () {
        return false;
      },
    },
    x: false,
  }),
  optionalCall({
    h: function () {
      return true;
    },
  }),
  optionalCall({
    h: function () {
      return false;
    },
  }),
  optionalCall({}),
  optionalMember({ obj: { value: 1 } }),
  optionalMember({ obj: { value: 0 } }),
  optionalMember({})
);
```

## prints {"mode":"minify"}: code

```
function f(r){var n,o;return!((n=(o=r.t).h)!==null&&n!==void 0&&n.call(o))||r.x}function optionalCall(r){var h;if((h=r.h)!==null&&h!==void 0&&h.call(r))return 1;return 0}function optionalMember(r){return r.obj!=null&&r.obj.value?1:0}console.log(f({t:{},x:false}),f({t:{h:function(){return true}},x:false}),f({t:{h:function(){return false}},x:false}),optionalCall({h:function(){return true}}),optionalCall({h:function(){return false}}),optionalCall({}),optionalMember({obj:{value:1}}),optionalMember({obj:{value:0}}),optionalMember({}));
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":false}: code

```
function f(r){var n,o;return(n=(o=r.t).h)===null||n===void 0||!n.call(o)||r.x}function optionalCall(r){var h;return(h=r.h)?.call(r)?1:0}function optionalMember(r){return r.obj?.value?1:0}console.log(f({t:{},x:!1}),f({t:{h:function(){return!0}},x:!1}),f({t:{h:function(){return!1}},x:!1}),optionalCall({h:function(){return!0}}),optionalCall({h:function(){return!1}}),optionalCall({}),optionalMember({obj:{value:1}}),optionalMember({obj:{value:0}}),optionalMember({}));
```

## prints {"mode":"copy"}: code

```
function f(r) {
	var n, o;
	return !((n = (o = r.t).h) !== null && n !== void 0 && n.call(o)) || r.x;
}

function optionalCall(r) {
	var h;
	if ((h = r.h) !== null && h !== void 0 && h.call(r)) return 1;
	return 0;
}

function optionalMember(r) {
	return r.obj != null && r.obj.value ? 1 : 0;
}

console.log(
	f({ t: {}, x: false }),
	f({ t: { h: function () { return true; } }, x: false }),
	f({ t: { h: function () { return false; } }, x: false }),
	optionalCall({ h: function () { return true; } }),
	optionalCall({ h: function () { return false; } }),
	optionalCall({}),
	optionalMember({ obj: { value: 1 } }),
	optionalMember({ obj: { value: 0 } }),
	optionalMember({})
);

```
