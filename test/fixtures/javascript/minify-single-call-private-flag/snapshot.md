## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] false[32,37] ;[37,38] function[40,48] name[49,59] ([59,60] )[60,61] {[62,63] if[66,68] ([69,70] name[70,75] )[75,76] return[77,83] ;[83,84] name[87,92] =[93,94] true[95,99] ;[99,100] }[102,103] name[105,115] ([115,116] )[116,117] ;[117,118] name[120,127] .[127,128] name[128,131] ([131,132] string[132,139|133,138]="named" )[139,140] ;[140,141] }[142,143] function[145,153] name[154,163] ([163,164] )[164,165] {[166,167] var[169,172] name[173,179] =[180,181] !/~[182,183] num[183,184] ;[184,185] !/~[187,188] function[188,196] ([197,198] )[198,199] {[200,201] if[204,206] ([207,208] !/~[208,209] name[209,215] )[215,216] name[217,223] =[224,225] !/~[226,227] num[227,228] ;[228,229] }[231,232] ([232,233] )[233,234] ;[234,235] name[237,244] .[244,245] name[245,248] ([248,249] string[249,260|250,259]="immediate" )[260,261] ;[261,262] }[263,264] function[266,274] name[275,283] ([283,284] )[284,285] {[286,287] var[289,292] name[293,305] =[306,307] false[308,313] ;[313,314] function[316,324] name[325,328] ([328,329] )[329,330] {[331,332] if[335,337] ([338,339] name[339,351] )[351,352] return[353,359] ;[359,360] name[363,375] =[376,377] true[378,382] ;[382,383] }[385,386] name[388,391] ([391,392] )[392,393] ;[393,394] name[396,403] .[403,404] name[404,407] ([407,408] name[408,420] )[420,421] ;[421,422] }[423,424] name[426,431] ([431,432] )[432,433] ;[433,434] name[435,444] ([444,445] )[445,446] ;[446,447] name[448,456] ([456,457] )[457,458] ;[458,459] end=460
```

## parses: tree

```
Program[0,460] sourceType="module"
  body[0]: FunctionDeclaration[0,143]
    id: Identifier[9,14] name="named"
    body: BlockStatement[17,143]
      body[0]: VariableDeclaration[20,38] kind="var"
        declarations: VariableDeclarator[24,37]
          id: Identifier[24,29] name="first"
          init: Literal[32,37] value=false raw="false"
      body[1]: FunctionDeclaration[40,103]
        id: Identifier[49,59] name="initialize"
        body: BlockStatement[62,103]
          body[0]: IfStatement[66,84]
            test: Identifier[70,75] name="first"
            consequent: ReturnStatement[77,84]
          body[1]: ExpressionStatement[87,100]
            expression: AssignmentExpression[87,99] operator="="
              left: Identifier[87,92] name="first"
              right: Literal[95,99] value=true raw="true"
      body[2]: ExpressionStatement[105,118]
        expression: CallExpression[105,117]
          callee: Identifier[105,115] name="initialize"
      body[3]: ExpressionStatement[120,141]
        expression: CallExpression[120,140]
          callee: MemberExpression[120,131]
            object: Identifier[120,127] name="console"
            property: Identifier[128,131] name="log"
          arguments: Literal[132,139] value="named" raw="\"named\""
  body[1]: FunctionDeclaration[145,264]
    id: Identifier[154,163] name="immediate"
    body: BlockStatement[166,264]
      body[0]: VariableDeclaration[169,185] kind="var"
        declarations: VariableDeclarator[173,184]
          id: Identifier[173,179] name="second"
          init: UnaryExpression[182,184] prefix operator="!"
            argument: Literal[183,184] value=1 raw="1"
      body[1]: ExpressionStatement[187,235]
        expression: UnaryExpression[187,234] prefix operator="!"
          argument: CallExpression[188,234]
            callee: FunctionExpression[188,232]
              body: BlockStatement[200,232]
                body: IfStatement[204,229]
                  test: UnaryExpression[208,215] prefix operator="!"
                    argument: Identifier[209,215] name="second"
                  consequent: ExpressionStatement[217,229]
                    expression: AssignmentExpression[217,228] operator="="
                      left: Identifier[217,223] name="second"
                      right: UnaryExpression[226,228] prefix operator="!"
                        argument: Literal[227,228] value=0 raw="0"
      body[2]: ExpressionStatement[237,262]
        expression: CallExpression[237,261]
          callee: MemberExpression[237,248]
            object: Identifier[237,244] name="console"
            property: Identifier[245,248] name="log"
          arguments: Literal[249,260] value="immediate" raw="\"immediate\""
  body[2]: FunctionDeclaration[266,424]
    id: Identifier[275,283] name="observed"
    body: BlockStatement[286,424]
      body[0]: VariableDeclaration[289,314] kind="var"
        declarations: VariableDeclarator[293,313]
          id: Identifier[293,305] name="observedFlag"
          init: Literal[308,313] value=false raw="false"
      body[1]: FunctionDeclaration[316,386]
        id: Identifier[325,328] name="set"
        body: BlockStatement[331,386]
          body[0]: IfStatement[335,360]
            test: Identifier[339,351] name="observedFlag"
            consequent: ReturnStatement[353,360]
          body[1]: ExpressionStatement[363,383]
            expression: AssignmentExpression[363,382] operator="="
              left: Identifier[363,375] name="observedFlag"
              right: Literal[378,382] value=true raw="true"
      body[2]: ExpressionStatement[388,394]
        expression: CallExpression[388,393]
          callee: Identifier[388,391] name="set"
      body[3]: ExpressionStatement[396,422]
        expression: CallExpression[396,421]
          callee: MemberExpression[396,407]
            object: Identifier[396,403] name="console"
            property: Identifier[404,407] name="log"
          arguments: Identifier[408,420] name="observedFlag"
  body[3]: ExpressionStatement[426,434]
    expression: CallExpression[426,433]
      callee: Identifier[426,431] name="named"
  body[4]: ExpressionStatement[435,447]
    expression: CallExpression[435,446]
      callee: Identifier[435,444] name="immediate"
  body[5]: ExpressionStatement[448,459]
    expression: CallExpression[448,458]
      callee: Identifier[448,456] name="observed"
