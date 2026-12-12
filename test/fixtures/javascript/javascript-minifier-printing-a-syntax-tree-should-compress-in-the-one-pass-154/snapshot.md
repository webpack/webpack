## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] num[23,24] ;[24,25] function[26,34] name[35,36] ([36,37] name[37,38] )[38,39] {[40,41] return[42,48] name[49,50] ([50,51] )[51,52] }[53,54] function[55,63] name[64,65] ([65,66] name[66,67] )[67,68] {[69,70] var[71,74] name[75,76] =[77,78] function[79,87] ([88,89] )[89,90] {[91,92] return[93,99] name[100,101] }[102,103] ;[103,104] return[105,111] name[112,113] ([113,114] name[114,115] )[115,116] +/-[117,118] name[119,120] }[121,122] name[123,124] ([124,125] name[125,126] ([126,127] num[127,128] )[128,129] )[129,130] }[131,132] )[132,133] ([133,134] )[134,135] ;[135,136] ([137,138] function[138,146] ([147,148] )[148,149] {[150,151] function[152,160] name[161,162] ([162,163] name[163,164] )[164,165] {[166,167] return[168,174] name[175,176] +/-[177,178] num[179,180] }[181,182] function[183,191] name[192,193] ([193,194] name[194,195] )[195,196] {[197,198] var[199,202] name[203,204] =[205,206] num[207,208] ;[208,209] return[210,216] name[217,218] ([218,219] name[219,220] )[220,221] +/-[222,223] name[224,225] }[226,227] name[228,229] ([229,230] name[230,231] ([231,232] num[232,233] )[233,234] )[234,235] }[236,237] )[237,238] ([238,239] )[239,240] ;[240,241] ([242,243] function[243,251] ([252,253] )[253,254] {[255,256] function[257,265] name[266,267] ([267,268] name[268,269] )[269,270] {[271,272] return[273,279] name[280,281] .[281,282] name[282,283] }[284,285] function[286,294] name[295,296] ([296,297] name[297,298] )[298,299] {[300,301] var[302,305] name[306,307] =[308,309] {[310,311] name[312,313] :[313,314] num[315,316] }[317,318] ;[318,319] return[320,326] name[327,328] ([328,329] name[329,330] )[330,331] +/-[332,333] name[334,335] }[336,337] name[338,339] ([339,340] name[340,341] ([341,342] num[342,343] )[343,344] )[344,345] }[346,347] )[347,348] ([348,349] )[349,350] end=350
```

## parses: tree

```
Program[0,350] sourceType="module"
  body[0]: ExpressionStatement[0,136]
    expression: CallExpression[0,135]
      callee: FunctionExpression[1,132]
        body: BlockStatement[13,132]
          body[0]: VariableDeclaration[15,25] kind="var"
            declarations: VariableDeclarator[19,24]
              id: Identifier[19,20] name="x"
              init: Literal[23,24] value=7 raw="7"
          body[1]: FunctionDeclaration[26,54]
            id: Identifier[35,36] name="h"
            params: Identifier[37,38] name="k"
            body: BlockStatement[40,54]
              body: ReturnStatement[42,52]
                argument: CallExpression[49,52]
                  callee: Identifier[49,50] name="k"
          body[2]: FunctionDeclaration[55,122]
            id: Identifier[64,65] name="f"
            params: Identifier[66,67] name="a"
            body: BlockStatement[69,122]
              body[0]: VariableDeclaration[71,104] kind="var"
                declarations: VariableDeclarator[75,103]
                  id: Identifier[75,76] name="g"
                  init: FunctionExpression[79,103]
                    body: BlockStatement[91,103]
                      body: ReturnStatement[93,101]
                        argument: Identifier[100,101] name="x"
              body[1]: ReturnStatement[105,120]
                argument: BinaryExpression[112,120] operator="+"
                  left: CallExpression[112,116]
                    callee: Identifier[112,113] name="h"
                    arguments: Identifier[114,115] name="g"
                  right: Identifier[119,120] name="a"
          body[3]: ExpressionStatement[123,130]
            expression: CallExpression[123,130]
              callee: Identifier[123,124] name="g"
              arguments: CallExpression[125,129]
                callee: Identifier[125,126] name="f"
                arguments: Literal[127,128] value=3 raw="3"
  body[1]: ExpressionStatement[137,241]
    expression: CallExpression[137,240]
      callee: FunctionExpression[138,237]
        body: BlockStatement[150,237]
          body[0]: FunctionDeclaration[152,182]
            id: Identifier[161,162] name="h"
            params: Identifier[163,164] name="k"
            body: BlockStatement[166,182]
              body: ReturnStatement[168,180]
                argument: BinaryExpression[175,180] operator="+"
                  left: Identifier[175,176] name="k"
                  right: Literal[179,180] value=1 raw="1"
          body[1]: FunctionDeclaration[183,227]
            id: Identifier[192,193] name="f"
            params: Identifier[194,195] name="a"
            body: BlockStatement[197,227]
              body[0]: VariableDeclaration[199,209] kind="var"
                declarations: VariableDeclarator[203,208]
                  id: Identifier[203,204] name="c"
                  init: Literal[207,208] value=5 raw="5"
              body[1]: ReturnStatement[210,225]
                argument: BinaryExpression[217,225] operator="+"
                  left: CallExpression[217,221]
                    callee: Identifier[217,218] name="h"
                    arguments: Identifier[219,220] name="c"
                  right: Identifier[224,225] name="a"
          body[2]: ExpressionStatement[228,235]
            expression: CallExpression[228,235]
              callee: Identifier[228,229] name="g"
              arguments: CallExpression[230,234]
                callee: Identifier[230,231] name="f"
                arguments: Literal[232,233] value=3 raw="3"
  body[2]: ExpressionStatement[242,350]
    expression: CallExpression[242,350]
      callee: FunctionExpression[243,347]
        body: BlockStatement[255,347]
          body[0]: FunctionDeclaration[257,285]
            id: Identifier[266,267] name="h"
            params: Identifier[268,269] name="k"
            body: BlockStatement[271,285]
              body: ReturnStatement[273,283]
                argument: MemberExpression[280,283]
                  object: Identifier[280,281] name="k"
                  property: Identifier[282,283] name="v"
          body[1]: FunctionDeclaration[286,337]
            id: Identifier[295,296] name="f"
            params: Identifier[297,298] name="a"
            body: BlockStatement[300,337]
              body[0]: VariableDeclaration[302,319] kind="var"
                declarations: VariableDeclarator[306,318]
                  id: Identifier[306,307] name="c"
                  init: ObjectExpression[310,318]
                    properties: Property[312,316] kind="init"
                      key: Identifier[312,313] name="v"
                      value: Literal[315,316] value=5 raw="5"
              body[1]: ReturnStatement[320,335]
                argument: BinaryExpression[327,335] operator="+"
                  left: CallExpression[327,331]
                    callee: Identifier[327,328] name="h"
                    arguments: Identifier[329,330] name="c"
                  right: Identifier[334,335] name="a"
          body[2]: ExpressionStatement[338,345]
            expression: CallExpression[338,345]
              callee: Identifier[338,339] name="g"
              arguments: CallExpression[340,344]
                callee: Identifier[340,341] name="f"
                arguments: Literal[342,343] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var x = 7;
    function h(k) {
      return k();
    }
    function f(a) {
      var g =
        function() {
          return x;
        };
      return h(g) + a;
    }
    g(f(3));
  }
)();
(
  function() {
    function h(k) {
      return k + 1;
    }
    function f(a) {
      var c = 5;
      return h(c) + a;
    }
    g(f(3));
  }
)();
(
  function() {
    function h(k) {
      return k.v;
    }
    function f(a) {
      var c = { v: 5 };
      return h(c) + a;
    }
    g(f(3));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var x=7;function h(k){return k()}function f(a){var g=function(){return x};return h(g)+a}g(f(3))})();(function(){function h(k){return k+1}function f(a){var c=5;return h(c)+a}g(f(3))})();(function(){function h(k){return k.v}function f(a){var c={v:5};return h(c)+a}g(f(3))})();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
g(function(n){return n()}(function(){return 7})+3),g(9),g(function(n){return n.v}({v:5})+3);
```

## prints {"mode":"copy"}: code

```
(function () { var x = 7; function h(k) { return k() } function f(a) { var g = function () { return x }; return h(g) + a } g(f(3)) })(); (function () { function h(k) { return k + 1 } function f(a) { var c = 5; return h(c) + a } g(f(3)) })(); (function () { function h(k) { return k.v } function f(a) { var c = { v: 5 }; return h(c) + a } g(f(3)) })()
```
