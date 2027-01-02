## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] num[22,23] ;[23,24] var[25,28] name[29,30] =[31,32] string[33,36|34,35]="b" ;[36,37] ([38,39] {[39,40] [[41,42] name[42,43] ||[44,46] string[47,52|48,51]="bar" ][52,53] :[53,54] num[55,56] }[57,58] )[58,59] ;[59,60] ([61,62] {[62,63] [[64,65] name[65,66] &&[67,69] string[70,75|71,74]="key" ][75,76] :[76,77] num[78,79] }[80,81] )[81,82] ;[82,83] ([84,85] {[85,86] [[87,88] name[88,89] ?[90,91] string[92,97|93,96]="yes" :[98,99] string[100,104|101,103]="no" ][104,105] :[105,106] num[107,108] }[109,110] )[110,111] ;[111,112] ([113,114] {[114,115] [[116,117] name[117,124] .[124,125] name[125,128] ([128,129] string[129,134|130,133]="key" )[134,135] ||[136,138] string[139,142|140,141]="x" ][142,143] :[143,144] num[145,146] }[147,148] )[148,149] ;[149,150] ([151,152] {[152,153] [[154,155] name[155,156] ||[157,159] name[160,163] .[163,164] name[164,168] ([168,169] num[169,170] )[170,171] ][171,172] :[172,173] num[174,175] }[176,177] )[177,178] ;[178,179] ([180,181] {[181,182] [[183,184] name[184,185] ][185,186] :[186,187] num[188,189] ,[189,190] [[191,192] name[192,193] ||[194,196] name[197,198] ][198,199] :[199,200] num[201,202] }[203,204] )[204,205] ;[205,206] var[207,210] name[211,215] =[216,217] {[218,219] [[220,221] name[221,222] ||[223,225] string[226,232|227,231]="kept" ][232,233] :[233,234] num[235,236] }[237,238] ;[238,239] name[240,247] .[247,248] name[248,251] ([251,252] name[252,255] ,[255,256] name[257,261] .[261,262] name[262,271] ([271,272] name[272,276] )[276,277] )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,24] kind="var"
    declarations: VariableDeclarator[18,23]
      id: Identifier[18,19] name="a"
      init: Literal[22,23] value=0 raw="0"
  body[2]: VariableDeclaration[25,37] kind="var"
    declarations: VariableDeclarator[29,36]
      id: Identifier[29,30] name="b"
      init: Literal[33,36] value="b" raw="\"b\""
  body[3]: ExpressionStatement[38,60]
    expression: ObjectExpression[39,58]
      properties: Property[41,56] computed kind="init"
        key: LogicalExpression[42,52] operator="||"
          left: Identifier[42,43] name="a"
          right: Literal[47,52] value="bar" raw="\"bar\""
        value: Literal[55,56] value=1 raw="1"
  body[4]: ExpressionStatement[61,83]
    expression: ObjectExpression[62,81]
      properties: Property[64,79] computed kind="init"
        key: LogicalExpression[65,75] operator="&&"
          left: Identifier[65,66] name="b"
          right: Literal[70,75] value="key" raw="\"key\""
        value: Literal[78,79] value=2 raw="2"
  body[5]: ExpressionStatement[84,112]
    expression: ObjectExpression[85,110]
      properties: Property[87,108] computed kind="init"
        key: ConditionalExpression[88,104]
          test: Identifier[88,89] name="a"
          consequent: Literal[92,97] value="yes" raw="\"yes\""
          alternate: Literal[100,104] value="no" raw="\"no\""
        value: Literal[107,108] value=3 raw="3"
  body[6]: ExpressionStatement[113,150]
    expression: ObjectExpression[114,148]
      properties: Property[116,146] computed kind="init"
        key: LogicalExpression[117,142] operator="||"
          left: CallExpression[117,135]
            callee: MemberExpression[117,128]
              object: Identifier[117,124] name="console"
              property: Identifier[125,128] name="log"
            arguments: Literal[129,134] value="key" raw="\"key\""
          right: Literal[139,142] value="x" raw="\"x\""
        value: Literal[145,146] value=2 raw="2"
  body[7]: ExpressionStatement[151,179]
    expression: ObjectExpression[152,177]
      properties: Property[154,175] computed kind="init"
        key: LogicalExpression[155,171] operator="||"
          left: Identifier[155,156] name="a"
          right: CallExpression[160,171]
            callee: MemberExpression[160,168]
              object: Identifier[160,163] name="log"
              property: Identifier[164,168] name="push"
            arguments: Literal[169,170] value=3 raw="3"
        value: Literal[174,175] value=4 raw="4"
  body[8]: ExpressionStatement[180,206]
    expression: ObjectExpression[181,204]
      properties[0]: Property[183,189] computed kind="init"
        key: Identifier[184,185] name="b"
        value: Literal[188,189] value=5 raw="5"
      properties[1]: Property[191,202] computed kind="init"
        key: LogicalExpression[192,198] operator="||"
          left: Identifier[192,193] name="a"
          right: Identifier[197,198] name="b"
        value: Literal[201,202] value=6 raw="6"
  body[9]: VariableDeclaration[207,239] kind="var"
    declarations: VariableDeclarator[211,238]
      id: Identifier[211,215] name="held"
      init: ObjectExpression[218,238]
        properties: Property[220,236] computed kind="init"
          key: LogicalExpression[221,232] operator="||"
            left: Identifier[221,222] name="a"
            right: Literal[226,232] value="kept" raw="\"kept\""
          value: Literal[235,236] value=7 raw="7"
  body[10]: ExpressionStatement[240,279]
    expression: CallExpression[240,278]
      callee: MemberExpression[240,251]
        object: Identifier[240,247] name="console"
        property: Identifier[248,251] name="log"
      arguments[0]: Identifier[252,255] name="log"
      arguments[1]: CallExpression[257,277]
        callee: MemberExpression[257,271]
          object: Identifier[257,261] name="JSON"
          property: Identifier[262,271] name="stringify"
        arguments: Identifier[272,276] name="held"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var a = 0;
