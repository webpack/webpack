## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,24] =[25,26] string[27,33|28,32]="PASS" ;[33,34] var[35,38] name[39,44] =[45,46] string[47,49|48,48]="" ;[49,50] name[51,56] &&[57,59] ([61,62] function[62,70] ([71,72] )[72,73] {[74,75] name[78,85] .[85,86] name[86,89] ([89,90] string[90,97|91,96]="debug" ,[97,98] typeof[99,105] this[106,110] )[110,111] ;[111,112] }[114,115] )[115,116] ([116,117] )[117,118] ;[118,119] string[120,124|121,123]="on" &&[125,127] ([129,130] function[130,138] ([139,140] name[140,145] ,[145,146] name[147,153] )[153,154] {[155,156] name[159,166] .[166,167] name[167,170] ([170,171] name[171,176] ,[176,177] name[178,184] )[184,185] ;[185,186] }[188,189] )[189,190] ([190,191] num[191,192] ,[192,193] num[194,195] )[195,196] ;[196,197] num[198,199] ||[200,202] ([204,205] function[205,213] ([214,215] name[215,220] )[220,221] {[222,223] name[226,233] .[233,234] name[234,237] ([237,238] string[238,242|239,241]="or" ,[242,243] name[244,249] )[249,250] ;[250,251] }[253,254] )[254,255] ([255,256] name[256,261] )[261,262] ;[262,263] name[264,269] ||[270,272] ([274,275] function[275,283] ([284,285] )[285,286] {[287,288] name[291,298] .[298,299] name[299,302] ([302,303] string[303,310|304,309]="empty" )[310,311] ;[311,312] name[315,322] .[322,323] name[323,326] ([326,327] string[327,334|328,333]="twice" )[334,335] ;[335,336] }[338,339] )[339,340] ([340,341] )[341,342] ;[342,343] name[344,349] &&[350,352] name[353,360] .[360,361] name[361,364] ([364,365] name[365,370] )[370,371] ;[371,372] end=373
```

## parses: tree

```
Program[0,373] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="DEBUG"
      init: Literal[12,13] value=1 raw="1"
  body[1]: VariableDeclaration[15,34] kind="var"
    declarations: VariableDeclarator[19,33]
      id: Identifier[19,24] name="label"
      init: Literal[27,33] value="PASS" raw="\"PASS\""
  body[2]: VariableDeclaration[35,50] kind="var"
    declarations: VariableDeclarator[39,49]
      id: Identifier[39,44] name="empty"
      init: Literal[47,49] raw="\"\""
  body[3]: ExpressionStatement[51,119]
    expression: LogicalExpression[51,118] operator="&&"
      left: Identifier[51,56] name="DEBUG"
      right: CallExpression[61,118]
        callee: FunctionExpression[62,115]
          body: BlockStatement[74,115]
            body: ExpressionStatement[78,112]
              expression: CallExpression[78,111]
                callee: MemberExpression[78,89]
                  object: Identifier[78,85] name="console"
                  property: Identifier[86,89] name="log"
                arguments[0]: Literal[90,97] value="debug" raw="\"debug\""
                arguments[1]: UnaryExpression[99,110] prefix operator="typeof"
                  argument: ThisExpression[106,110]
  body[4]: ExpressionStatement[120,197]
    expression: LogicalExpression[120,196] operator="&&"
      left: Literal[120,124] value="on" raw="\"on\""
      right: CallExpression[129,196]
        callee: FunctionExpression[130,189]
          params[0]: Identifier[140,145] name="first"
          params[1]: Identifier[147,153] name="second"
          body: BlockStatement[155,189]
            body: ExpressionStatement[159,186]
              expression: CallExpression[159,185]
                callee: MemberExpression[159,170]
                  object: Identifier[159,166] name="console"
                  property: Identifier[167,170] name="log"
                arguments[0]: Identifier[171,176] name="first"
                arguments[1]: Identifier[178,184] name="second"
        arguments[0]: Literal[191,192] value=1 raw="1"
        arguments[1]: Literal[194,195] value=2 raw="2"
  body[5]: ExpressionStatement[198,263]
    expression: LogicalExpression[198,262] operator="||"
      left: Literal[198,199] value=0 raw="0"
      right: CallExpression[204,262]
        callee: FunctionExpression[205,254]
          params: Identifier[215,220] name="value"
          body: BlockStatement[222,254]
            body: ExpressionStatement[226,251]
              expression: CallExpression[226,250]
                callee: MemberExpression[226,237]
                  object: Identifier[226,233] name="console"
                  property: Identifier[234,237] name="log"
                arguments[0]: Literal[238,242] value="or" raw="\"or\""
                arguments[1]: Identifier[244,249] name="value"
        arguments: Identifier[256,261] name="label"
  body[6]: ExpressionStatement[264,343]
    expression: LogicalExpression[264,342] operator="||"
      left: Identifier[264,269] name="empty"
      right: CallExpression[274,342]
        callee: FunctionExpression[275,339]
          body: BlockStatement[287,339]
            body[0]: ExpressionStatement[291,312]
              expression: CallExpression[291,311]
                callee: MemberExpression[291,302]
                  object: Identifier[291,298] name="console"
                  property: Identifier[299,302] name="log"
                arguments: Literal[303,310] value="empty" raw="\"empty\""
            body[1]: ExpressionStatement[315,336]
              expression: CallExpression[315,335]
                callee: MemberExpression[315,326]
                  object: Identifier[315,322] name="console"
                  property: Identifier[323,326] name="log"
                arguments: Literal[327,334] value="twice" raw="\"twice\""
  body[7]: ExpressionStatement[344,372]
    expression: LogicalExpression[344,371] operator="&&"
      left: Identifier[344,349] name="label"
      right: CallExpression[353,371]
        callee: MemberExpression[353,364]
          object: Identifier[353,360] name="console"
          property: Identifier[361,364] name="log"
        arguments: Identifier[365,370] name="label"
```

## prints {"mode":"beautify"}: code

```
var DEBUG = 1;
var label = "PASS";
var empty = "";
DEBUG &&
  function () {
    console.log("debug", typeof this);
  }();
"on" &&
  function (first, second) {
    console.log(first, second);
  }(1, 2);
0 ||
  function (value) {
    console.log("or", value);
  }(label);
empty ||
  function () {
    console.log("empty");
    console.log("twice");
  }();
label && console.log(label);
```

## prints {"mode":"minify"}: code

```
var DEBUG=1;var label="PASS";var empty="";DEBUG&&function(){console.log("debug",typeof this)}();"on"&&function(first,second){console.log(first,second)}(1,2);0||function(value){console.log("or",value)}(label);empty||function(){console.log("empty");console.log("twice")}();label&&console.log(label);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
!function(){console.log("debug",typeof this)}(),console.log(1,2),console.log("or","PASS"),console.log("empty"),console.log("twice"),console.log("PASS");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var DEBUG=1,label="PASS",empty="";DEBUG&&function(){console.log("debug",typeof this)}(),console.log(1,2),console.log("or",label),empty||(console.log("empty"),console.log("twice")),label&&console.log(label);
```

## prints {"mode":"copy"}: code

```
var DEBUG = 1;
var label = "PASS";
var empty = "";
DEBUG &&
	(function () {
		console.log("debug", typeof this);
	})();
"on" &&
	(function (first, second) {
		console.log(first, second);
	})(1, 2);
0 ||
	(function (value) {
		console.log("or", value);
	})(label);
empty ||
	(function () {
		console.log("empty");
		console.log("twice");
	})();
label && console.log(label);

```
