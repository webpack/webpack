## tokenizes: tokens

```
name[0,7] .[7,8] name[8,23] =[24,25] function[26,34] ([35,36] name[36,41] )[41,42] {[43,44] var[46,49] name[50,54] =[55,56] num[57,58] ;[58,59] name[61,65] ?[68,69] ([70,71] function[71,79] ([80,81] )[81,82] {[83,84] name[89,96] .[96,97] name[97,100] ([100,101] string[101,112|102,111]="kept-true" ,[112,113] name[114,119] )[119,120] ;[120,121] name[126,133] .[133,134] name[134,137] ([137,138] string[138,149|139,148]="tail-true" ,[149,150] name[151,156] )[156,157] ;[157,158] }[162,163] )[163,164] ([164,165] )[165,166] :[169,170] ([171,172] function[172,180] ([181,182] )[182,183] {[184,185] name[190,197] .[197,198] name[198,201] ([201,202] string[202,220|203,219]="unreachable-true" ,[220,221] name[222,227] )[227,228] ;[228,229] }[233,234] )[234,235] ([235,236] )[236,237] ;[237,238] }[239,240] ;[240,241] name[242,249] .[249,250] name[250,266] =[267,268] function[269,277] ([278,279] name[279,284] )[284,285] {[286,287] var[289,292] name[293,297] =[298,299] num[300,301] ;[301,302] name[304,308] ?[311,312] ([313,314] function[314,322] ([323,324] )[324,325] {[326,327] name[332,339] .[339,340] name[340,343] ([343,344] string[344,363|345,362]="unreachable-false" ,[363,364] name[365,370] )[370,371] ;[371,372] }[376,377] )[377,378] ([378,379] )[379,380] :[383,384] ([385,386] function[386,394] ([395,396] )[396,397] {[398,399] name[404,411] .[411,412] name[412,415] ([415,416] string[416,428|417,427]="kept-false" ,[428,429] name[430,435] )[435,436] ;[436,437] name[442,449] .[449,450] name[450,453] ([453,454] string[454,466|455,465]="tail-false" ,[466,467] name[468,473] )[473,474] ;[474,475] }[479,480] )[480,481] ([481,482] )[482,483] ;[483,484] }[485,486] ;[486,487] end=488
```

## parses: tree

```
Program[0,488] sourceType="module"
  body[0]: ExpressionStatement[0,241]
    expression: AssignmentExpression[0,240] operator="="
      left: MemberExpression[0,23]
        object: Identifier[0,7] name="console"
        property: Identifier[8,23] name="checkUnreadTrue"
      right: FunctionExpression[26,240]
        params: Identifier[36,41] name="value"
        body: BlockStatement[43,240]
          body[0]: VariableDeclaration[46,59] kind="var"
            declarations: VariableDeclarator[50,58]
              id: Identifier[50,54] name="flag"
              init: Literal[57,58] value=1 raw="1"
          body[1]: ExpressionStatement[61,238]
            expression: ConditionalExpression[61,237]
              test: Identifier[61,65] name="flag"
              consequent: CallExpression[70,166]
                callee: FunctionExpression[71,163]
                  body: BlockStatement[83,163]
                    body[0]: ExpressionStatement[89,121]
                      expression: CallExpression[89,120]
                        callee: MemberExpression[89,100]
                          object: Identifier[89,96] name="console"
                          property: Identifier[97,100] name="log"
                        arguments[0]: Literal[101,112] value="kept-true" raw="\"kept-true\""
                        arguments[1]: Identifier[114,119] name="value"
                    body[1]: ExpressionStatement[126,158]
                      expression: CallExpression[126,157]
                        callee: MemberExpression[126,137]
                          object: Identifier[126,133] name="console"
                          property: Identifier[134,137] name="log"
                        arguments[0]: Literal[138,149] value="tail-true" raw="\"tail-true\""
                        arguments[1]: Identifier[151,156] name="value"
              alternate: CallExpression[171,237]
                callee: FunctionExpression[172,234]
                  body: BlockStatement[184,234]
                    body: ExpressionStatement[190,229]
                      expression: CallExpression[190,228]
                        callee: MemberExpression[190,201]
                          object: Identifier[190,197] name="console"
                          property: Identifier[198,201] name="log"
                        arguments[0]: Literal[202,220] value="unreachable-true" raw="\"unreachable-true\""
                        arguments[1]: Identifier[222,227] name="value"
  body[1]: ExpressionStatement[242,487]
    expression: AssignmentExpression[242,486] operator="="
      left: MemberExpression[242,266]
        object: Identifier[242,249] name="console"
        property: Identifier[250,266] name="checkUnreadFalse"
      right: FunctionExpression[269,486]
        params: Identifier[279,284] name="value"
        body: BlockStatement[286,486]
          body[0]: VariableDeclaration[289,302] kind="var"
            declarations: VariableDeclarator[293,301]
              id: Identifier[293,297] name="flag"
              init: Literal[300,301] value=0 raw="0"
          body[1]: ExpressionStatement[304,484]
            expression: ConditionalExpression[304,483]
              test: Identifier[304,308] name="flag"
              consequent: CallExpression[313,380]
                callee: FunctionExpression[314,377]
                  body: BlockStatement[326,377]
                    body: ExpressionStatement[332,372]
                      expression: CallExpression[332,371]
                        callee: MemberExpression[332,343]
                          object: Identifier[332,339] name="console"
                          property: Identifier[340,343] name="log"
                        arguments[0]: Literal[344,363] value="unreachable-false" raw="\"unreachable-false\""
                        arguments[1]: Identifier[365,370] name="value"
              alternate: CallExpression[385,483]
                callee: FunctionExpression[386,480]
                  body: BlockStatement[398,480]
                    body[0]: ExpressionStatement[404,437]
                      expression: CallExpression[404,436]
                        callee: MemberExpression[404,415]
                          object: Identifier[404,411] name="console"
                          property: Identifier[412,415] name="log"
                        arguments[0]: Literal[416,428] value="kept-false" raw="\"kept-false\""
                        arguments[1]: Identifier[430,435] name="value"
                    body[1]: ExpressionStatement[442,475]
                      expression: CallExpression[442,474]
                        callee: MemberExpression[442,453]
                          object: Identifier[442,449] name="console"
                          property: Identifier[450,453] name="log"
                        arguments[0]: Literal[454,466] value="tail-false" raw="\"tail-false\""
                        arguments[1]: Identifier[468,473] name="value"
```

