## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] try[22,25] {[26,27] throw[28,33] num[34,35] ;[35,36] }[37,38] catch[39,44] ([45,46] name[46,47] )[47,48] {[49,50] var[51,54] name[55,56] =[57,58] num[59,60] ;[60,61] name[62,69] .[69,70] name[70,73] ([73,74] name[74,75] )[75,76] ;[76,77] }[78,79] return[84,90] name[91,92] ;[92,93] }[94,95] function[96,104] name[105,116] ([116,117] )[117,118] {[119,120] var[125,128] name[129,134] =[135,136] string[137,145|138,144]="before" ;[145,146] try[151,154] {[155,156] }[156,157] catch[158,163] ([164,165] name[165,170] )[170,171] {[172,173] try[182,185] {[186,187] throw[188,193] num[194,195] ;[195,196] }[197,198] catch[199,204] ([205,206] name[206,211] )[211,212] {[213,214] var[215,218] name[219,224] =[225,226] num[227,229] ;[229,230] }[231,232] }[237,238] return[243,249] name[250,255] ;[255,256] }[257,258] function[259,267] name[268,274] ([274,275] )[275,276] {[277,278] var[283,286] name[287,288] =[289,290] num[291,292] ;[292,293] try[298,301] {[302,303] }[303,304] catch[305,310] ([311,312] name[312,313] )[313,314] {[315,316] try[317,320] {[321,322] }[322,323] catch[324,329] ([330,331] name[331,332] )[332,333] {[334,335] var[336,339] name[340,341] =[342,343] num[344,345] ;[345,346] }[347,348] }[349,350] return[355,361] name[362,366] ([366,367] string[367,370|368,369]="a" )[370,371] ;[371,372] }[373,374] function[375,383] name[384,393] ([393,394] )[394,395] {[396,397] try[402,405] {[406,407] }[407,408] catch[409,414] ([415,416] {[416,417] name[417,422] }[422,423] )[423,424] {[425,426] var[427,430] name[431,436] =[437,438] name[439,444] ;[444,445] }[446,447] return[452,458] name[459,464] ;[464,465] }[466,467] function[468,476] name[477,486] ([486,487] )[487,488] {[489,490] try[495,498] {[499,500] throw[501,506] num[507,508] ;[508,509] }[510,511] catch[512,517] ([518,519] name[519,520] )[520,521] {[522,523] while[532,537] ([538,539] num[539,540] )[540,541] {[542,543] try[544,547] {[548,549] }[549,550] catch[551,556] ([557,558] name[558,559] )[559,560] {[561,562] var[563,566] name[567,568] ;[568,569] }[570,571] }[572,573] name[582,583] =[584,585] num[586,587] ;[587,588] name[597,604] .[604,605] name[605,608] ([608,609] name[609,610] )[610,611] ;[611,612] }[617,618] return[623,629] name[630,631] ;[631,632] }[633,634] try[635,638] {[639,640] }[640,641] catch[642,647] ([648,649] name[649,653] )[653,654] {[655,656] try[657,660] {[661,662] }[662,663] catch[664,669] ([670,671] name[671,675] )[675,676] {[677,678] var[679,682] name[683,698] ;[698,699] }[700,701] }[702,703] name[704,711] .[711,712] name[712,715] ([715,716] name[716,720] ([720,721] )[721,722] ,[722,723] name[724,735] ([735,736] )[736,737] ,[737,738] name[739,745] ([745,746] )[746,747] ,[747,748] name[749,758] ([758,759] )[759,760] ,[760,761] name[762,771] ([771,772] )[772,773] )[773,774] ;[774,775] name[776,783] .[783,784] name[784,787] ([787,788] name[788,794] .[794,795] name[795,804] .[804,805] name[805,819] .[819,820] name[820,824] ([824,825] name[825,835] ,[835,836] string[837,854|838,853]="untouchedGlobal" )[854,855] )[855,856] ;[856,857] end=858
```

## parses: tree

```
Program[0,858] sourceType="module"
  body[0]: FunctionDeclaration[0,95]
    id: Identifier[9,13] name="live"
    body: BlockStatement[16,95]
      body[0]: TryStatement[22,79]
        block: BlockStatement[26,38]
          body: ThrowStatement[28,36]
            argument: Literal[34,35] value=1 raw="1"
        handler: CatchClause[39,79]
          param: Identifier[46,47] name="a"
          body: BlockStatement[49,79]
            body[0]: VariableDeclaration[51,61] kind="var"
              declarations: VariableDeclarator[55,60]
                id: Identifier[55,56] name="a"
                init: Literal[59,60] value=3 raw="3"
            body[1]: ExpressionStatement[62,77]
              expression: CallExpression[62,76]
                callee: MemberExpression[62,73]
                  object: Identifier[62,69] name="console"
                  property: Identifier[70,73] name="log"
                arguments: Identifier[74,75] name="a"
      body[1]: ReturnStatement[84,93]
        argument: Identifier[91,92] name="a"
  body[1]: FunctionDeclaration[96,258]
    id: Identifier[105,116] name="initialized"
    body: BlockStatement[119,258]
      body[0]: VariableDeclaration[125,146] kind="var"
        declarations: VariableDeclarator[129,145]
          id: Identifier[129,134] name="value"
          init: Literal[137,145] value="before" raw="\"before\""
      body[1]: TryStatement[151,238]
        block: BlockStatement[155,157]
        handler: CatchClause[158,238]
          param: Identifier[165,170] name="error"
          body: BlockStatement[172,238]
            body: TryStatement[182,232]
              block: BlockStatement[186,198]
                body: ThrowStatement[188,196]
                  argument: Literal[194,195] value=2 raw="2"
              handler: CatchClause[199,232]
                param: Identifier[206,211] name="value"
                body: BlockStatement[213,232]
                  body: VariableDeclaration[215,230] kind="var"
                    declarations: VariableDeclarator[219,229]
                      id: Identifier[219,224] name="value"
                      init: Literal[227,229] value=99 raw="99"
      body[2]: ReturnStatement[243,256]
        argument: Identifier[250,255] name="value"
  body[2]: FunctionDeclaration[259,374]
    id: Identifier[268,274] name="pinned"
    body: BlockStatement[277,374]
      body[0]: VariableDeclaration[283,293] kind="var"
        declarations: VariableDeclarator[287,292]
          id: Identifier[287,288] name="a"
          init: Literal[291,292] value=1 raw="1"
      body[1]: TryStatement[298,350]
        block: BlockStatement[302,304]
        handler: CatchClause[305,350]
          param: Identifier[312,313] name="a"
          body: BlockStatement[315,350]
            body: TryStatement[317,348]
              block: BlockStatement[321,323]
              handler: CatchClause[324,348]
                param: Identifier[331,332] name="a"
                body: BlockStatement[334,348]
                  body: VariableDeclaration[336,346] kind="var"
                    declarations: VariableDeclarator[340,345]
                      id: Identifier[340,341] name="a"
                      init: Literal[344,345] value=3 raw="3"
      body[2]: ReturnStatement[355,372]
        argument: CallExpression[362,371]
          callee: Identifier[362,366] name="eval"
          arguments: Literal[367,370] value="a" raw="\"a\""
  body[3]: FunctionDeclaration[375,467]
    id: Identifier[384,393] name="patterned"
    body: BlockStatement[396,467]
      body[0]: TryStatement[402,447]
        block: BlockStatement[406,408]
        handler: CatchClause[409,447]
          param: ObjectPattern[416,423]
            properties: Property[417,422] shorthand kind="init"
              key: Identifier[417,422] name="value"
              value: Identifier[417,422] name="value"
          body: BlockStatement[425,447]
            body: VariableDeclaration[427,445] kind="var"
              declarations: VariableDeclarator[431,444]
                id: Identifier[431,436] name="other"
                init: Identifier[439,444] name="value"
      body[1]: ReturnStatement[452,465]
        argument: Identifier[459,464] name="other"
  body[4]: FunctionDeclaration[468,634]
    id: Identifier[477,486] name="surviving"
    body: BlockStatement[489,634]
      body[0]: TryStatement[495,618]
        block: BlockStatement[499,511]
          body: ThrowStatement[501,509]
            argument: Literal[507,508] value=0 raw="0"
        handler: CatchClause[512,618]
          param: Identifier[519,520] name="y"
          body: BlockStatement[522,618]
            body[0]: WhileStatement[532,573]
              test: Literal[539,540] value=0 raw="0"
              body: BlockStatement[542,573]
                body: TryStatement[544,571]
                  block: BlockStatement[548,550]
                  handler: CatchClause[551,571]
                    param: Identifier[558,559] name="y"
                    body: BlockStatement[561,571]
                      body: VariableDeclaration[563,569] kind="var"
                        declarations: VariableDeclarator[567,568]
                          id: Identifier[567,568] name="y"
            body[1]: ExpressionStatement[582,588]
              expression: AssignmentExpression[582,587] operator="="
                left: Identifier[582,583] name="y"
                right: Literal[586,587] value=2 raw="2"
            body[2]: ExpressionStatement[597,612]
              expression: CallExpression[597,611]
                callee: MemberExpression[597,608]
                  object: Identifier[597,604] name="console"
                  property: Identifier[605,608] name="log"
                arguments: Identifier[609,610] name="y"
      body[1]: ReturnStatement[623,632]
        argument: Identifier[630,631] name="y"
  body[5]: TryStatement[635,703]
    block: BlockStatement[639,641]
    handler: CatchClause[642,703]
      param: Identifier[649,653] name="name"
      body: BlockStatement[655,703]
        body: TryStatement[657,701]
          block: BlockStatement[661,663]
          handler: CatchClause[664,701]
            param: Identifier[671,675] name="name"
            body: BlockStatement[677,701]
              body: VariableDeclaration[679,699] kind="var"
                declarations: VariableDeclarator[683,698]
                  id: Identifier[683,698] name="untouchedGlobal"
  body[6]: ExpressionStatement[704,775]
    expression: CallExpression[704,774]
      callee: MemberExpression[704,715]
        object: Identifier[704,711] name="console"
        property: Identifier[712,715] name="log"
      arguments[0]: CallExpression[716,722]
        callee: Identifier[716,720] name="live"
      arguments[1]: CallExpression[724,737]
        callee: Identifier[724,735] name="initialized"
      arguments[2]: CallExpression[739,747]
        callee: Identifier[739,745] name="pinned"
      arguments[3]: CallExpression[749,760]
        callee: Identifier[749,758] name="patterned"
      arguments[4]: CallExpression[762,773]
        callee: Identifier[762,771] name="surviving"
  body[7]: ExpressionStatement[776,857]
    expression: CallExpression[776,856]
      callee: MemberExpression[776,787]
        object: Identifier[776,783] name="console"
        property: Identifier[784,787] name="log"
      arguments: CallExpression[788,855]
        callee: MemberExpression[788,824]
          object: MemberExpression[788,819]
            object: MemberExpression[788,804]
              object: Identifier[788,794] name="Object"
              property: Identifier[795,804] name="prototype"
            property: Identifier[805,819] name="hasOwnProperty"
          property: Identifier[820,824] name="call"
        arguments[0]: Identifier[825,835] name="globalThis"
        arguments[1]: Literal[837,854] value="untouchedGlobal" raw="\"untouchedGlobal\""
