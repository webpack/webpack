## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ,[12,13] name[14,19] =[20,21] null[22,26] ,[26,27] name[28,33] ,[33,34] name[35,39] ,[39,40] name[41,45] =[46,47] name[48,51] .[51,52] name[52,58] </>/<=/>=[59,60] num[61,62] ;[62,63] function[64,72] name[73,79] ([79,80] )[80,81] {[82,83] name[84,87] .[87,88] name[88,92] ([92,93] string[93,101|94,100]="record" )[101,102] ;[102,103] }[104,105] try[106,109] {[110,111] ([112,113] name[113,119] ([119,120] )[120,121] ,[121,122] name[123,128] )[128,129] .[129,130] name[130,131] ;[131,132] }[133,134] catch[135,140] ([141,142] name[142,143] )[143,144] {[145,146] name[147,150] .[150,151] name[151,155] ([155,156] name[156,157] .[157,158] name[158,162] )[162,163] ;[163,164] }[165,166] try[167,170] {[171,172] ([173,174] name[174,178] ?[179,180] name[181,187] ([187,188] )[188,189] :[190,191] name[192,197] )[197,198] .[198,199] name[199,200] ;[200,201] }[202,203] catch[204,209] ([210,211] name[211,212] )[212,213] {[214,215] name[216,219] .[219,220] name[220,224] ([224,225] name[225,226] .[226,227] name[227,231] )[231,232] ;[232,233] }[234,235] try[236,239] {[240,241] ([242,243] name[243,247] ||[248,250] name[251,256] )[256,257] .[257,258] name[258,259] ;[259,260] }[261,262] catch[263,268] ([269,270] name[270,271] )[271,272] {[273,274] name[275,278] .[278,279] name[279,283] ([283,284] name[284,285] .[285,286] name[286,290] )[290,291] ;[291,292] }[293,294] try[295,298] {[299,300] ([301,302] name[302,308] ([308,309] )[309,310] ,[310,311] name[312,317] )[317,318] .[318,319] name[319,320] ;[320,321] }[322,323] catch[324,329] ([330,331] name[331,332] )[332,333] {[334,335] name[336,339] .[339,340] name[340,344] ([344,345] name[345,346] .[346,347] name[347,351] )[351,352] ;[352,353] }[354,355] try[356,359] {[360,361] ([362,363] name[363,367] =[368,369] name[370,375] )[375,376] .[376,377] name[377,378] ;[378,379] }[380,381] catch[382,387] ([388,389] name[389,390] )[390,391] {[392,393] name[394,397] .[397,398] name[398,402] ([402,403] name[403,404] .[404,405] name[405,409] )[409,410] ;[410,411] }[412,413] name[414,421] .[421,422] name[422,425] ([425,426] name[426,429] .[429,430] name[430,434] ([434,435] )[435,436] )[436,437] ;[437,438] end=439
```

## parses: tree

```
Program[0,439] sourceType="module"
  body[0]: VariableDeclaration[0,63] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
    declarations[1]: VariableDeclarator[14,26]
      id: Identifier[14,19] name="empty"
      init: Literal[22,26] raw="null"
    declarations[2]: VariableDeclarator[28,33]
      id: Identifier[28,33] name="unset"
    declarations[3]: VariableDeclarator[35,39]
      id: Identifier[35,39] name="held"
    declarations[4]: VariableDeclarator[41,62]
      id: Identifier[41,45] name="flag"
      init: BinaryExpression[48,62] operator=">"
        left: MemberExpression[48,58]
          object: Identifier[48,51] name="log"
          property: Identifier[52,58] name="length"
        right: Literal[61,62] value=5 raw="5"
  body[1]: FunctionDeclaration[64,105]
    id: Identifier[73,79] name="record"
    body: BlockStatement[82,105]
      body: ExpressionStatement[84,103]
        expression: CallExpression[84,102]
          callee: MemberExpression[84,92]
            object: Identifier[84,87] name="log"
            property: Identifier[88,92] name="push"
          arguments: Literal[93,101] value="record" raw="\"record\""
  body[2]: TryStatement[106,166]
    block: BlockStatement[110,134]
      body: ExpressionStatement[112,132]
        expression: MemberExpression[112,131]
          object: SequenceExpression[113,128]
            expressions[0]: CallExpression[113,121]
              callee: Identifier[113,119] name="record"
            expressions[1]: Identifier[123,128] name="empty"
          property: Identifier[130,131] name="a"
    handler: CatchClause[135,166]
      param: Identifier[142,143] name="e"
      body: BlockStatement[145,166]
        body: ExpressionStatement[147,164]
          expression: CallExpression[147,163]
            callee: MemberExpression[147,155]
              object: Identifier[147,150] name="log"
              property: Identifier[151,155] name="push"
            arguments: MemberExpression[156,162]
              object: Identifier[156,157] name="e"
              property: Identifier[158,162] name="name"
  body[3]: TryStatement[167,235]
    block: BlockStatement[171,203]
      body: ExpressionStatement[173,201]
        expression: MemberExpression[173,200]
          object: ConditionalExpression[174,197]
            test: Identifier[174,178] name="flag"
            consequent: CallExpression[181,189]
              callee: Identifier[181,187] name="record"
            alternate: Identifier[192,197] name="empty"
          property: Identifier[199,200] name="b"
    handler: CatchClause[204,235]
      param: Identifier[211,212] name="e"
      body: BlockStatement[214,235]
        body: ExpressionStatement[216,233]
          expression: CallExpression[216,232]
            callee: MemberExpression[216,224]
              object: Identifier[216,219] name="log"
              property: Identifier[220,224] name="push"
            arguments: MemberExpression[225,231]
              object: Identifier[225,226] name="e"
              property: Identifier[227,231] name="name"
  body[4]: TryStatement[236,294]
    block: BlockStatement[240,262]
      body: ExpressionStatement[242,260]
        expression: MemberExpression[242,259]
          object: LogicalExpression[243,256] operator="||"
            left: Identifier[243,247] name="flag"
            right: Identifier[251,256] name="empty"
          property: Identifier[258,259] name="c"
    handler: CatchClause[263,294]
      param: Identifier[270,271] name="e"
      body: BlockStatement[273,294]
        body: ExpressionStatement[275,292]
          expression: CallExpression[275,291]
            callee: MemberExpression[275,283]
              object: Identifier[275,278] name="log"
              property: Identifier[279,283] name="push"
            arguments: MemberExpression[284,290]
              object: Identifier[284,285] name="e"
              property: Identifier[286,290] name="name"
  body[5]: TryStatement[295,355]
    block: BlockStatement[299,323]
      body: ExpressionStatement[301,321]
        expression: MemberExpression[301,320]
          object: SequenceExpression[302,317]
            expressions[0]: CallExpression[302,310]
              callee: Identifier[302,308] name="record"
            expressions[1]: Identifier[312,317] name="unset"
          property: Identifier[319,320] name="d"
    handler: CatchClause[324,355]
      param: Identifier[331,332] name="e"
      body: BlockStatement[334,355]
        body: ExpressionStatement[336,353]
          expression: CallExpression[336,352]
            callee: MemberExpression[336,344]
              object: Identifier[336,339] name="log"
              property: Identifier[340,344] name="push"
            arguments: MemberExpression[345,351]
              object: Identifier[345,346] name="e"
              property: Identifier[347,351] name="name"
  body[6]: TryStatement[356,413]
    block: BlockStatement[360,381]
      body: ExpressionStatement[362,379]
        expression: MemberExpression[362,378]
          object: AssignmentExpression[363,375] operator="="
            left: Identifier[363,367] name="held"
            right: Identifier[370,375] name="empty"
          property: Identifier[377,378] name="e"
    handler: CatchClause[382,413]
      param: Identifier[389,390] name="e"
      body: BlockStatement[392,413]
        body: ExpressionStatement[394,411]
          expression: CallExpression[394,410]
            callee: MemberExpression[394,402]
              object: Identifier[394,397] name="log"
              property: Identifier[398,402] name="push"
            arguments: MemberExpression[403,409]
              object: Identifier[403,404] name="e"
              property: Identifier[405,409] name="name"
  body[7]: ExpressionStatement[414,438]
    expression: CallExpression[414,437]
      callee: MemberExpression[414,425]
        object: Identifier[414,421] name="console"
        property: Identifier[422,425] name="log"
      arguments: CallExpression[426,436]
        callee: MemberExpression[426,434]
          object: Identifier[426,429] name="log"
          property: Identifier[430,434] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [], empty = null, unset, held, flag = log.length > 5;