var b = "b";
({ [a || "bar"]: 1 });
({ [b && "key"]: 2 });
({ [a ? "yes" : "no"]: 3 });
({ [console.log("key") || "x"]: 2 });
({ [a || log.push(3)]: 4 });
({ [b]: 5, [a || b]: 6 });
var held = { [a || "kept"]: 7 };
console.log(log, JSON.stringify(held));
```

## prints {"mode":"minify"}: code

```
var log=[];var a=0;var b="b";({[a||"bar"]:1});({[b&&"key"]:2});({[a?"yes":"no"]:3});({[console.log("key")||"x"]:2});({[a||log.push(3)]:4});({[b]:5,[a||b]:6});var held={[a||"kept"]:7};console.log(log,JSON.stringify(held));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],a=0,b="b";({[a||"bar"]:1}),{[b&&"key"]:2},{[console.log("key")||"x"]:2},{[a||log.push(3)]:4},{[b]:5,[a||b]:6};var held={[a||"kept"]:7};console.log(log,JSON.stringify(held));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[],a=0,b="b";({[a||"bar"]:1}),{[b&&"key"]:2},{[console.log("key")||"x"]:2},{[a||log.push(3)]:4},{[b]:5,[a||b]:6};var held={[a||"kept"]:7};console.log(log,JSON.stringify(held));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];({[console.log("key")||"x"]:2}),{[log.push(3)]:4},console.log(log,JSON.stringify({kept:7}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var a=[];({[console.log("key")||"x"]:2}),{[a.push(3)]:4},console.log(a,JSON.stringify({kept:7}));
```

## prints {"mode":"copy"}: code

```
var log = [];
var a = 0;
var b = "b";
({ [a || "bar"]: 1 });
({ [b && "key"]: 2 });
({ [a ? "yes" : "no"]: 3 });
({ [console.log("key") || "x"]: 2 });
({ [a || log.push(3)]: 4 });
({ [b]: 5, [a || b]: 6 });
var held = { [a || "kept"]: 7 };
console.log(log, JSON.stringify(held));

```
