## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] function[15,23] ([24,25] ...[25,28] name[28,32] )[32,33] {[34,35] name[37,41] =[42,43] name[44,51] .[51,52] name[52,55] ([55,56] string[56,68|57,67]="rest write" )[68,69] ;[69,70] name[72,79] .[79,80] name[80,83] ([83,84] string[84,94|85,93]="function" )[94,95] ;[95,96] }[97,98] )[98,99] ([99,100] )[100,101] ;[101,102] ([103,104] ([104,105] name[105,110] ,[110,111] ...[112,115] name[115,119] )[119,120] =>[121,123] {[124,125] name[127,131] =[132,133] name[134,139] ;[139,140] name[142,149] .[149,150] name[150,153] ([153,154] string[154,161|155,160]="arrow" )[161,162] ;[162,163] }[164,165] )[165,166] ([166,167] num[167,168] )[168,169] ;[169,170] try[171,174] {[175,176] name[178,181] name[182,190] =[191,192] new[193,196] class[197,202] {[203,204] name[207,218] ([218,219] name[219,224] ,[224,225] ...[226,229] name[229,233] )[233,234] {[235,236] name[240,244] =[245,246] name[247,252] ;[252,253] name[257,264] .[264,265] name[265,268] ([268,269] string[269,282|270,281]="constructor" )[282,283] ;[283,284] }[287,288] }[290,291] ([291,292] num[292,293] )[293,294] ;[294,295] name[297,304] .[304,305] name[305,308] ([308,309] typeof[309,315] name[316,324] )[324,325] ;[325,326] }[327,328] catch[329,334] ([335,336] name[336,341] )[341,342] {[343,344] name[346,353] .[353,354] name[354,357] ([357,358] name[358,363] .[363,364] name[364,368] )[368,369] ;[369,370] }[371,372] ([373,374] function[374,382] ([383,384] name[384,389] ,[389,390] ...[391,394] name[394,398] )[398,399] {[400,401] name[403,407] =[408,409] name[410,415] ;[415,416] name[418,425] .[425,426] name[426,429] ([429,430] string[430,436|431,435]="read" ,[436,437] name[438,442] )[442,443] ;[443,444] }[445,446] )[446,447] ([447,448] num[448,449] )[449,450] ;[450,451] ([452,453] function[453,461] ([462,463] ...[463,466] name[466,470] )[470,471] {[472,473] name[475,482] .[482,483] name[483,486] ([486,487] string[487,498|488,497]="collected" ,[498,499] name[500,504] .[504,505] name[505,511] )[511,512] ;[512,513] }[514,515] )[515,516] ([516,517] num[517,518] ,[518,519] num[520,521] )[521,522] ;[522,523] end=524
```

## parses: tree

```
Program[0,524] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,102]
    expression: CallExpression[14,101]
      callee: FunctionExpression[15,98]
        params: RestElement[25,32]
          argument: Identifier[28,32] name="rest"
        body: BlockStatement[34,98]
          body[0]: ExpressionStatement[37,70]
            expression: AssignmentExpression[37,69] operator="="
              left: Identifier[37,41] name="rest"
              right: CallExpression[44,69]
                callee: MemberExpression[44,55]
                  object: Identifier[44,51] name="console"
                  property: Identifier[52,55] name="log"
                arguments: Literal[56,68] value="rest write" raw="\"rest write\""
          body[1]: ExpressionStatement[72,96]
            expression: CallExpression[72,95]
              callee: MemberExpression[72,83]
                object: Identifier[72,79] name="console"
                property: Identifier[80,83] name="log"
              arguments: Literal[84,94] value="function" raw="\"function\""
  body[2]: ExpressionStatement[103,170]
    expression: CallExpression[103,169]
      callee: ArrowFunctionExpression[104,165]
        params[0]: Identifier[105,110] name="value"
        params[1]: RestElement[112,119]
          argument: Identifier[115,119] name="rest"
        body: BlockStatement[124,165]
          body[0]: ExpressionStatement[127,140]
            expression: AssignmentExpression[127,139] operator="="
              left: Identifier[127,131] name="rest"
              right: Identifier[134,139] name="value"
          body[1]: ExpressionStatement[142,163]
            expression: CallExpression[142,162]
              callee: MemberExpression[142,153]
                object: Identifier[142,149] name="console"
                property: Identifier[150,153] name="log"
              arguments: Literal[154,161] value="arrow" raw="\"arrow\""
      arguments: Literal[167,168] value=1 raw="1"
  body[3]: TryStatement[171,372]
    block: BlockStatement[175,328]
      body[0]: VariableDeclaration[178,295] kind="let"
        declarations: VariableDeclarator[182,294]
          id: Identifier[182,190] name="instance"
          init: NewExpression[193,294]
            callee: ClassExpression[197,291]
              body: ClassBody[203,291]
                body: MethodDefinition[207,288] kind="constructor"
                  key: Identifier[207,218] name="constructor"
                  value: FunctionExpression[218,288]
                    params[0]: Identifier[219,224] name="value"
                    params[1]: RestElement[226,233]
                      argument: Identifier[229,233] name="rest"
                    body: BlockStatement[235,288]
                      body[0]: ExpressionStatement[240,253]
                        expression: AssignmentExpression[240,252] operator="="
                          left: Identifier[240,244] name="rest"
                          right: Identifier[247,252] name="value"
                      body[1]: ExpressionStatement[257,284]
                        expression: CallExpression[257,283]
                          callee: MemberExpression[257,268]
                            object: Identifier[257,264] name="console"
                            property: Identifier[265,268] name="log"
                          arguments: Literal[269,282] value="constructor" raw="\"constructor\""
            arguments: Literal[292,293] value=2 raw="2"
      body[1]: ExpressionStatement[297,326]
        expression: CallExpression[297,325]
          callee: MemberExpression[297,308]
            object: Identifier[297,304] name="console"
            property: Identifier[305,308] name="log"
          arguments: UnaryExpression[309,324] prefix operator="typeof"
            argument: Identifier[316,324] name="instance"
    handler: CatchClause[329,372]
      param: Identifier[336,341] name="error"
      body: BlockStatement[343,372]
        body: ExpressionStatement[346,370]
          expression: CallExpression[346,369]
            callee: MemberExpression[346,357]
              object: Identifier[346,353] name="console"
              property: Identifier[354,357] name="log"
            arguments: MemberExpression[358,368]
              object: Identifier[358,363] name="error"
              property: Identifier[364,368] name="name"
  body[4]: ExpressionStatement[373,451]
    expression: CallExpression[373,450]
      callee: FunctionExpression[374,446]
        params[0]: Identifier[384,389] name="value"
        params[1]: RestElement[391,398]
          argument: Identifier[394,398] name="rest"
        body: BlockStatement[400,446]
          body[0]: ExpressionStatement[403,416]
            expression: AssignmentExpression[403,415] operator="="
              left: Identifier[403,407] name="rest"
              right: Identifier[410,415] name="value"
          body[1]: ExpressionStatement[418,444]
            expression: CallExpression[418,443]
              callee: MemberExpression[418,429]
                object: Identifier[418,425] name="console"
                property: Identifier[426,429] name="log"
              arguments[0]: Literal[430,436] value="read" raw="\"read\""
              arguments[1]: Identifier[438,442] name="rest"
      arguments: Literal[448,449] value=3 raw="3"
  body[5]: ExpressionStatement[452,523]
    expression: CallExpression[452,522]
      callee: FunctionExpression[453,515]
        params: RestElement[463,470]
          argument: Identifier[466,470] name="rest"
        body: BlockStatement[472,515]
          body: ExpressionStatement[475,513]
            expression: CallExpression[475,512]
              callee: MemberExpression[475,486]
                object: Identifier[475,482] name="console"
                property: Identifier[483,486] name="log"
              arguments[0]: Literal[487,498] value="collected" raw="\"collected\""
              arguments[1]: MemberExpression[500,511]
                object: Identifier[500,504] name="rest"
                property: Identifier[505,511] name="length"
      arguments[0]: Literal[517,518] value=1 raw="1"
      arguments[1]: Literal[520,521] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