```

## prints {"mode":"beautify"}: code

```
function live() {
  try {
    throw 1;
  } catch (a) {
    var a = 3;
    console.log(a);
  }
  return a;
}
function initialized() {
  var value = "before";
  try {} catch (error) {
    try {
      throw 2;
    } catch (value) {
      var value = 99;
    }
  }
  return value;
}
function pinned() {
  var a = 1;
  try {} catch (a) {
    try {} catch (a) {
      var a = 3;
    }
  }
  return eval("a");
}
function patterned() {
  try {} catch ({ value }) {
    var other = value;
  }
  return other;
}
function surviving() {
  try {
    throw 0;
  } catch (y) {
    while (0) {
      try {} catch (y) {
        var y;
      }
    }
    y = 2;
    console.log(y);
  }
  return y;
}
try {} catch (name) {
  try {} catch (name) {
    var untouchedGlobal;
  }
}
console.log(live(), initialized(), pinned(), patterned(), surviving());
console.log(
  Object.prototype.hasOwnProperty.call(globalThis, "untouchedGlobal")
);
```

## prints {"mode":"minify"}: code

```
function live(){try{throw 1}catch(a){var a=3;console.log(a)}return a}function initialized(){var value="before";try{}catch(error){try{throw 2}catch(value){var value=99}}return value}function pinned(){var a=1;try{}catch(a){try{}catch(a){var a=3}}return eval("a")}function patterned(){try{}catch({value}){var other=value}return other}function surviving(){try{throw 0}catch(y){while(0){try{}catch(y){var y}}y=2;console.log(y)}return y}try{}catch(name){try{}catch(name){var untouchedGlobal}}console.log(live(),initialized(),pinned(),patterned(),surviving());console.log(Object.prototype.hasOwnProperty.call(globalThis,"untouchedGlobal"));
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false}: code

