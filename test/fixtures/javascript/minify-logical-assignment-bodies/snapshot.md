## tokenizes: tokens

```
function[9,17] name[18,20] ([20,21] name[21,22] ,[22,23] name[24,25] )[25,26] {[27,28] var[41,44] name[45,48] =[49,50] name[51,58] .[58,59] name[59,62] ;[62,63] var[76,79] name[80,81] =[82,83] ++/--[84,86] name[86,87] ;[87,88] if[101,103] ([104,105] name[105,106] )[106,107] name[108,109] _=[110,112] name[113,114] ;[114,115] name[128,131] ([131,132] name[132,133] ,[133,134] name[135,136] )[136,137] ;[137,138] }[147,148] function[157,165] name[166,168] ([168,169] name[169,170] ,[170,171] name[172,173] )[173,174] {[175,176] var[189,192] name[193,196] =[197,198] name[199,206] .[206,207] name[207,210] ;[210,211] var[224,227] name[228,229] =[230,231] ++/--[232,234] name[234,235] ;[235,236] name[249,250] &&[251,253] ([254,255] name[255,256] _=[257,259] name[260,261] )[261,262] ;[262,263] name[276,279] ([279,280] name[280,281] ,[281,282] name[283,284] )[284,285] ;[285,286] }[295,296] function[305,313] name[314,316] ([316,317] name[317,318] ,[318,319] name[320,321] )[321,322] {[323,324] var[337,340] name[341,344] =[345,346] name[347,354] .[354,355] name[355,358] ;[358,359] var[372,375] name[376,377] =[378,379] ++/--[380,382] name[382,383] ;[383,384] name[397,398] ?[399,400] name[401,402] _=[403,405] name[406,407] :[408,409] name[410,411] ++/--[411,413] ;[413,414] name[427,430] ([430,431] name[431,432] ,[432,433] name[434,435] )[435,436] ;[436,437] }[446,447] name[456,458] ([458,459] num[459,460] ,[460,461] num[462,463] )[463,464] ;[464,465] name[474,476] ([476,477] num[477,478] ,[478,479] num[480,481] )[481,482] ;[482,483] name[492,494] ([494,495] num[495,496] ,[496,497] num[498,499] )[499,500] ;[500,501] name[503,505] ([505,506] num[506,507] ,[507,508] num[509,510] )[510,511] ;[511,512] name[513,515] ([515,516] {[516,517] name[518,525] ([525,526] )[526,527] {[528,529] name[530,537] .[537,538] name[538,541] ([541,542] string[542,551|543,550]="convert" )[551,552] ;[552,553] return[554,560] num[561,562] ;[562,563] }[564,565] }[566,567] ,[567,568] num[569,570] )[570,571] ;[571,572] end=573
```

## parses: tree