function record() {
  log.push("record");
}
try {
  (record(), empty).a;
} catch (e) {
  log.push(e.name);
}
try {
  (flag ? record() : empty).b;
} catch (e) {
  log.push(e.name);
}
try {
  (flag || empty).c;
} catch (e) {
  log.push(e.name);
}
try {
  (record(), unset).d;
} catch (e) {
  log.push(e.name);
}
try {
  (held = empty).e;
} catch (e) {
  log.push(e.name);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[],empty=null,unset,held,flag=log.length>5;function record(){log.push("record")}try{(record(),empty).a}catch(e){log.push(e.name)}try{(flag?record():empty).b}catch(e){log.push(e.name)}try{(flag||empty).c}catch(e){log.push(e.name)}try{(record(),unset).d}catch(e){log.push(e.name)}try{(held=empty).e}catch(e){log.push(e.name)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [], empty = null, unset, held, flag = log.length > 5; function record() { log.push("record"); } try { (record(), empty).a; } catch (e) { log.push(e.name); } try { (flag ? record() : empty).b; } catch (e) { log.push(e.name); } try { (flag || empty).c; } catch (e) { log.push(e.name); } try { (record(), unset).d; } catch (e) { log.push(e.name); } try { (held = empty).e; } catch (e) { log.push(e.name); } console.log(log.join());

```

## prints {"mode":"minify","compress":{"pure_getters":true,"toplevel":true},"mangle":false}: code

```
var log=[],unset,held,flag=log.length>5;function record(){log.push("record")}try{(record(),null).a}catch(e){log.push(e.name)}try{(flag?record():null).b}catch(e){log.push(e.name)}try{(flag||null).c}catch(e){log.push(e.name)}try{(record(),unset).d}catch(e){log.push(e.name)}try{(held=null).e}catch(e){log.push(e.name)}console.log(log.join());
```
