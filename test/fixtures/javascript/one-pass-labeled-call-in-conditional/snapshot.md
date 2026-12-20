## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] name[20,24] ,[24,25] name[26,30] )[30,31] {[32,33] if[35,37] ([38,39] name[39,43] )[43,44] {[45,46] name[49,54] :[54,55] {[56,57] ([61,62] function[62,70] ([71,72] )[72,73] {[74,75] name[80,83] name[84,89] =[90,91] name[92,96] .[96,97] name[97,102] ;[102,103] name[108,115] .[115,116] name[116,119] ([119,120] name[120,125] ,[125,126] name[127,132] )[132,133] ;[133,134] }[138,139] )[139,140] ([140,141] )[141,142] ;[142,143] }[146,147] }[149,150] else[151,155] name[156,163] .[163,164] name[164,167] ([167,168] string[168,175|169,174]="other" )[175,176] ;[176,177] }[178,179] name[180,190] ([190,191] true[191,195] ,[195,196] {[197,198] name[199,204] :[204,205] num[206,207] }[208,209] )[209,210] ;[210,211] name[212,222] ([222,223] false[223,228] ,[228,229] {[230,231] name[232,237] :[237,238] num[239,240] }[241,242] )[242,243] ;[243,244] function[245,253] name[254,263] ([263,264] name[264,268] ,[268,269] name[270,274] )[274,275] {[276,277] if[279,281] ([282,283] name[283,287] )[287,288] name[289,296] .[296,297] name[297,300] ([300,301] string[301,308|302,307]="other" )[308,309] ;[309,310] else[312,316] {[317,318] name[321,326] :[326,327] {[328,329] ([333,334] function[334,342] ([343,344] )[344,345] {[346,347] name[352,355] name[356,361] =[362,363] name[364,368] .[368,369] name[369,374] ;[374,375] name[380,387] .[387,388] name[388,391] ([391,392] name[392,397] ,[397,398] name[399,404] )[404,405] ;[405,406] }[410,411] )[411,412] ([412,413] )[413,414] ;[414,415] }[418,419] }[421,422] }[423,424] name[425,434] ([434,435] true[435,439] ,[439,440] {[441,442] name[443,448] :[448,449] num[450,451] }[452,453] )[453,454] ;[454,455] name[456,465] ([465,466] false[466,471] ,[471,472] {[473,474] name[475,480] :[480,481] num[482,483] }[484,485] )[485,486] ;[486,487] end=488
```

## parses: tree

```
Program[0,488] sourceType="module"
  body[0]: FunctionDeclaration[0,179]
    id: Identifier[9,19] name="consequent"
    params[0]: Identifier[20,24] name="flag"
    params[1]: Identifier[26,30] name="item"
    body: BlockStatement[32,179]
      body: IfStatement[35,177]
        test: Identifier[39,43] name="flag"
        consequent: BlockStatement[45,150]
          body: LabeledStatement[49,147]
            label: Identifier[49,54] name="label"
            body: BlockStatement[56,147]
              body: ExpressionStatement[61,143]
                expression: CallExpression[61,142]
                  callee: FunctionExpression[62,139]
                    body: BlockStatement[74,139]
                      body[0]: VariableDeclaration[80,103] kind="let"
                        declarations: VariableDeclarator[84,102]
                          id: Identifier[84,89] name="value"
                          init: MemberExpression[92,102]
                            object: Identifier[92,96] name="item"
                            property: Identifier[97,102] name="value"
                      body[1]: ExpressionStatement[108,134]
                        expression: CallExpression[108,133]
                          callee: MemberExpression[108,119]
                            object: Identifier[108,115] name="console"
                            property: Identifier[116,119] name="log"
                          arguments[0]: Identifier[120,125] name="value"
                          arguments[1]: Identifier[127,132] name="value"
        alternate: ExpressionStatement[156,177]
          expression: CallExpression[156,176]
            callee: MemberExpression[156,167]
              object: Identifier[156,163] name="console"
              property: Identifier[164,167] name="log"
            arguments: Literal[168,175] value="other" raw="\"other\""
  body[1]: ExpressionStatement[180,211]
    expression: CallExpression[180,210]
      callee: Identifier[180,190] name="consequent"
      arguments[0]: Literal[191,195] value=true raw="true"
      arguments[1]: ObjectExpression[197,209]
        properties: Property[199,207] kind="init"
          key: Identifier[199,204] name="value"
          value: Literal[206,207] value=1 raw="1"
  body[2]: ExpressionStatement[212,244]
    expression: CallExpression[212,243]
      callee: Identifier[212,222] name="consequent"
      arguments[0]: Literal[223,228] value=false raw="false"
      arguments[1]: ObjectExpression[230,242]
        properties: Property[232,240] kind="init"
          key: Identifier[232,237] name="value"
          value: Literal[239,240] value=2 raw="2"
  body[3]: FunctionDeclaration[245,424]
    id: Identifier[254,263] name="alternate"
    params[0]: Identifier[264,268] name="flag"
    params[1]: Identifier[270,274] name="item"
    body: BlockStatement[276,424]
      body: IfStatement[279,422]
        test: Identifier[283,287] name="flag"
        consequent: ExpressionStatement[289,310]
          expression: CallExpression[289,309]
            callee: MemberExpression[289,300]
              object: Identifier[289,296] name="console"
              property: Identifier[297,300] name="log"
            arguments: Literal[301,308] value="other" raw="\"other\""
        alternate: BlockStatement[317,422]
          body: LabeledStatement[321,419]
            label: Identifier[321,326] name="label"
            body: BlockStatement[328,419]
              body: ExpressionStatement[333,415]
                expression: CallExpression[333,414]
                  callee: FunctionExpression[334,411]
                    body: BlockStatement[346,411]
                      body[0]: VariableDeclaration[352,375] kind="let"
                        declarations: VariableDeclarator[356,374]
                          id: Identifier[356,361] name="value"
                          init: MemberExpression[364,374]
                            object: Identifier[364,368] name="item"
                            property: Identifier[369,374] name="value"
                      body[1]: ExpressionStatement[380,406]
                        expression: CallExpression[380,405]
                          callee: MemberExpression[380,391]
                            object: Identifier[380,387] name="console"
                            property: Identifier[388,391] name="log"
                          arguments[0]: Identifier[392,397] name="value"
                          arguments[1]: Identifier[399,404] name="value"
  body[4]: ExpressionStatement[425,455]
    expression: CallExpression[425,454]
      callee: Identifier[425,434] name="alternate"
      arguments[0]: Literal[435,439] value=true raw="true"
      arguments[1]: ObjectExpression[441,453]
        properties: Property[443,451] kind="init"
          key: Identifier[443,448] name="value"
          value: Literal[450,451] value=3 raw="3"
  body[5]: ExpressionStatement[456,487]
    expression: CallExpression[456,486]
      callee: Identifier[456,465] name="alternate"
      arguments[0]: Literal[466,471] value=false raw="false"
      arguments[1]: ObjectExpression[473,485]
        properties: Property[475,483] kind="init"
          key: Identifier[475,480] name="value"
          value: Literal[482,483] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function consequent(flag, item) {
  if (flag) {
    label: {
      (
        function () {
          let value = item.value;
          console.log(value, value);
        }
      )();
    }
  } else console.log("other");
}
consequent(true, { value: 1 });
consequent(false, { value: 2 });
function alternate(flag, item) {
  if (flag) console.log("other"); else {
    label: {
      (
        function () {
          let value = item.value;
          console.log(value, value);
        }
      )();
    }
  }
}
alternate(true, { value: 3 });
alternate(false, { value: 4 });
```

## prints {"mode":"minify"}: code

```
function consequent(flag,item){if(flag){label:{(function(){let value=item.value;console.log(value,value)})()}}else console.log("other")}consequent(true,{value:1});consequent(false,{value:2});function alternate(flag,item){if(flag)console.log("other");else{label:{(function(){let value=item.value;console.log(value,value)})()}}}alternate(true,{value:3});alternate(false,{value:4});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function consequent(flag,item){if(flag){let value=item.value;console.log(value,value)}else console.log("other")}consequent(!0,{value:1}),consequent(!1,{value:2});function alternate(flag,item){if(flag)console.log("other");else{let value=item.value;console.log(value,value)}}alternate(!0,{value:3}),alternate(!1,{value:4});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function consequent(e,l){if(e){let e=l.value;console.log(e,e)}else console.log("other")}consequent(!0,{value:1}),consequent(!1,{value:2});function alternate(e,l){if(e)console.log("other");else{let e=l.value;console.log(e,e)}}alternate(!0,{value:3}),alternate(!1,{value:4});
```

## prints {"mode":"copy"}: code

```
function consequent(flag, item) {
	if (flag) {
		label: {
			(function () {
				let value = item.value;
				console.log(value, value);
			})();
		}
	} else console.log("other");
}
consequent(true, { value: 1 });
consequent(false, { value: 2 });
function alternate(flag, item) {
	if (flag) console.log("other");
	else {
		label: {
			(function () {
				let value = item.value;
				console.log(value, value);
			})();
		}
	}
}
alternate(true, { value: 3 });
alternate(false, { value: 4 });

```