```
Program[0,573] sourceType="module"
  body[0]: FunctionDeclaration[9,148]
    id: Identifier[18,20] name="f1"
    params[0]: Identifier[21,22] name="b"
    params[1]: Identifier[24,25] name="c"
    body: BlockStatement[27,148]
      body[0]: VariableDeclaration[41,63] kind="var"
        declarations: VariableDeclarator[45,62]
          id: Identifier[45,48] name="log"
          init: MemberExpression[51,62]
            object: Identifier[51,58] name="console"
            property: Identifier[59,62] name="log"
      body[1]: VariableDeclaration[76,88] kind="var"
        declarations: VariableDeclarator[80,87]
          id: Identifier[80,81] name="a"
          init: UpdateExpression[84,87] prefix operator="++"
            argument: Identifier[86,87] name="c"
      body[2]: IfStatement[101,115]
        test: Identifier[105,106] name="b"
        consequent: ExpressionStatement[108,115]
          expression: AssignmentExpression[108,114] operator="+="
            left: Identifier[108,109] name="b"
            right: Identifier[113,114] name="a"
      body[3]: ExpressionStatement[128,138]
        expression: CallExpression[128,137]
          callee: Identifier[128,131] name="log"
          arguments[0]: Identifier[132,133] name="a"
          arguments[1]: Identifier[135,136] name="b"
  body[1]: FunctionDeclaration[157,296]
    id: Identifier[166,168] name="f2"
    params[0]: Identifier[169,170] name="b"
    params[1]: Identifier[172,173] name="c"
    body: BlockStatement[175,296]
      body[0]: VariableDeclaration[189,211] kind="var"
        declarations: VariableDeclarator[193,210]
          id: Identifier[193,196] name="log"
          init: MemberExpression[199,210]
            object: Identifier[199,206] name="console"
            property: Identifier[207,210] name="log"
      body[1]: VariableDeclaration[224,236] kind="var"
        declarations: VariableDeclarator[228,235]
          id: Identifier[228,229] name="a"
          init: UpdateExpression[232,235] prefix operator="++"
            argument: Identifier[234,235] name="c"
      body[2]: ExpressionStatement[249,263]
        expression: LogicalExpression[249,262] operator="&&"
          left: Identifier[249,250] name="b"
          right: AssignmentExpression[255,261] operator="+="
            left: Identifier[255,256] name="b"
            right: Identifier[260,261] name="a"
      body[3]: ExpressionStatement[276,286]
        expression: CallExpression[276,285]
          callee: Identifier[276,279] name="log"
          arguments[0]: Identifier[280,281] name="a"
          arguments[1]: Identifier[283,284] name="b"
  body[2]: FunctionDeclaration[305,447]
    id: Identifier[314,316] name="f3"
    params[0]: Identifier[317,318] name="b"
    params[1]: Identifier[320,321] name="c"
    body: BlockStatement[323,447]
      body[0]: VariableDeclaration[337,359] kind="var"
        declarations: VariableDeclarator[341,358]
          id: Identifier[341,344] name="log"
          init: MemberExpression[347,358]
            object: Identifier[347,354] name="console"
            property: Identifier[355,358] name="log"
      body[1]: VariableDeclaration[372,384] kind="var"
        declarations: VariableDeclarator[376,383]
          id: Identifier[376,377] name="a"
          init: UpdateExpression[380,383] prefix operator="++"
            argument: Identifier[382,383] name="c"
      body[2]: ExpressionStatement[397,414]
        expression: ConditionalExpression[397,413]
          test: Identifier[397,398] name="b"
          consequent: AssignmentExpression[401,407] operator="+="
            left: Identifier[401,402] name="b"
            right: Identifier[406,407] name="a"
          alternate: UpdateExpression[410,413] operator="--"
            argument: Identifier[410,411] name="b"
      body[3]: ExpressionStatement[427,437]
        expression: CallExpression[427,436]
          callee: Identifier[427,430] name="log"
          arguments[0]: Identifier[431,432] name="a"
          arguments[1]: Identifier[434,435] name="b"
  body[3]: ExpressionStatement[456,465]
    expression: CallExpression[456,464]
      callee: Identifier[456,458] name="f1"
      arguments[0]: Literal[459,460] value=1 raw="1"
      arguments[1]: Literal[462,463] value=2 raw="2"
  body[4]: ExpressionStatement[474,483]
    expression: CallExpression[474,482]
      callee: Identifier[474,476] name="f2"
      arguments[0]: Literal[477,478] value=3 raw="3"
      arguments[1]: Literal[480,481] value=4 raw="4"
  body[5]: ExpressionStatement[492,501]
    expression: CallExpression[492,500]
      callee: Identifier[492,494] name="f3"
      arguments[0]: Literal[495,496] value=5 raw="5"
      arguments[1]: Literal[498,499] value=6 raw="6"
  body[6]: ExpressionStatement[503,512]
    expression: CallExpression[503,511]
      callee: Identifier[503,505] name="f1"
      arguments[0]: Literal[506,507] value=0 raw="0"
      arguments[1]: Literal[509,510] value=2 raw="2"
  body[7]: ExpressionStatement[513,572]
    expression: CallExpression[513,571]
      callee: Identifier[513,515] name="f1"
      arguments[0]: ObjectExpression[516,567]
        properties: Property[518,565] method kind="init"
          key: Identifier[518,525] name="valueOf"
          value: FunctionExpression[525,565]
            body: BlockStatement[528,565]
              body[0]: ExpressionStatement[530,553]
                expression: CallExpression[530,552]
                  callee: MemberExpression[530,541]
                    object: Identifier[530,537] name="console"
                    property: Identifier[538,541] name="log"
                  arguments: Literal[542,551] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[554,563]
                argument: Literal[561,562] value=2 raw="2"
      arguments[1]: Literal[569,570] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f1(b, c) {
  var log = console.log;
  var a = ++c;
  if (b) b += a;
  log(a, b);
}
function f2(b, c) {
  var log = console.log;
  var a = ++c;
  b && (b += a);
  log(a, b);
}
function f3(b, c) {
  var log = console.log;
  var a = ++c;
  b ? b += a : b--;
  log(a, b);
}
f1(1, 2);
f2(3, 4);
f3(5, 6);

f1(0, 2);
f1(
  {
    valueOf() {
      console.log("convert");
      return 2;
    },
  },
  2
);
```

## prints {"mode":"minify"}: code

```
function f1(b,c){var log=console.log;var a=++c;if(b)b+=a;log(a,b)}function f2(b,c){var log=console.log;var a=++c;b&&(b+=a);log(a,b)}function f3(b,c){var log=console.log;var a=++c;b?b+=a:b--;log(a,b)}f1(1,2);f2(3,4);f3(5,6);f1(0,2);f1({valueOf(){console.log("convert");return 2}},2);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false}: code

```
function f1(b,c){var log=console.log,a=++c;b&&(b+=a),log(a,b)}function f2(b,c){var log=console.log,a=++c;b&&(b+=a),log(a,b)}function f3(b,c){var log=console.log,a=++c;b?b+=a:b--,log(a,b)}f1(1,2),f2(3,4),f3(5,6),f1(0,2),f1({valueOf:()=>(console.log(`convert`),2)},2);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":true}: code

```
function f1(o,f){var n=console.log,l=++f;o&&(o+=l),n(l,o)}function f2(o,f){var n=console.log,l=++f;o&&(o+=l),n(l,o)}function f3(o,f){var n=console.log,l=++f;o?o+=l:o--,n(l,o)}f1(1,2),f2(3,4),f3(5,6),f1(0,2),f1({valueOf:()=>(console.log(`convert`),2)},2);
```

## prints {"mode":"copy"}: code

```

        function f1(b, c) {
            var log = console.log;
            var a = ++c;
            if (b) b += a;
            log(a, b);
        }
        function f2(b, c) {
            var log = console.log;
            var a = ++c;
            b && (b += a);
            log(a, b);
        }
        function f3(b, c) {
            var log = console.log;
            var a = ++c;
            b ? b += a : b--;
            log(a, b);
        }
        f1(1, 2);
        f2(3, 4);
        f3(5, 6);

f1(0, 2);
f1({ valueOf() { console.log("convert"); return 2; } }, 2);

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function f1(b,c){var log=console.log,a=++c;b&&(b+=a),log(a,b)}function f2(b,c){var log=console.log,a=++c;b&&(b+=a),log(a,b)}function f3(b,c){var log=console.log,a=++c;b?b+=a:b--,log(a,b)}f1(1,2),f2(3,4),f3(5,6),f1(0,2),f1({valueOf:()=>(console.log(`convert`),2)},2);
```