```
function live(){try{throw 1}catch(a){var a=3;console.log(a)}return a}function initialized(){return`before`}function pinned(){var a=1;try{}catch{try{}catch(a){var a=3}}return eval(`a`)}function patterned(){try{}catch({value}){var other=value}return other}function surviving(){try{throw 0}catch(y){var y=2;console.log(y)}return y}try{}catch{var untouchedGlobal}console.log(live(),initialized(),pinned(),patterned(),surviving()),console.log(Object.prototype.hasOwnProperty.call(globalThis,`untouchedGlobal`));
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":true}: code

```
function live(){try{throw 1}catch(t){var t=3;console.log(t)}return t}function initialized(){return`before`}function pinned(){var a=1;try{}catch{try{}catch(a){var a=3}}return eval(`a`)}function patterned(){try{}catch({value:r}){var t=r}return t}function surviving(){try{throw 0}catch(t){var t=2;console.log(t)}return t}try{}catch{var untouchedGlobal}console.log(live(),initialized(),pinned(),patterned(),surviving()),console.log(Object.prototype.hasOwnProperty.call(globalThis,`untouchedGlobal`));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"unused":false},"mangle":false}: code

```
function live(){try{throw 1}catch(a){var a=3;console.log(a)}return a}function initialized(){var value=`before`;var value;return value}function pinned(){var a=1;try{}catch(a){try{}catch(a){var a=3}}return eval(`a`)}function patterned(){try{}catch({value}){var other=value}return other}function surviving(){try{throw 0}catch(y){var y=2;console.log(y)}return y}try{}catch(name){var untouchedGlobal}console.log(live(),initialized(),pinned(),patterned(),surviving()),console.log(Object.prototype.hasOwnProperty.call(globalThis,`untouchedGlobal`));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ie8":true},"mangle":false}: code

```
function live(){try{throw 1}catch(a){var a=3;console.log(a)}return a}function initialized(){return`before`}function pinned(){var a=1;try{}catch{try{}catch(a){var a=3}}return eval(`a`)}function patterned(){try{}catch({value}){var other=value}return other}function surviving(){try{throw 0}catch(y){var y=2;console.log(y)}return y}try{}catch{var untouchedGlobal}console.log(live(),initialized(),pinned(),patterned(),surviving()),console.log(Object.prototype.hasOwnProperty.call(globalThis,`untouchedGlobal`));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"toplevel":true,"topRetain":["untouchedGlobal"]},"mangle":false}: code

