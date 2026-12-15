## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] ,[16,17] name[18,23] )[23,24] {[25,26] name[28,35] .[35,36] name[36,39] ([39,40] string[40,49|41,48]="initial" ,[49,50] name[51,56] ,[56,57] name[58,67] [[67,68] num[68,69] ][69,70] ,[70,71] name[72,81] [[81,82] num[82,83] ][83,84] )[84,85] ;[85,86] name[88,97] [[97,98] num[98,99] ][99,100] =[101,102] num[103,104] ;[104,105] name[107,114] .[114,115] name[115,118] ([118,119] string[119,126|120,125]="first" ,[126,127] name[128,133] ,[133,134] name[135,144] [[144,145] num[145,146] ][146,147] ,[147,148] name[149,158] [[158,159] num[159,160] ][160,161] )[161,162] ;[162,163] name[165,174] [[174,175] num[175,176] ][176,177] =[178,179] num[180,181] ;[181,182] name[184,191] .[191,192] name[192,195] ([195,196] string[196,202|197,201]="last" ,[202,203] name[204,209] ,[209,210] name[211,220] [[220,221] num[221,222] ][222,223] ,[223,224] name[225,234] [[234,235] num[235,236] ][236,237] )[237,238] ;[238,239] name[241,246] =[247,248] num[249,250] ;[250,251] name[253,260] .[260,261] name[261,264] ([264,265] string[265,276|266,275]="parameter" ,[276,277] name[278,283] ,[283,284] name[285,294] [[294,295] num[295,296] ][296,297] ,[297,298] name[299,308] [[308,309] num[309,310] ][310,311] )[311,312] ;[312,313] }[314,315] )[315,316] ([316,317] num[317,318] ,[318,319] num[320,321] )[321,322] ;[322,323] ([324,325] function[325,333] ([334,335] name[335,340] ,[340,341] name[342,347] )[347,348] {[349,350] name[352,357] =[358,359] num[360,361] ;[361,362] name[364,371] .[371,372] name[372,375] ([375,376] string[376,385|377,384]="missing" ,[385,386] name[387,392] ,[392,393] name[394,403] [[403,404] num[404,405] ][405,406] ,[406,407] name[408,417] [[417,418] num[418,419] ][419,420] ,[420,421] name[422,431] .[431,432] name[432,438] )[438,439] ;[439,440] }[441,442] )[442,443] ([443,444] num[444,445] )[445,446] ;[446,447] ([448,449] function[449,457] ([458,459] name[459,464] )[464,465] {[466,467] string[469,481|470,480]="use strict" ;[481,482] name[484,493] [[493,494] num[494,495] ][495,496] =[497,498] num[499,500] ;[500,501] name[503,510] .[510,511] name[511,514] ([514,515] string[515,523|516,522]="strict" ,[523,524] name[525,530] ,[530,531] name[532,541] [[541,542] num[542,543] ][543,544] )[544,545] ;[545,546] }[547,548] )[548,549] ([549,550] num[550,551] )[551,552] ;[552,553] end=554
```

## parses: tree

```
Program[0,554] sourceType="script"
  body[0]: ExpressionStatement[0,323]
    expression: CallExpression[0,322]
      callee: FunctionExpression[1,315]
        params[0]: Identifier[11,16] name="value"
        params[1]: Identifier[18,23] name="value"
        body: BlockStatement[25,315]
          body[0]: ExpressionStatement[28,86]
            expression: CallExpression[28,85]
              callee: MemberExpression[28,39]
                object: Identifier[28,35] name="console"
                property: Identifier[36,39] name="log"
              arguments[0]: Literal[40,49] value="initial" raw="\"initial\""
              arguments[1]: Identifier[51,56] name="value"
              arguments[2]: MemberExpression[58,70] computed
                object: Identifier[58,67] name="arguments"
                property: Literal[68,69] value=0 raw="0"
              arguments[3]: MemberExpression[72,84] computed
                object: Identifier[72,81] name="arguments"
                property: Literal[82,83] value=1 raw="1"
          body[1]: ExpressionStatement[88,105]
            expression: AssignmentExpression[88,104] operator="="
              left: MemberExpression[88,100] computed
                object: Identifier[88,97] name="arguments"
                property: Literal[98,99] value=0 raw="0"
              right: Literal[103,104] value=3 raw="3"
          body[2]: ExpressionStatement[107,163]
            expression: CallExpression[107,162]
              callee: MemberExpression[107,118]
                object: Identifier[107,114] name="console"
                property: Identifier[115,118] name="log"
              arguments[0]: Literal[119,126] value="first" raw="\"first\""
              arguments[1]: Identifier[128,133] name="value"
              arguments[2]: MemberExpression[135,147] computed
                object: Identifier[135,144] name="arguments"
                property: Literal[145,146] value=0 raw="0"
              arguments[3]: MemberExpression[149,161] computed
                object: Identifier[149,158] name="arguments"
                property: Literal[159,160] value=1 raw="1"
          body[3]: ExpressionStatement[165,182]
            expression: AssignmentExpression[165,181] operator="="
              left: MemberExpression[165,177] computed
                object: Identifier[165,174] name="arguments"
                property: Literal[175,176] value=1 raw="1"
              right: Literal[180,181] value=4 raw="4"
          body[4]: ExpressionStatement[184,239]
            expression: CallExpression[184,238]
              callee: MemberExpression[184,195]
                object: Identifier[184,191] name="console"
                property: Identifier[192,195] name="log"
              arguments[0]: Literal[196,202] value="last" raw="\"last\""
              arguments[1]: Identifier[204,209] name="value"
              arguments[2]: MemberExpression[211,223] computed
                object: Identifier[211,220] name="arguments"
                property: Literal[221,222] value=0 raw="0"
              arguments[3]: MemberExpression[225,237] computed
                object: Identifier[225,234] name="arguments"
                property: Literal[235,236] value=1 raw="1"
          body[5]: ExpressionStatement[241,251]
            expression: AssignmentExpression[241,250] operator="="
              left: Identifier[241,246] name="value"
              right: Literal[249,250] value=5 raw="5"
          body[6]: ExpressionStatement[253,313]
            expression: CallExpression[253,312]
              callee: MemberExpression[253,264]
                object: Identifier[253,260] name="console"
                property: Identifier[261,264] name="log"
              arguments[0]: Literal[265,276] value="parameter" raw="\"parameter\""
              arguments[1]: Identifier[278,283] name="value"
              arguments[2]: MemberExpression[285,297] computed
                object: Identifier[285,294] name="arguments"
                property: Literal[295,296] value=0 raw="0"
              arguments[3]: MemberExpression[299,311] computed
                object: Identifier[299,308] name="arguments"
                property: Literal[309,310] value=1 raw="1"
      arguments[0]: Literal[317,318] value=1 raw="1"
      arguments[1]: Literal[320,321] value=2 raw="2"
  body[1]: ExpressionStatement[324,447]
    expression: CallExpression[324,446]
      callee: FunctionExpression[325,442]
        params[0]: Identifier[335,340] name="value"
        params[1]: Identifier[342,347] name="value"
        body: BlockStatement[349,442]
          body[0]: ExpressionStatement[352,362]
            expression: AssignmentExpression[352,361] operator="="
              left: Identifier[352,357] name="value"
              right: Literal[360,361] value=6 raw="6"
          body[1]: ExpressionStatement[364,440]
            expression: CallExpression[364,439]
              callee: MemberExpression[364,375]
                object: Identifier[364,371] name="console"
                property: Identifier[372,375] name="log"
              arguments[0]: Literal[376,385] value="missing" raw="\"missing\""
              arguments[1]: Identifier[387,392] name="value"
              arguments[2]: MemberExpression[394,406] computed
                object: Identifier[394,403] name="arguments"
                property: Literal[404,405] value=0 raw="0"
              arguments[3]: MemberExpression[408,420] computed
                object: Identifier[408,417] name="arguments"
                property: Literal[418,419] value=1 raw="1"
              arguments[4]: MemberExpression[422,438]
                object: Identifier[422,431] name="arguments"
                property: Identifier[432,438] name="length"
      arguments: Literal[444,445] value=1 raw="1"
  body[2]: ExpressionStatement[448,553]
    expression: CallExpression[448,552]
      callee: FunctionExpression[449,548]
        params: Identifier[459,464] name="value"
        body: BlockStatement[466,548]
          body[0]: ExpressionStatement[469,482] directive="use strict"
            expression: Literal[469,481] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[484,501]
            expression: AssignmentExpression[484,500] operator="="
              left: MemberExpression[484,496] computed
                object: Identifier[484,493] name="arguments"
                property: Literal[494,495] value=0 raw="0"
              right: Literal[499,500] value=9 raw="9"
          body[2]: ExpressionStatement[503,546]
            expression: CallExpression[503,545]
              callee: MemberExpression[503,514]
                object: Identifier[503,510] name="console"
                property: Identifier[511,514] name="log"
              arguments[0]: Literal[515,523] value="strict" raw="\"strict\""
              arguments[1]: Identifier[525,530] name="value"
              arguments[2]: MemberExpression[532,544] computed
                object: Identifier[532,541] name="arguments"
                property: Literal[542,543] value=0 raw="0"
      arguments: Literal[550,551] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:18)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