"use strict";
(
  function(...rest) {
    rest = console.log("rest write");
    console.log("function");
  }
)();
(
  (value, ...rest) => {
    rest = value;
    console.log("arrow");
  }
)(1);
try {
  let instance =
    new class {
      constructor(value, ...rest) {
        rest = value;
        console.log("constructor");
      }
    }(2);
  console.log(typeof instance);
} catch (error) {
  console.log(error.name);
}
(
  function(value, ...rest) {
    rest = value;
    console.log("read", rest);
  }
)(3);
(
  function(...rest) {
    console.log("collected", rest.length);
  }
)(1, 2);
```

## prints {"mode":"minify"}: code

```
"use strict";(function(...rest){rest=console.log("rest write");console.log("function")})();((value,...rest)=>{rest=value;console.log("arrow")})(1);try{let instance=new class{constructor(value,...rest){rest=value;console.log("constructor")}}(2);console.log(typeof instance)}catch(error){console.log(error.name)}(function(value,...rest){rest=value;console.log("read",rest)})(3);(function(...rest){console.log("collected",rest.length)})(1,2);
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false}: code

```
"use strict";(function(...rest){rest=console.log("rest write"),console.log("function")})();((value,...rest)=>{rest=value,console.log("arrow")})(1);try{let instance=new class{constructor(value,...rest){rest=value,console.log("constructor")}}(2);console.log(typeof instance)}catch(error){console.log(error.name)}(function(value,...rest){console.log("read",rest=value)})(3);(function(...rest){console.log("collected",rest.length)})(1,2);
```

## prints {"mode":"minify","compress":{"unused":false,"passes":2},"mangle":true,"toplevel":true}: code

```
"use strict";(function(...e){e=console.log("rest write"),console.log("function")})();((e,...o)=>{o=e,console.log("arrow")})(1);try{let e=new class{constructor(e,...o){o=e,console.log("constructor")}}(2);console.log(typeof e)}catch(e){console.log(e.name)}(function(e,...o){console.log("read",o=e)})(3);(function(...e){console.log("collected",e.length)})(1,2);
```

## prints {"mode":"minify","compress":{"unused":false,"keep_fargs":false},"mangle":true,"format":{"semicolons":false}}: code

```
"use strict";(function(...e){e=console.log("rest write"),console.log("function")})();((e,...o)=>{o=e,console.log("arrow")})(1)
try{let e=new class{constructor(e,...o){o=e,console.log("constructor")}}(2)
console.log(typeof e)}catch(e){console.log(e.name)}(function(e,...o){console.log("read",o=e)})(3);(function(...e){console.log("collected",e.length)})(1,2)

```

## prints {"mode":"copy"}: code

```
"use strict";
(function (...rest) {
 rest = console.log("rest write");
 console.log("function");
})();
((value, ...rest) => {
 rest = value;
 console.log("arrow");
})(1);
try {
 let instance = new class {
  constructor(value, ...rest) {
   rest = value;
   console.log("constructor");
  }
 }(2);
 console.log(typeof instance);
} catch (error) {
 console.log(error.name);
}
(function (value, ...rest) {
 rest = value;
 console.log("read", rest);
})(3);
(function (...rest) {
 console.log("collected", rest.length);
})(1, 2);

```
