## tokenizes: tokens

```
comment[1,30|3,28|1,3]/* comment[31,48|33,48|31,33]// string[49,61|50,60]="use strict" ;[61,62] function[63,71] name[72,84] ([84,85] name[85,86] ,[86,87] name[88,89] )[89,90] {[91,92] return[93,99] name[100,101] +/-[102,103] name[104,105] ;[105,106] }[107,108] name[109,113] ([113,114] function[114,122] name[123,128] ([128,129] )[129,130] {[131,132] name[134,137] name[138,142] =[143,144] [[145,146] num[146,147] ,[147,148] num[149,150] ,[150,151] num[152,153] ][153,154] .[154,155] name[155,158] ([158,159] ([159,160] name[160,165] )[165,166] =>[167,169] name[170,175] +/-[176,177] num[178,179] )[179,180] ;[180,181] if[183,185] ([186,187] name[187,191] .[191,192] name[192,198] </>/<=/>=[199,200] num[201,202] )[202,203] {[204,205] name[206,213] .[213,214] name[214,217] ([217,218] name[218,222] )[222,223] ;[223,224] }[225,226] else[227,231] {[232,233] name[234,241] .[241,242] name[242,245] ([245,246] string[246,253|247,252]="empty" )[253,254] ;[254,255] }[256,257] return[259,265] name[266,270] ;[270,271] }[272,273] )[273,274] ;[274,275] end=276
```

## parses: tree

```
Program[0,276] sourceType="module"
  body[0]: ExpressionStatement[49,62] directive="use strict"
    expression: Literal[49,61] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[63,108]
    id: Identifier[72,84] name="unusedHelper"
    params[0]: Identifier[85,86] name="a"
    params[1]: Identifier[88,89] name="b"
    body: BlockStatement[91,108]
      body: ReturnStatement[93,106]
        argument: BinaryExpression[100,105] operator="+"
          left: Identifier[100,101] name="a"
          right: Identifier[104,105] name="b"
  body[2]: ExpressionStatement[109,275]
    expression: CallExpression[109,274]
      callee: Identifier[109,113] name="sink"
      arguments: FunctionExpression[114,273]
        id: Identifier[123,128] name="outer"
        body: BlockStatement[131,273]
          body[0]: VariableDeclaration[134,181] kind="let"
            declarations: VariableDeclarator[138,180]
              id: Identifier[138,142] name="list"
              init: CallExpression[145,180]
                callee: MemberExpression[145,158]
                  object: ArrayExpression[145,154]
                    elements[0]: Literal[146,147] value=1 raw="1"
                    elements[1]: Literal[149,150] value=2 raw="2"
                    elements[2]: Literal[152,153] value=3 raw="3"
                  property: Identifier[155,158] name="map"
                arguments: ArrowFunctionExpression[159,179] expression
                  params: Identifier[160,165] name="value"
                  body: BinaryExpression[170,179] operator="+"
                    left: Identifier[170,175] name="value"
                    right: Literal[178,179] value=1 raw="1"
          body[1]: IfStatement[183,257]
            test: BinaryExpression[187,202] operator=">"
              left: MemberExpression[187,198]
                object: Identifier[187,191] name="list"
                property: Identifier[192,198] name="length"
              right: Literal[201,202] value=0 raw="0"
            consequent: BlockStatement[204,226]
              body: ExpressionStatement[206,224]
                expression: CallExpression[206,223]
                  callee: MemberExpression[206,217]
                    object: Identifier[206,213] name="console"
                    property: Identifier[214,217] name="log"
                  arguments: Identifier[218,222] name="list"
            alternate: BlockStatement[232,257]
              body: ExpressionStatement[234,255]
                expression: CallExpression[234,254]
                  callee: MemberExpression[234,245]
                    object: Identifier[234,241] name="console"
                    property: Identifier[242,245] name="log"
                  arguments: Literal[246,253] value="empty" raw="\"empty\""
          body[2]: ReturnStatement[259,271]
            argument: Identifier[266,270] name="list"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"use strict";function unusedHelper(a,b){return a+b}sink(function outer(){let list=[1,2,3].map(value=>value+1);if(list.length>0){console.log(list)}else{console.log("empty")}return list});
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":false,"asset":"script.js"}}: code

```
/*! @license MIT - keep me */
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":false,"asset":"script.js"}}: minimizer

```
{"extractedComments":[]}
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
/*! @license MIT - keep me */
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","compress":{},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAAA;AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":[]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"regexp":"@license"},"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"regexp":"@license"},"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"regexp":"@license"},"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"regexp":"@license"},"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":"some"},"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":"some"},"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":"some"},"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":"some"},"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":false},"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":false},"asset":"script.js"}}: minimizer

```
{"extractedComments":[]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":false},"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":false},"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":[]}
```

## prints {"print":"jsMinify","format":{"comments":"all"},"minimizer":{"extractComments":false,"asset":"script.js"}}: code

```
/*! @license MIT - keep me */
// a line comment
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":"all"},"minimizer":{"extractComments":false,"asset":"script.js"}}: minimizer

```
{"extractedComments":[]}
```

## prints {"print":"jsMinify","format":{"comments":"all"},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
/*! @license MIT - keep me */
// a line comment
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":"all"},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAAA;;AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":[]}
```

## prints {"print":"jsMinify","format":{"comments":false},"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":false},"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","format":{"comments":false},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":false},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","output":{"comments":"all"},"minimizer":{"extractComments":false,"asset":"script.js"}}: code

```
/*! @license MIT - keep me */
// a line comment
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","output":{"comments":"all"},"minimizer":{"extractComments":false,"asset":"script.js"}}: minimizer

