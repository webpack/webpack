## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] var[16,19] name[20,21] =[22,23] string[24,31|25,30]="outer" ;[31,32] var[33,36] name[37,43] =[44,45] {[46,47] name[52,55] name[56,57] ([57,58] name[58,64] )[64,65] {[66,67] name[68,73] .[73,74] name[74,78] ([78,79] name[79,80] )[80,81] ;[81,82] }[83,84] ,[84,85] name[90,93] name[94,95] ([95,96] name[96,101] )[101,102] {[103,104] name[105,110] .[110,111] name[111,115] ([115,116] name[116,121] )[121,122] ;[122,123] }[124,125] ,[125,126] name[131,134] name[135,136] ([136,137] name[137,143] =[144,145] name[146,151] .[151,152] name[152,156] ([156,157] string[157,166|158,165]="default" )[166,167] )[167,168] {[169,170] name[171,176] .[176,177] name[177,181] ([181,182] string[182,188|183,187]="body" )[188,189] ;[189,190] }[191,192] ,[192,193] name[198,201] name[202,203] ([203,204] name[204,210] )[210,211] {[212,213] name[214,218] ([218,219] string[219,239|220,238]="calls.push(unused)" )[239,240] ;[240,241] }[242,243] ,[243,244] name[249,252] name[253,254] ([254,255] name[255,261] )[261,262] {[263,264] var[265,268] name[269,274] =[275,276] string[277,284|278,283]="local" ;[284,285] name[286,291] .[291,292] name[292,296] ([296,297] name[297,302] )[302,303] ;[303,304] }[305,306] ,[306,307] name[312,315] name[316,317] ([317,318] name[318,324] )[324,325] {[326,327] function[328,336] name[337,343] ([343,344] )[344,345] {[346,347] return[348,354] name[355,356] ;[356,357] }[358,359] name[360,365] .[365,366] name[366,370] ([370,371] name[371,377] ([377,378] )[378,379] )[379,380] ;[380,381] }[382,383] ,[383,384] name[389,392] name[393,394] ([394,395] name[395,401] )[401,402] {[403,404] name[405,410] .[410,411] name[411,415] ([415,416] string[416,424|417,423]="unused" )[424,425] ;[425,426] }[427,428] }[429,430] ;[430,431] name[432,438] .[438,439] name[439,440] =[441,442] num[443,444] ;[444,445] name[446,452] .[452,453] name[453,454] =[455,456] num[457,458] ;[458,459] name[460,466] .[466,467] name[467,468] =[469,470] name[471,480] ;[480,481] name[482,488] .[488,489] name[489,490] =[491,492] num[493,494] ;[494,495] name[496,502] .[502,503] name[503,504] =[505,506] num[507,508] ;[508,509] name[510,516] .[516,517] name[517,518] =[519,520] num[521,522] ;[522,523] name[524,530] .[530,531] name[531,532] =[533,534] num[535,536] ;[536,537] var[538,541] name[542,552] =[553,554] name[555,561] .[561,562] name[562,586] ([586,587] name[587,593] ,[593,594] string[595,598|596,597]="g" )[598,599] ;[599,600] name[601,606] .[606,607] name[607,611] ([611,612] name[612,622] .[622,623] name[623,626] .[626,627] name[627,631] ,[631,632] name[633,643] .[643,644] name[644,647] .[647,648] name[648,654] )[654,655] ;[655,656] name[657,664] .[664,665] name[665,668] ([668,669] name[669,674] .[674,675] name[675,679] ([679,680] string[680,683|681,682]="|" )[683,684] )[684,685] ;[685,686] end=687
```

## parses: tree

```
Program[0,687] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="calls"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,32] kind="var"
    declarations: VariableDeclarator[20,31]
      id: Identifier[20,21] name="a"
      init: Literal[24,31] value="outer" raw="\"outer\""
  body[2]: VariableDeclaration[33,431] kind="var"
    declarations: VariableDeclarator[37,430]
      id: Identifier[37,43] name="object"
      init: ObjectExpression[46,430]
        properties[0]: Property[52,84] kind="set"
          key: Identifier[56,57] name="a"
          value: FunctionExpression[57,84]
            params: Identifier[58,64] name="unused"
            body: BlockStatement[66,84]
              body: ExpressionStatement[68,82]
                expression: CallExpression[68,81]
                  callee: MemberExpression[68,78]
                    object: Identifier[68,73] name="calls"
                    property: Identifier[74,78] name="push"
                  arguments: Identifier[79,80] name="a"
        properties[1]: Property[90,125] kind="set"
          key: Identifier[94,95] name="b"
          value: FunctionExpression[95,125]
            params: Identifier[96,101] name="value"
            body: BlockStatement[103,125]
              body: ExpressionStatement[105,123]
                expression: CallExpression[105,122]
                  callee: MemberExpression[105,115]
                    object: Identifier[105,110] name="calls"
                    property: Identifier[111,115] name="push"
                  arguments: Identifier[116,121] name="value"
        properties[2]: Property[131,192] kind="set"
          key: Identifier[135,136] name="c"
          value: FunctionExpression[136,192]
            params: AssignmentPattern[137,167]
              left: Identifier[137,143] name="unused"
              right: CallExpression[146,167]
                callee: MemberExpression[146,156]
                  object: Identifier[146,151] name="calls"
                  property: Identifier[152,156] name="push"
                arguments: Literal[157,166] value="default" raw="\"default\""
            body: BlockStatement[169,192]
              body: ExpressionStatement[171,190]
                expression: CallExpression[171,189]
                  callee: MemberExpression[171,181]
                    object: Identifier[171,176] name="calls"
                    property: Identifier[177,181] name="push"
                  arguments: Literal[182,188] value="body" raw="\"body\""
        properties[3]: Property[198,243] kind="set"
          key: Identifier[202,203] name="d"
          value: FunctionExpression[203,243]
            params: Identifier[204,210] name="unused"
            body: BlockStatement[212,243]
              body: ExpressionStatement[214,241]
                expression: CallExpression[214,240]
                  callee: Identifier[214,218] name="eval"
                  arguments: Literal[219,239] value="calls.push(unused)" raw="\"calls.push(unused)\""
        properties[4]: Property[249,306] kind="set"
          key: Identifier[253,254] name="e"
          value: FunctionExpression[254,306]
            params: Identifier[255,261] name="unused"
            body: BlockStatement[263,306]
              body[0]: VariableDeclaration[265,285] kind="var"
                declarations: VariableDeclarator[269,284]
                  id: Identifier[269,274] name="local"
                  init: Literal[277,284] value="local" raw="\"local\""
              body[1]: ExpressionStatement[286,304]
                expression: CallExpression[286,303]
                  callee: MemberExpression[286,296]
                    object: Identifier[286,291] name="calls"
                    property: Identifier[292,296] name="push"
                  arguments: Identifier[297,302] name="local"
        properties[5]: Property[312,383] kind="set"
          key: Identifier[316,317] name="f"
          value: FunctionExpression[317,383]
            params: Identifier[318,324] name="unused"
            body: BlockStatement[326,383]
              body[0]: FunctionDeclaration[328,359]
                id: Identifier[337,343] name="nested"
                body: BlockStatement[346,359]
                  body: ReturnStatement[348,357]
                    argument: Identifier[355,356] name="a"
              body[1]: ExpressionStatement[360,381]
                expression: CallExpression[360,380]
                  callee: MemberExpression[360,370]
                    object: Identifier[360,365] name="calls"
                    property: Identifier[366,370] name="push"
                  arguments: CallExpression[371,379]
                    callee: Identifier[371,377] name="nested"
        properties[6]: Property[389,428] kind="set"
          key: Identifier[393,394] name="g"
          value: FunctionExpression[394,428]
            params: Identifier[395,401] name="unused"
            body: BlockStatement[403,428]
              body: ExpressionStatement[405,426]
                expression: CallExpression[405,425]
                  callee: MemberExpression[405,415]
                    object: Identifier[405,410] name="calls"
                    property: Identifier[411,415] name="push"
                  arguments: Literal[416,424] value="unused" raw="\"unused\""
  body[3]: ExpressionStatement[432,445]
    expression: AssignmentExpression[432,444] operator="="
      left: MemberExpression[432,440]
        object: Identifier[432,438] name="object"
        property: Identifier[439,440] name="a"
      right: Literal[443,444] value=1 raw="1"
  body[4]: ExpressionStatement[446,459]
    expression: AssignmentExpression[446,458] operator="="
      left: MemberExpression[446,454]
        object: Identifier[446,452] name="object"
        property: Identifier[453,454] name="b"
      right: Literal[457,458] value=2 raw="2"
  body[5]: ExpressionStatement[460,481]
    expression: AssignmentExpression[460,480] operator="="
      left: MemberExpression[460,468]
        object: Identifier[460,466] name="object"
        property: Identifier[467,468] name="c"
      right: Identifier[471,480] name="undefined"
  body[6]: ExpressionStatement[482,495]
    expression: AssignmentExpression[482,494] operator="="
      left: MemberExpression[482,490]
        object: Identifier[482,488] name="object"
        property: Identifier[489,490] name="d"
      right: Literal[493,494] value=4 raw="4"
  body[7]: ExpressionStatement[496,509]
    expression: AssignmentExpression[496,508] operator="="
      left: MemberExpression[496,504]
        object: Identifier[496,502] name="object"
        property: Identifier[503,504] name="e"
      right: Literal[507,508] value=5 raw="5"
  body[8]: ExpressionStatement[510,523]
    expression: AssignmentExpression[510,522] operator="="
      left: MemberExpression[510,518]
        object: Identifier[510,516] name="object"
        property: Identifier[517,518] name="f"
      right: Literal[521,522] value=6 raw="6"
  body[9]: ExpressionStatement[524,537]
    expression: AssignmentExpression[524,536] operator="="
      left: MemberExpression[524,532]
        object: Identifier[524,530] name="object"
        property: Identifier[531,532] name="g"
      right: Literal[535,536] value=7 raw="7"
  body[10]: VariableDeclaration[538,600] kind="var"
    declarations: VariableDeclarator[542,599]
      id: Identifier[542,552] name="descriptor"
      init: CallExpression[555,599]
        callee: MemberExpression[555,586]
          object: Identifier[555,561] name="Object"
          property: Identifier[562,586] name="getOwnPropertyDescriptor"
        arguments[0]: Identifier[587,593] name="object"
        arguments[1]: Literal[595,598] value="g" raw="\"g\""
  body[11]: ExpressionStatement[601,656]
    expression: CallExpression[601,655]
      callee: MemberExpression[601,611]
        object: Identifier[601,606] name="calls"
        property: Identifier[607,611] name="push"
      arguments[0]: MemberExpression[612,631]
        object: MemberExpression[612,626]
          object: Identifier[612,622] name="descriptor"
          property: Identifier[623,626] name="set"
        property: Identifier[627,631] name="name"
      arguments[1]: MemberExpression[633,654]
        object: MemberExpression[633,647]
          object: Identifier[633,643] name="descriptor"
          property: Identifier[644,647] name="set"
        property: Identifier[648,654] name="length"
  body[12]: ExpressionStatement[657,686]
    expression: CallExpression[657,685]
      callee: MemberExpression[657,668]
        object: Identifier[657,664] name="console"
        property: Identifier[665,668] name="log"
      arguments: CallExpression[669,684]
        callee: MemberExpression[669,679]
          object: Identifier[669,674] name="calls"
          property: Identifier[675,679] name="join"
        arguments: Literal[680,683] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var calls = [];
