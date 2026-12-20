## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] string[13,19|14,18]="pass" ;[19,20] ([21,22] function[22,30] ([31,32] name[32,37] ,[37,38] name[39,44] ,[44,45] name[46,51] )[51,52] {[53,54] if[56,58] ([59,60] name[60,65] )[65,66] name[67,73] =[74,75] string[76,89|77,88]="unreachable" ;[89,90] }[91,92] )[92,93] ([93,94] num[94,95] ,[95,96] name[97,104] )[104,105] ;[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,125] )[125,126] ;[126,127] ([128,129] function[129,137] ([138,139] name[139,144] ,[144,145] name[146,151] ,[151,152] name[153,158] )[158,159] {[160,161] name[163,170] .[170,171] name[171,174] ([174,175] name[175,180] )[180,181] ;[181,182] }[183,184] )[184,185] ([185,186] num[186,187] ,[187,188] name[189,196] .[196,197] name[197,200] ([200,201] string[201,211|202,210]="argument" )[211,212] ,[212,213] num[214,215] )[215,216] ;[216,217] ([218,219] function[219,227] ([228,229] name[229,234] ,[234,235] name[236,241] )[241,242] {[243,244] name[246,251] =[252,253] num[254,255] ;[255,256] name[258,265] .[265,266] name[266,269] ([269,270] name[270,275] )[275,276] ;[276,277] }[278,279] )[279,280] ([280,281] num[281,282] )[282,283] ;[283,284] ([285,286] function[286,294] ([295,296] name[296,301] ,[301,302] name[303,308] )[308,309] {[310,311] name[313,322] [[322,323] num[323,324] ][324,325] =[326,327] num[328,329] ;[329,330] name[332,339] .[339,340] name[340,343] ([343,344] name[344,349] ,[349,350] name[351,360] [[360,361] num[361,362] ][362,363] ,[363,364] name[365,374] .[374,375] name[375,381] )[381,382] ;[382,383] }[384,385] )[385,386] ([386,387] num[387,388] )[388,389] ;[389,390] end=391
```

## parses: tree

```
Program[0,391] sourceType="script"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,10] name="result"
      init: Literal[13,19] value="pass" raw="\"pass\""
  body[1]: ExpressionStatement[21,106]
    expression: CallExpression[21,105]
      callee: FunctionExpression[22,92]
        params[0]: Identifier[32,37] name="value"
        params[1]: Identifier[39,44] name="value"
        params[2]: Identifier[46,51] name="value"
        body: BlockStatement[53,92]
          body: IfStatement[56,90]
            test: Identifier[60,65] name="value"
            consequent: ExpressionStatement[67,90]
              expression: AssignmentExpression[67,89] operator="="
                left: Identifier[67,73] name="result"
                right: Literal[76,89] value="unreachable" raw="\"unreachable\""
      arguments[0]: Literal[94,95] value=0 raw="0"
      arguments[1]: Identifier[97,104] name="console"
  body[2]: ExpressionStatement[107,127]
    expression: CallExpression[107,126]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments: Identifier[119,125] name="result"
  body[3]: ExpressionStatement[128,217]
    expression: CallExpression[128,216]
      callee: FunctionExpression[129,184]
        params[0]: Identifier[139,144] name="value"
        params[1]: Identifier[146,151] name="value"
        params[2]: Identifier[153,158] name="value"
        body: BlockStatement[160,184]
          body: ExpressionStatement[163,182]
            expression: CallExpression[163,181]
              callee: MemberExpression[163,174]
                object: Identifier[163,170] name="console"
                property: Identifier[171,174] name="log"
              arguments: Identifier[175,180] name="value"
      arguments[0]: Literal[186,187] value=0 raw="0"
      arguments[1]: CallExpression[189,212]
        callee: MemberExpression[189,200]
          object: Identifier[189,196] name="console"
          property: Identifier[197,200] name="log"
        arguments: Literal[201,211] value="argument" raw="\"argument\""
      arguments[2]: Literal[214,215] value=7 raw="7"
  body[4]: ExpressionStatement[218,284]
    expression: CallExpression[218,283]
      callee: FunctionExpression[219,279]
        params[0]: Identifier[229,234] name="value"
        params[1]: Identifier[236,241] name="value"
        body: BlockStatement[243,279]
          body[0]: ExpressionStatement[246,256]
            expression: AssignmentExpression[246,255] operator="="
              left: Identifier[246,251] name="value"
              right: Literal[254,255] value=8 raw="8"
          body[1]: ExpressionStatement[258,277]
            expression: CallExpression[258,276]
              callee: MemberExpression[258,269]
                object: Identifier[258,265] name="console"
                property: Identifier[266,269] name="log"
              arguments: Identifier[270,275] name="value"
      arguments: Literal[281,282] value=1 raw="1"
  body[5]: ExpressionStatement[285,390]
    expression: CallExpression[285,389]
      callee: FunctionExpression[286,385]
        params[0]: Identifier[296,301] name="value"
        params[1]: Identifier[303,308] name="value"
        body: BlockStatement[310,385]
          body[0]: ExpressionStatement[313,330]
            expression: AssignmentExpression[313,329] operator="="
              left: MemberExpression[313,325] computed
                object: Identifier[313,322] name="arguments"
                property: Literal[323,324] value=0 raw="0"
              right: Literal[328,329] value=9 raw="9"
          body[1]: ExpressionStatement[332,383]
            expression: CallExpression[332,382]
              callee: MemberExpression[332,343]
                object: Identifier[332,339] name="console"
                property: Identifier[340,343] name="log"
              arguments[0]: Identifier[344,349] name="value"
              arguments[1]: MemberExpression[351,363] computed
                object: Identifier[351,360] name="arguments"
                property: Literal[361,362] value=0 raw="0"
              arguments[2]: MemberExpression[365,381]
                object: Identifier[365,374] name="arguments"
                property: Identifier[375,381] name="length"
      arguments: Literal[387,388] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (2:18)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var result="pass";console.log(result),function(value,value,value){console.log(value)}(0,console.log("argument"),7),console.log(8),function(value,value){arguments[0]=9,console.log(value,arguments[0],arguments.length)}(1);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var result="pass";console.log(result),function(e,e,e){console.log(e)}(0,console.log("argument"),7),console.log(8),function(e,e){arguments[0]=9,console.log(e,arguments[0],arguments.length)}(1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var result="pass";console.log(result),function(value,value,value){console.log(value)}(0,console.log("argument"),7),console.log(8),function(value,value){arguments[0]=9,console.log(value,arguments[0],arguments.length)}(1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e="pass";console.log(e),function(e,e,e){console.log(e)}(0,console.log("argument"),7),console.log(8),function(e,e){arguments[0]=9,console.log(e,arguments[0],arguments.length)}(1);
```