(function(value,value){console.log("initial",value,arguments[0],arguments[1]);arguments[0]=3;console.log("first",value,arguments[0],arguments[1]);arguments[1]=4;console.log("last",value,arguments[0],arguments[1]);value=5;console.log("parameter",value,arguments[0],arguments[1])})(1,2);(function(value,value){value=6;console.log("missing",value,arguments[0],arguments[1],arguments.length)})(1);(function(value){"use strict";arguments[0]=9;console.log("strict",value,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
(function(value,value){console.log("initial",value,arguments[0],arguments[1]),arguments[0]=3,console.log("first",value,arguments[0],arguments[1]),arguments[1]=4,console.log("last",value,arguments[0],arguments[1]),value=5,console.log("parameter",value,arguments[0],arguments[1])})(1,2);(function(value,value){value=6,console.log("missing",value,arguments[0],arguments[1],arguments.length)})(1);(function(value){"use strict";arguments[0]=9,console.log("strict",value,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
(function(e,e){console.log("initial",e,arguments[0],arguments[1]),arguments[0]=3,console.log("first",e,arguments[0],arguments[1]),arguments[1]=4,console.log("last",e,arguments[0],arguments[1]),e=5,console.log("parameter",e,arguments[0],arguments[1])})(1,2);(function(e,e){e=6,console.log("missing",e,arguments[0],arguments[1],arguments.length)})(1);(function(e){"use strict";arguments[0]=9,console.log("strict",e,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
(function(value,value){console.log("initial",value,arguments[0],arguments[1]),arguments[0]=3,console.log("first",value,arguments[0],arguments[1]),arguments[1]=4,console.log("last",value,arguments[0],arguments[1]),value=5,console.log("parameter",value,arguments[0],arguments[1])})(1,2);(function(value,value){value=6,console.log("missing",value,arguments[0],arguments[1],arguments.length)})(1);(function(value){"use strict";arguments[0]=9,console.log("strict",value,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
(function(n,n){console.log("initial",n,arguments[0],arguments[1])
arguments[0]=3
console.log("first",n,arguments[0],arguments[1])
arguments[1]=4
console.log("last",n,arguments[0],arguments[1])
n=5
console.log("parameter",n,arguments[0],arguments[1])})(1,2);(function(n,n){n=6
console.log("missing",n,arguments[0],arguments[1],arguments.length)})(1);(function(n){"use strict"
arguments[0]=9
console.log("strict",n,arguments[0])})(1)

```