var a = "outer";
var object = {
  set a(unused) {
    calls.push(a);
  },
  set b(value) {
    calls.push(value);
  },
  set c(unused = calls.push("default")) {
    calls.push("body");
  },
  set d(unused) {
    eval("calls.push(unused)");
  },
  set e(unused) {
    var local = "local";
    calls.push(local);
  },
  set f(unused) {
    function nested() {
      return a;
    }
    calls.push(nested());
  },
  set g(unused) {
    calls.push("unused");
  },
};
object.a = 1;
object.b = 2;
object.c = undefined;
object.d = 4;
object.e = 5;
object.f = 6;
object.g = 7;
var descriptor = Object.getOwnPropertyDescriptor(object, "g");
calls.push(descriptor.set.name, descriptor.set.length);
console.log(calls.join("|"));
```

## prints {"mode":"minify"}: code

```
var calls=[];var a="outer";var object={set a(unused){calls.push(a)},set b(value){calls.push(value)},set c(unused=calls.push("default")){calls.push("body")},set d(unused){eval("calls.push(unused)")},set e(unused){var local="local";calls.push(local)},set f(unused){function nested(){return a}calls.push(nested())},set g(unused){calls.push("unused")}};object.a=1;object.b=2;object.c=undefined;object.d=4;object.e=5;object.f=6;object.g=7;var descriptor=Object.getOwnPropertyDescriptor(object,"g");calls.push(descriptor.set.name,descriptor.set.length);console.log(calls.join("|"));
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"module":false,"sourceType":"script"}: code

