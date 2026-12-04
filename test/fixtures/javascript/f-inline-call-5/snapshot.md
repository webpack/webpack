## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] ([16,17] function[17,25] ([26,27] name[27,28] )[28,29] {[30,31] if[32,34] ([35,36] name[36,37] ==/!=/===/!==[38,41] num[42,43] )[43,44] throw[45,50] name[51,56] ([56,57] )[57,58] ;[58,59] }[60,61] )[61,62] ([62,63] name[63,64] )[64,65] ;[65,66] }[67,68] function[69,77] name[78,79] ([79,80] name[80,81] ,[81,82] name[83,84] )[84,85] {[86,87] function[88,96] name[97,98] ([98,99] name[99,100] ,[100,101] name[102,103] )[103,104] {[105,106] if[107,109] ([110,111] name[111,112] )[112,113] name[114,115] ([115,116] name[116,117] )[117,118] ;[118,119] name[120,121] ([121,122] )[122,123] ;[123,124] }[125,126] name[127,128] ([128,129] name[129,130] ,[130,131] name[132,133] )[133,134] ;[134,135] }[136,137] function[138,146] name[147,148] ([148,149] name[149,150] )[150,151] {[152,153] ([154,155] function[155,163] ([164,165] name[165,166] )[166,167] {[168,169] if[170,172] ([173,174] name[174,175] )[175,176] name[177,178] ([178,179] ([179,180] )[180,181] =>[182,184] name[185,186] )[186,187] ;[187,188] }[189,190] )[190,191] ([191,192] name[192,193] )[193,194] ;[194,195] }[196,197] function[198,206] name[207,208] ([208,209] name[209,210] )[210,211] {[212,213] ([214,215] function[215,223] ([224,225] name[225,226] )[226,227] {[228,229] name[230,233] name[234,235] =[236,237] name[238,239] ([239,240] )[240,241] ;[241,242] name[243,244] ([244,245] name[245,246] ,[246,247] name[248,249] )[249,250] ;[250,251] }[252,253] )[253,254] ([254,255] name[255,256] )[256,257] ;[257,258] }[259,260] function[261,269] name[270,271] ([271,272] name[272,273] )[273,274] {[275,276] name[277,278] =[279,280] num[281,282] ;[282,283] ([284,285] function[285,293] ([294,295] name[295,296] )[296,297] {[298,299] if[300,302] ([303,304] name[304,305] )[305,306] name[307,308] ([308,309] name[309,310] )[310,311] ;[311,312] }[313,314] )[314,315] ([315,316] name[316,317] )[317,318] ;[318,319] }[320,321] function[322,330] name[331,332] ([332,333] name[333,334] )[334,335] {[336,337] ([338,339] function[339,347] ([348,349] name[349,350] )[350,351] {[352,353] if[354,356] ([357,358] name[358,359] )[359,360] name[361,362] ([362,363] )[363,364] ;[364,365] name[366,367] ([367,368] )[368,369] ;[369,370] name[371,372] ([372,373] name[373,374] )[374,375] ;[375,376] }[377,378] )[378,379] ([379,380] name[380,381] )[381,382] ;[382,383] }[384,385] end=386
```

## parses: tree

```
Program[0,386] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,68]
      body: ExpressionStatement[16,66]
        expression: CallExpression[16,65]
          callee: FunctionExpression[17,61]
            params: Identifier[27,28] name="y"
            body: BlockStatement[30,61]
              body: IfStatement[32,59]
                test: BinaryExpression[36,43] operator="==="
                  left: Identifier[36,37] name="y"
                  right: Literal[42,43] value=1 raw="1"
                consequent: ThrowStatement[45,59]
                  argument: CallExpression[51,58]
                    callee: Identifier[51,56] name="Error"
          arguments: Identifier[63,64] name="x"
  body[1]: FunctionDeclaration[69,137]
    id: Identifier[78,79] name="b"
    params[0]: Identifier[80,81] name="x"
    params[1]: Identifier[83,84] name="z"
    body: BlockStatement[86,137]
      body[0]: FunctionDeclaration[88,126]
        id: Identifier[97,98] name="t"
        params[0]: Identifier[99,100] name="y"
        params[1]: Identifier[102,103] name="w"
        body: BlockStatement[105,126]
          body[0]: IfStatement[107,119]
            test: Identifier[111,112] name="y"
            consequent: ExpressionStatement[114,119]
              expression: CallExpression[114,118]
                callee: Identifier[114,115] name="g"
                arguments: Identifier[116,117] name="w"
          body[1]: ExpressionStatement[120,124]
            expression: CallExpression[120,123]
              callee: Identifier[120,121] name="h"
      body[1]: ExpressionStatement[127,135]
        expression: CallExpression[127,134]
          callee: Identifier[127,128] name="t"
          arguments[0]: Identifier[129,130] name="x"
          arguments[1]: Identifier[132,133] name="z"
  body[2]: FunctionDeclaration[138,197]
    id: Identifier[147,148] name="c"
    params: Identifier[149,150] name="x"
    body: BlockStatement[152,197]
      body: ExpressionStatement[154,195]
        expression: CallExpression[154,194]
          callee: FunctionExpression[155,190]
            params: Identifier[165,166] name="y"
            body: BlockStatement[168,190]
              body: IfStatement[170,188]
                test: Identifier[174,175] name="y"
                consequent: ExpressionStatement[177,188]
                  expression: CallExpression[177,187]
                    callee: Identifier[177,178] name="g"
                    arguments: ArrowFunctionExpression[179,186] expression
                      body: Identifier[185,186] name="y"
          arguments: Identifier[192,193] name="x"
  body[3]: FunctionDeclaration[198,260]
    id: Identifier[207,208] name="d"
    params: Identifier[209,210] name="x"
    body: BlockStatement[212,260]
      body: ExpressionStatement[214,258]
        expression: CallExpression[214,257]
          callee: FunctionExpression[215,253]
            params: Identifier[225,226] name="y"
            body: BlockStatement[228,253]
              body[0]: VariableDeclaration[230,242] kind="let"
                declarations: VariableDeclarator[234,241]
                  id: Identifier[234,235] name="q"
                  init: CallExpression[238,241]
                    callee: Identifier[238,239] name="y"
              body[1]: ExpressionStatement[243,251]
                expression: CallExpression[243,250]
                  callee: Identifier[243,244] name="g"
                  arguments[0]: Identifier[245,246] name="q"
                  arguments[1]: Identifier[248,249] name="q"
          arguments: Identifier[255,256] name="x"
  body[4]: FunctionDeclaration[261,321]
    id: Identifier[270,271] name="e"
    params: Identifier[272,273] name="x"
    body: BlockStatement[275,321]
      body[0]: ExpressionStatement[277,283]
        expression: AssignmentExpression[277,282] operator="="
          left: Identifier[277,278] name="x"
          right: Literal[281,282] value=2 raw="2"
      body[1]: ExpressionStatement[284,319]
        expression: CallExpression[284,318]
          callee: FunctionExpression[285,314]
            params: Identifier[295,296] name="y"
            body: BlockStatement[298,314]
              body: IfStatement[300,312]
                test: Identifier[304,305] name="y"
                consequent: ExpressionStatement[307,312]
                  expression: CallExpression[307,311]
                    callee: Identifier[307,308] name="g"
                    arguments: Identifier[309,310] name="y"
          arguments: Identifier[316,317] name="x"
  body[5]: FunctionDeclaration[322,385]
    id: Identifier[331,332] name="f"
    params: Identifier[333,334] name="x"
    body: BlockStatement[336,385]
      body: ExpressionStatement[338,383]
        expression: CallExpression[338,382]
          callee: FunctionExpression[339,378]
            params: Identifier[349,350] name="y"
            body: BlockStatement[352,378]
              body[0]: IfStatement[354,365]
                test: Identifier[358,359] name="y"
                consequent: ExpressionStatement[361,365]
                  expression: CallExpression[361,364]
                    callee: Identifier[361,362] name="g"
              body[1]: ExpressionStatement[366,370]
                expression: CallExpression[366,369]
                  callee: Identifier[366,367] name="h"
              body[2]: ExpressionStatement[371,376]
                expression: CallExpression[371,375]
                  callee: Identifier[371,372] name="k"
                  arguments: Identifier[373,374] name="y"
          arguments: Identifier[380,381] name="x"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
function a(x){(function(y){if(y===1)throw Error()})(x)}function b(x,z){function t(y,w){if(y)g(w);h()}t(x,z)}function c(x){(function(y){if(y)g(()=>y)})(x)}function d(x){(function(y){let q=y();g(q,q)})(x)}function e(x){x=2;(function(y){if(y)g(y)})(x)}function f(x){(function(y){if(y)g();h();k(y)})(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(x){if(x===1)throw Error()}function b(x,z){if(x)g(z);h()}function c(x){!function(y){if(y)g(()=>y)}(x)}function d(x){!function(y){let q=y();g(q,q)}(x)}function e(x){!function(y){if(y)g(y)}(2)}function f(x){!function(y){if(y)g();h(),k(y)}(x)}
```
