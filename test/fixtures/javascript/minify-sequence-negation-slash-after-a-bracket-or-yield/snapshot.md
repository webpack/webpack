## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,25] ([25,26] name[26,27] ,[27,28] name[29,30] ,[30,31] name[32,33] ,[33,34] name[35,36] ,[36,37] name[38,39] )[39,40] {[41,42] if[43,45] ([46,47] name[47,48] ([48,49] )[49,50] ,[50,51] !/~[52,53] name[53,54] ([54,55] name[55,56] [[56,57] num[57,58] ][58,59] /[60,61] num[62,63] +/-[64,65] string[66,69|67,68]="'" )[69,70] ?[71,72] name[73,74] ([74,75] )[75,76] :[77,78] num[79,80] ,[80,81] !/~[82,83] name[83,84] ([84,85] name[85,86] [[86,87] num[87,88] ][88,89] /[90,91] num[92,93] +/-[94,95] string[96,99|97,98]="'" )[99,100] )[100,101] name[102,103] ([103,104] )[104,105] }[106,107] name[108,110] ([110,111] function[111,119] ([119,120] )[120,121] {[121,122] }[122,123] ,[123,124] function[125,133] ([133,134] )[134,135] {[135,136] return[137,143] num[144,145] }[146,147] ,[147,148] function[149,157] ([157,158] )[158,159] {[159,160] return[161,167] num[168,169] }[170,171] ,[171,172] function[173,181] ([182,183] )[183,184] {[185,186] name[187,190] .[190,191] name[191,195] ([195,196] string[196,199|197,198]="k" )[199,200] }[201,202] ,[202,203] [[204,205] num[205,206] ][206,207] )[207,208] ;[208,209] function[210,218] *[218,219] name[220,222] ([222,223] name[223,224] ,[224,225] name[226,227] ,[227,228] name[229,230] ,[230,231] name[232,233] )[233,234] {[235,236] if[237,239] ([240,241] name[241,242] ([242,243] )[243,244] ,[244,245] !/~[246,247] name[247,248] ([248,249] name[249,254] regexp[255,259|256,258]=/'x/ )[259,260] ?[261,262] name[263,264] ([264,265] )[265,266] :[267,268] num[269,270] ,[270,271] !/~[272,273] name[273,274] ([274,275] num[275,276] )[276,277] )[277,278] name[279,280] ([280,281] )[281,282] }[283,284] var[285,288] name[289,291] =[292,293] name[294,296] ([296,297] function[297,305] ([305,306] )[306,307] {[307,308] }[308,309] ,[309,310] function[311,319] ([319,320] )[320,321] {[321,322] return[323,329] num[330,331] }[332,333] ,[333,334] function[335,343] ([343,344] )[344,345] {[345,346] return[347,353] num[354,355] }[356,357] ,[357,358] function[359,367] ([368,369] )[369,370] {[371,372] name[373,376] .[376,377] name[377,381] ([381,382] string[382,385|383,384]="k" )[385,386] }[387,388] )[388,389] ;[389,390] name[391,393] .[393,394] name[394,398] ([398,399] )[399,400] ;[400,401] name[402,404] .[404,405] name[405,409] ([409,410] )[410,411] ;[411,412] name[413,420] .[420,421] name[421,424] ([424,425] name[425,428] .[428,429] name[429,433] ([433,434] )[434,435] )[435,436] ;[436,437] end=438
```

## parses: tree

```
Program[0,438] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,107]
    id: Identifier[23,25] name="f4"
    params[0]: Identifier[26,27] name="a"
    params[1]: Identifier[29,30] name="b"
    params[2]: Identifier[32,33] name="c"
    params[3]: Identifier[35,36] name="k"
    params[4]: Identifier[38,39] name="x"
    body: BlockStatement[41,107]
      body: IfStatement[43,105]
        test: SequenceExpression[47,100]
          expressions[0]: CallExpression[47,50]
            callee: Identifier[47,48] name="a"
          expressions[1]: ConditionalExpression[52,80]
            test: UnaryExpression[52,70] prefix operator="!"
              argument: CallExpression[53,70]
                callee: Identifier[53,54] name="b"
                arguments: BinaryExpression[55,69] operator="+"
                  left: BinaryExpression[55,63] operator="/"
                    left: MemberExpression[55,59] computed
                      object: Identifier[55,56] name="x"
                      property: Literal[57,58] value=0 raw="0"
                    right: Literal[62,63] value=2 raw="2"
                  right: Literal[66,69] value="'" raw="\"'\""
            consequent: CallExpression[73,76]
              callee: Identifier[73,74] name="k"
            alternate: Literal[79,80] value=0 raw="0"
          expressions[2]: UnaryExpression[82,100] prefix operator="!"
            argument: CallExpression[83,100]
              callee: Identifier[83,84] name="c"
              arguments: BinaryExpression[85,99] operator="+"
                left: BinaryExpression[85,93] operator="/"
                  left: MemberExpression[85,89] computed
                    object: Identifier[85,86] name="x"
                    property: Literal[87,88] value=0 raw="0"
                  right: Literal[92,93] value=2 raw="2"
                right: Literal[96,99] value="'" raw="\"'\""
        consequent: ExpressionStatement[102,105]
          expression: CallExpression[102,105]
            callee: Identifier[102,103] name="k"
  body[2]: ExpressionStatement[108,209]
    expression: CallExpression[108,208]
      callee: Identifier[108,110] name="f4"
      arguments[0]: FunctionExpression[111,123]
        body: BlockStatement[121,123]
      arguments[1]: FunctionExpression[125,147]
        body: BlockStatement[135,147]
          body: ReturnStatement[137,145]
            argument: Literal[144,145] value=0 raw="0"
      arguments[2]: FunctionExpression[149,171]
        body: BlockStatement[159,171]
          body: ReturnStatement[161,169]
            argument: Literal[168,169] value=0 raw="0"
      arguments[3]: FunctionExpression[173,202]
        body: BlockStatement[185,202]
          body: ExpressionStatement[187,200]
            expression: CallExpression[187,200]
              callee: MemberExpression[187,195]
                object: Identifier[187,190] name="log"
                property: Identifier[191,195] name="push"
              arguments: Literal[196,199] value="k" raw="\"k\""
      arguments[4]: ArrayExpression[204,207]
        elements: Literal[205,206] value=4 raw="4"
  body[3]: FunctionDeclaration[210,284] generator
    id: Identifier[220,222] name="g5"
    params[0]: Identifier[223,224] name="a"
    params[1]: Identifier[226,227] name="b"
    params[2]: Identifier[229,230] name="c"
    params[3]: Identifier[232,233] name="k"
    body: BlockStatement[235,284]
      body: IfStatement[237,282]
        test: SequenceExpression[241,277]
          expressions[0]: CallExpression[241,244]
            callee: Identifier[241,242] name="a"
          expressions[1]: ConditionalExpression[246,270]
            test: UnaryExpression[246,260] prefix operator="!"
              argument: CallExpression[247,260]
                callee: Identifier[247,248] name="b"
                arguments: YieldExpression[249,259]
                  argument: Literal[255,259] raw="/'x/"
            consequent: CallExpression[263,266]
              callee: Identifier[263,264] name="k"
            alternate: Literal[269,270] value=0 raw="0"
          expressions[2]: UnaryExpression[272,277] prefix operator="!"
            argument: CallExpression[273,277]
              callee: Identifier[273,274] name="c"
              arguments: Literal[275,276] value=1 raw="1"
        consequent: ExpressionStatement[279,282]
          expression: CallExpression[279,282]
            callee: Identifier[279,280] name="k"
  body[4]: VariableDeclaration[285,390] kind="var"
    declarations: VariableDeclarator[289,389]
      id: Identifier[289,291] name="it"
      init: CallExpression[294,389]
        callee: Identifier[294,296] name="g5"
        arguments[0]: FunctionExpression[297,309]
          body: BlockStatement[307,309]
        arguments[1]: FunctionExpression[311,333]
          body: BlockStatement[321,333]
            body: ReturnStatement[323,331]
              argument: Literal[330,331] value=0 raw="0"
        arguments[2]: FunctionExpression[335,357]
          body: BlockStatement[345,357]
            body: ReturnStatement[347,355]
              argument: Literal[354,355] value=0 raw="0"
        arguments[3]: FunctionExpression[359,388]
          body: BlockStatement[371,388]
            body: ExpressionStatement[373,386]
              expression: CallExpression[373,386]
                callee: MemberExpression[373,381]
                  object: Identifier[373,376] name="log"
                  property: Identifier[377,381] name="push"
                arguments: Literal[382,385] value="k" raw="\"k\""
  body[5]: ExpressionStatement[391,401]
    expression: CallExpression[391,400]
      callee: MemberExpression[391,398]
        object: Identifier[391,393] name="it"
        property: Identifier[394,398] name="next"
  body[6]: ExpressionStatement[402,412]
    expression: CallExpression[402,411]
      callee: MemberExpression[402,409]
        object: Identifier[402,404] name="it"
        property: Identifier[405,409] name="next"
  body[7]: ExpressionStatement[413,437]
    expression: CallExpression[413,436]
      callee: MemberExpression[413,424]
        object: Identifier[413,420] name="console"
        property: Identifier[421,424] name="log"
      arguments: CallExpression[425,435]
        callee: MemberExpression[425,433]
          object: Identifier[425,428] name="log"
          property: Identifier[429,433] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f4(a, b, c, k, x) {
  if (a(), !b(x[0] / 2 + "'") ? k() : 0, !c(x[0] / 2 + "'")) k();
}
f4(
  function () {},
  function () {
    return 0;
  },
  function () {
    return 0;
  },
  function () {
    log.push("k");
  },
  [4]
);
function* g5(a, b, c, k) {
  if (a(), !b(yield /'x/) ? k() : 0, !c(1)) k();
}
var it =
  g5(
    function () {},
    function () {
      return 0;
    },
    function () {
      return 0;
    },
    function () {
      log.push("k");
    }
  );
it.next();
it.next();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function f4(a,b,c,k,x){if(a(),!b(x[0]/2+"'")?k():0,!c(x[0]/2+"'"))k()}f4(function(){},function(){return 0},function(){return 0},function(){log.push("k")},[4]);function*g5(a,b,c,k){if(a(),!b(yield/'x/)?k():0,!c(1))k()}var it=g5(function(){},function(){return 0},function(){return 0},function(){log.push("k")});it.next();it.next();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function f4(n,t,o,i,u){n(),!t(u[0]/2+"'")&&i(),o(u[0]/2+"'")||i()}f4(function(){},function(){return 0},function(){return 0},function(){log.push("k")},[4]);function*g5(n,t,o,i){if(n(),!t(yield/'x/)&&i(),!o(1))i()}var it=g5(function(){},function(){return 0},function(){return 0},function(){log.push("k")});it.next(),it.next(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function f4(a, b, c, k, x) { if (a(), !b(x[0] / 2 + "'") ? k() : 0, !c(x[0] / 2 + "'")) k() } f4(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") }, [4]);
function* g5(a, b, c, k) { if (a(), !b(yield /'x/) ? k() : 0, !c(1)) k() } var it = g5(function(){}, function(){ return 0 }, function(){ return 0 }, function () { log.push("k") }); it.next(); it.next();
console.log(log.join());

```