```
var calls=[],a=`outer`,object={set a(e){calls.push(a)},set b(e){calls.push(e)},set c(e=calls.push(`default`)){calls.push(`body`)},set d(unused){eval(`calls.push(unused)`)},set e(e){calls.push(`local`)},set f(e){calls.push(a)},set g(e){calls.push(`unused`)}};object.a=1,object.b=2,object.c=void 0,object.d=4,object.e=5,object.f=6,object.g=7;var descriptor=Object.getOwnPropertyDescriptor(object,`g`);calls.push(descriptor.set.name,descriptor.set.length),console.log(calls.join(`|`));
```

## prints {"mode":"minify","compress":{},"mangle":{"reserved":["g"]},"ecma":2020,"module":false,"sourceType":"script"}: code

```
var calls=[],a=`outer`,object={set a(e){calls.push(a)},set b(e){calls.push(e)},set c(e=calls.push(`default`)){calls.push(`body`)},set d(unused){eval(`calls.push(unused)`)},set e(e){calls.push(`local`)},set f(e){calls.push(a)},set g(e){calls.push(`unused`)}};object.a=1,object.b=2,object.c=void 0,object.d=4,object.e=5,object.f=6,object.g=7;var descriptor=Object.getOwnPropertyDescriptor(object,`g`);calls.push(descriptor.set.name,descriptor.set.length),console.log(calls.join(`|`));
```

## prints {"mode":"copy"}: code

```
var calls = [];
var a = "outer";
var object = {
    set a(unused) { calls.push(a); },
    set b(value) { calls.push(value); },
    set c(unused = calls.push("default")) { calls.push("body"); },
    set d(unused) { eval("calls.push(unused)"); },
    set e(unused) { var local = "local"; calls.push(local); },
    set f(unused) { function nested() { return a; } calls.push(nested()); },
    set g(unused) { calls.push("unused"); }
};
object.a = 1;
object.b = 2;
object.c = undefined;
object.d = 4;
object.e = 5;
object.f = 6;
object.g = 7;
var descriptor = Object.getOwnPropertyDescriptor(object, "g");
calls.push(descriptor.set.name, descriptor.set.length);
console.log(calls.join("|"));

```