```

## prints {"mode":"beautify"}: code

```
function named() {
  var first = false;
  function initialize() {
    if (first) return;
    first = true;
  }
  initialize();
  console.log("named");
}

function immediate() {
  var second = !1;
  !function () {
    if (!second) second = !0;
  }();
  console.log("immediate");
}

function observed() {
  var observedFlag = false;
  function set() {
    if (observedFlag) return;
    observedFlag = true;
  }
  set();
  console.log(observedFlag);
}

named();
immediate();
observed();
```

## prints {"mode":"minify"}: code

```
function named(){var first=false;function initialize(){if(first)return;first=true}initialize();console.log("named")}function immediate(){var second=!1;!function(){if(!second)second=!0}();console.log("immediate")}function observed(){var observedFlag=false;function set(){if(observedFlag)return;observedFlag=true}set();console.log(observedFlag)}named();immediate();observed();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function named(){console.log("named")}function immediate(){console.log("immediate")}function observed(){var observedFlag=!1;observedFlag||(observedFlag=!0),console.log(observedFlag)}named(),immediate(),observed();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function named(){console.log("named")}function immediate(){console.log("immediate")}function observed(){var e=!1;e||(e=!0),console.log(e)}named(),immediate(),observed();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("named"),console.log("immediate"),function(){var observedFlag=!1;observedFlag||(observedFlag=!0),console.log(observedFlag)}();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log("named"),console.log("immediate"),function(){var e=!1;e||(e=!0),console.log(e)}();
```

## prints {"mode":"copy"}: code

```
function named() {
	var first = false;
	function initialize() {
		if (first) return;
		first = true;
	}
	initialize();
	console.log("named");
}

function immediate() {
	var second = !1;
	!function () {
		if (!second) second = !0;
	}();
	console.log("immediate");
}

function observed() {
	var observedFlag = false;
	function set() {
		if (observedFlag) return;
		observedFlag = true;
	}
	set();
	console.log(observedFlag);
}

named();
immediate();
observed();

```