## prints {"mode":"beautify"}: code

```
console.checkUnreadTrue = function (value) {
  var flag = 1;
  flag ? function () {
    console.log("kept-true", value);
    console.log("tail-true", value);
  }() : function () {
    console.log("unreachable-true", value);
  }();
};
console.checkUnreadFalse = function (value) {
  var flag = 0;
  flag ? function () {
    console.log("unreachable-false", value);
  }() : function () {
    console.log("kept-false", value);
    console.log("tail-false", value);
  }();
};
```

## prints {"mode":"minify"}: code

```
console.checkUnreadTrue=function(value){var flag=1;flag?function(){console.log("kept-true",value);console.log("tail-true",value)}():function(){console.log("unreachable-true",value)}()};console.checkUnreadFalse=function(value){var flag=0;flag?function(){console.log("unreachable-false",value)}():function(){console.log("kept-false",value);console.log("tail-false",value)}()};
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
console.checkUnreadTrue=function(value){console.log("kept-true",value),console.log("tail-true",value)},console.checkUnreadFalse=function(value){console.log("kept-false",value),console.log("tail-false",value)};
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
console.checkUnreadTrue=function(e){console.log("kept-true",e),console.log("tail-true",e)},console.checkUnreadFalse=function(e){console.log("kept-false",e),console.log("tail-false",e)};
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
console.checkUnreadTrue=function(value){console.log("kept-true",value),console.log("tail-true",value)},console.checkUnreadFalse=function(value){console.log("kept-false",value),console.log("tail-false",value)};
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
console.checkUnreadTrue=function(e){console.log("kept-true",e),console.log("tail-true",e)},console.checkUnreadFalse=function(e){console.log("kept-false",e),console.log("tail-false",e)};
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
console.checkUnreadTrue=function(value){console.log("kept-true",value),console.log("tail-true",value)},console.checkUnreadFalse=function(value){console.log("kept-false",value),console.log("tail-false",value)};
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 console.checkUnreadTrue= <- 1:0 console
1:24 function( <- 1:26
1:33 value){ <- 1:36 value
1:40 console.log( <- 5:4 console
1:52 "kept-true", <- 5:16
1:64 value), <- 5:29 value
1:71 console.log( <- 6:4 console
1:83 "tail-true", <- 6:16
1:95 value)}, <- 6:29 value
1:103 console.checkUnreadFalse= <- 12:0 console
1:128 function( <- 12:27
1:137 value){ <- 12:37 value
1:144 console.log( <- 19:4 console
1:156 "kept-false", <- 19:16
1:169 value), <- 19:30 value
1:176 console.log( <- 20:4 console
1:188 "tail-false", <- 20:16
1:201 value)}; <- 20:30 value
```

## prints {"mode":"copy"}: code

```
console.checkUnreadTrue = function (value) {
	var flag = 1;
	flag
		? (function () {
				console.log("kept-true", value);
				console.log("tail-true", value);
			})()
		: (function () {
				console.log("unreachable-true", value);
			})();
};
console.checkUnreadFalse = function (value) {
	var flag = 0;
	flag
		? (function () {
				console.log("unreachable-false", value);
			})()
		: (function () {
				console.log("kept-false", value);
				console.log("tail-false", value);
			})();
};

```