```
function live(){try{throw 1}catch(a){var a=3;console.log(a)}return a}function initialized(){return`before`}function pinned(){var a=1;try{}catch{try{}catch(a){var a=3}}return eval(`a`)}function patterned(){try{}catch({value}){var other=value}return other}function surviving(){try{throw 0}catch(y){var y=2;console.log(y)}return y}try{}catch{var untouchedGlobal}console.log(live(),initialized(),pinned(),patterned(),surviving()),console.log(Object.prototype.hasOwnProperty.call(globalThis,`untouchedGlobal`));
```

## prints {"mode":"copy"}: code

```
function live() {
    try { throw 1; } catch (a) { var a = 3; console.log(a); }
    return a;
}
function initialized() {
    var value = "before";
    try {} catch (error) {
        try { throw 2; } catch (value) { var value = 99; }
    }
    return value;
}
function pinned() {
    var a = 1;
    try {} catch (a) { try {} catch (a) { var a = 3; } }
    return eval("a");
}
function patterned() {
    try {} catch ({value}) { var other = value; }
    return other;
}
function surviving() {
    try { throw 0; } catch (y) {
        while (0) { try {} catch (y) { var y; } }
        y = 2;
        console.log(y);
    }
    return y;
}
try {} catch (name) { try {} catch (name) { var untouchedGlobal; } }
console.log(live(), initialized(), pinned(), patterned(), surviving());
console.log(Object.prototype.hasOwnProperty.call(globalThis, "untouchedGlobal"));

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function live(){try{throw 1}catch(a){var a=3;console.log(a)}return a}function initialized(){return`before`}function pinned(){var a=1;try{}catch{try{}catch(a){var a=3}}return eval(`a`)}function patterned(){try{}catch({value}){var other=value}return other}function surviving(){try{throw 0}catch(y){var y=2;console.log(y)}return y}try{}catch{var untouchedGlobal}console.log(live(),initialized(),pinned(),patterned(),surviving()),console.log(Object.prototype.hasOwnProperty.call(globalThis,`untouchedGlobal`));
```