```
{"extractedComments":[]}
```

## prints {"print":"jsMinify","output":{"comments":"all"},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
/*! @license MIT - keep me */
// a line comment
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","output":{"comments":"all"},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAAA;;AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":[]}
```

## prints {"print":"jsMinify","compress":false,"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function e(){let l=[1,2,3].map(e=>e+1);if(l.length>0){console.log(l)}else{console.log("empty")}return l});
```

## prints {"print":"jsMinify","compress":false,"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","compress":false,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function e(){let l=[1,2,3].map(e=>e+1);if(l.length>0){console.log(l)}else{console.log("empty")}return l});
```

## prints {"print":"jsMinify","compress":false,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","outer","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,SAASC,IACb,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,GAC5C,GAAID,SAAc,EAAG,CAAEE,YAAYF,OAAc,CAAEE,YAAY,SAC/D,OAAOF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","mangle":false,"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(a,b){return a+b}sink(function(){let list=[1,2,3].map(value=>value+1);return list.length>0?console.log(list):console.log("empty"),list});
```

## prints {"print":"jsMinify","mangle":false,"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","mangle":false,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(a,b){return a+b}sink(function(){let list=[1,2,3].map(value=>value+1);return list.length>0?console.log(list):console.log("empty"),list});
```

## prints {"print":"jsMinify","mangle":false,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,KAAO,CAAC,EAAG,EAAG,OAAQC,OAAUA,MAAQ,UACxCD,YAAc,EAAKE,YAAYF,MAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","ecma":5,"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","ecma":5,"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","ecma":5,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","ecma":5,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","as":"script","minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","as":"script","minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","as":"script","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","as":"script","minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":true},"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":true},"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":true},"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{"condition":true},"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{},"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{},"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{},"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","minimizer":{"extractComments":{},"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","format":{"comments":true},"minimizer":{"extractComments":false,"asset":"script.js"}}: code

```
/*! @license MIT - keep me */
// a line comment
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":true},"minimizer":{"extractComments":false,"asset":"script.js"}}: minimizer

```
{"extractedComments":[]}
```

## prints {"print":"jsMinify","format":{"comments":true},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
/*! @license MIT - keep me */
// a line comment
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":true},"minimizer":{"extractComments":false,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAAA;;AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":[]}
```

## prints {"print":"jsMinify","compress":true,"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","compress":true,"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","compress":true,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","compress":true,"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","ecma":5,"compress":{"ecma":2020},"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","ecma":5,"compress":{"ecma":2020},"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","ecma":5,"compress":{"ecma":2020},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","ecma":5,"compress":{"ecma":2020},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","mangle":{"reserved":["value"]},"minimizer":{"extractComments":true,"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(value=>value+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","mangle":{"reserved":["value"]},"minimizer":{"extractComments":true,"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","mangle":{"reserved":["value"]},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(value=>value+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","mangle":{"reserved":["value"]},"minimizer":{"extractComments":true,"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,OAAUA,MAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","format":{"comments":{"fixture":"keepKept"}},"minimizer":{"extractComments":{"fixture":"extractLicense"},"asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":{"fixture":"keepKept"}},"minimizer":{"extractComments":{"fixture":"extractLicense"},"asset":"script.js"}}: minimizer

```
{"extractedComments":["/*! @license MIT - keep me */"]}
```

## prints {"print":"jsMinify","format":{"comments":{"fixture":"keepKept"}},"minimizer":{"extractComments":{"fixture":"extractLicense"},"sourceMap":"input.js.map","asset":"script.js"}}: code

```
"use strict";function unusedHelper(e,l){return e+l}sink(function(){let e=[1,2,3].map(e=>e+1);return e.length>0?console.log(e):console.log("empty"),e});
```

## prints {"print":"jsMinify","format":{"comments":{"fixture":"keepKept"}},"minimizer":{"extractComments":{"fixture":"extractLicense"},"sourceMap":"input.js.map","asset":"script.js"}}: minimizer

```
{"map":{"version":3,"file":"script.js","sources":["script.js"],"sourcesContent":["\n/*! @license MIT - keep me */\n// a line comment\n\"use strict\";\nfunction unusedHelper(a, b) { return a + b; }\nsink(function outer() {\n\tlet list = [1, 2, 3].map((value) => value + 1);\n\tif (list.length > 0) { console.log(list); } else { console.log(\"empty\"); }\n\treturn list;\n});\n"],"names":["unusedHelper","a","b","sink","list","value","console"],"mappings":"AAGA,aACA,SAASA,aAAaC,EAAGC,GAAK,OAAOD,EAAIC,EACzCC,KAAK,WACJ,IAAIC,EAAO,CAAC,EAAG,EAAG,OAAQC,GAAUA,EAAQ,UACxCD,SAAc,EAAKE,YAAYF,GAAgBE,YAAY,SACxDF"},"extractedComments":["/*! @license MIT - keep me */"]}
```
