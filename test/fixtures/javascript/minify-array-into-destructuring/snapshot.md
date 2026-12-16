## tokenizes: tokens

```
name[0,10] .[10,11] name[11,24] =[25,26] function[27,35] ([36,37] )[37,38] {[39,40] var[42,45] name[46,51] =[52,53] [[54,55] {[55,56] name[57,62] :[62,63] name[64,71] .[71,72] name[72,75] ([75,76] string[76,89|77,88]="initializer" )[89,90] }[91,92] ][92,93] ;[93,94] var[96,99] [[100,101] {[101,102] name[103,108] :[108,109] name[110,115] =[116,117] name[118,125] .[125,126] name[126,129] ([129,130] string[130,139|131,138]="default" )[139,140] }[141,142] ][142,143] =[144,145] name[146,151] ;[151,152] }[153,154] ;[154,155] name[156,166] .[166,167] name[167,181] =[182,183] function[184,192] ([193,194] )[194,195] {[196,197] var[199,202] name[203,208] =[209,210] [[211,212] {[212,213] name[214,219] :[219,220] num[221,222] }[223,224] ][224,225] ;[225,226] name[228,238] .[238,239] name[239,247] =[248,249] ([250,251] )[251,252] =>[253,255] name[256,261] ;[261,262] var[264,267] [[268,269] {[269,270] name[271,276] :[276,277] name[278,283] }[284,285] ][285,286] =[287,288] name[289,294] ;[294,295] return[297,303] name[304,309] ;[309,310] }[311,312] ;[312,313] name[314,324] .[324,325] name[325,342] =[343,344] function[345,353] ([354,355] )[355,356] {[357,358] try[360,363] {[364,365] var[368,371] name[372,377] =[378,379] [[380,381] null[381,385] ][385,386] ;[386,387] var[390,393] [[394,395] {[395,396] name[397,402] :[402,403] name[404,409] }[410,411] ][411,412] =[413,414] name[415,420] ;[420,421] }[423,424] catch[425,430] {[431,432] name[435,442] .[442,443] name[443,446] ([446,447] name[447,452] [[452,453] num[453,454] ][454,455] )[455,456] ;[456,457] }[459,460] }[461,462] ;[462,463] name[465,475] .[475,476] name[476,489] ([489,490] )[490,491] ;[491,492] name[493,500] .[500,501] name[501,504] ([504,505] name[505,515] .[515,516] name[516,530] ([530,531] )[531,532] ,[532,533] name[534,544] .[544,545] name[545,553] ([553,554] )[554,555] )[555,556] ;[556,557] name[558,568] .[568,569] name[569,586] ([586,587] )[587,588] ;[588,589] end=590
```

## parses: tree

```
Program[0,590] sourceType="module"
  body[0]: ExpressionStatement[0,155]
    expression: AssignmentExpression[0,154] operator="="
      left: MemberExpression[0,24]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,24] name="readArrayOnce"
      right: FunctionExpression[27,154]
        body: BlockStatement[39,154]
          body[0]: VariableDeclaration[42,94] kind="var"
            declarations: VariableDeclarator[46,93]
              id: Identifier[46,51] name="array"
              init: ArrayExpression[54,93]
                elements: ObjectExpression[55,92]
                  properties: Property[57,90] kind="init"
                    key: Identifier[57,62] name="value"
                    value: CallExpression[64,90]
                      callee: MemberExpression[64,75]
                        object: Identifier[64,71] name="console"
                        property: Identifier[72,75] name="log"
                      arguments: Literal[76,89] value="initializer" raw="\"initializer\""
          body[1]: VariableDeclaration[96,152] kind="var"
            declarations: VariableDeclarator[100,151]
              id: ArrayPattern[100,143]
                elements: ObjectPattern[101,142]
                  properties: Property[103,140] kind="init"
                    key: Identifier[103,108] name="value"
                    value: AssignmentPattern[110,140]
                      left: Identifier[110,115] name="array"
                      right: CallExpression[118,140]
                        callee: MemberExpression[118,129]
                          object: Identifier[118,125] name="console"
                          property: Identifier[126,129] name="log"
                        arguments: Literal[130,139] value="default" raw="\"default\""
              init: Identifier[146,151] name="array"
  body[1]: ExpressionStatement[156,313]
    expression: AssignmentExpression[156,312] operator="="
      left: MemberExpression[156,181]
        object: Identifier[156,166] name="globalThis"
        property: Identifier[167,181] name="readArrayTwice"
      right: FunctionExpression[184,312]
        body: BlockStatement[196,312]
          body[0]: VariableDeclaration[199,226] kind="var"
            declarations: VariableDeclarator[203,225]
              id: Identifier[203,208] name="array"
              init: ArrayExpression[211,225]
                elements: ObjectExpression[212,224]
                  properties: Property[214,222] kind="init"
                    key: Identifier[214,219] name="value"
                    value: Literal[221,222] value=8 raw="8"
          body[1]: ExpressionStatement[228,262]
            expression: AssignmentExpression[228,261] operator="="
              left: MemberExpression[228,247]
                object: Identifier[228,238] name="globalThis"
                property: Identifier[239,247] name="previous"
              right: ArrowFunctionExpression[250,261] expression
                body: Identifier[256,261] name="array"
          body[2]: VariableDeclaration[264,295] kind="var"
            declarations: VariableDeclarator[268,294]
              id: ArrayPattern[268,286]
                elements: ObjectPattern[269,285]
                  properties: Property[271,283] kind="init"
                    key: Identifier[271,276] name="value"
                    value: Identifier[278,283] name="array"
              init: Identifier[289,294] name="array"
          body[3]: ReturnStatement[297,310]
            argument: Identifier[304,309] name="array"
  body[2]: ExpressionStatement[314,463]
    expression: AssignmentExpression[314,462] operator="="
      left: MemberExpression[314,342]
        object: Identifier[314,324] name="globalThis"
        property: Identifier[325,342] name="readFailedPattern"
      right: FunctionExpression[345,462]
        body: BlockStatement[357,462]
          body: TryStatement[360,460]
            block: BlockStatement[364,424]
              body[0]: VariableDeclaration[368,387] kind="var"
                declarations: VariableDeclarator[372,386]
                  id: Identifier[372,377] name="array"
                  init: ArrayExpression[380,386]
                    elements: Literal[381,385] raw="null"
              body[1]: VariableDeclaration[390,421] kind="var"
                declarations: VariableDeclarator[394,420]
                  id: ArrayPattern[394,412]
                    elements: ObjectPattern[395,411]
                      properties: Property[397,409] kind="init"
                        key: Identifier[397,402] name="value"
                        value: Identifier[404,409] name="array"
                  init: Identifier[415,420] name="array"
            handler: CatchClause[425,460]
              body: BlockStatement[431,460]
                body: ExpressionStatement[435,457]
                  expression: CallExpression[435,456]
                    callee: MemberExpression[435,446]
                      object: Identifier[435,442] name="console"
                      property: Identifier[443,446] name="log"
                    arguments: MemberExpression[447,455] computed
                      object: Identifier[447,452] name="array"
                      property: Literal[453,454] value=0 raw="0"
  body[3]: ExpressionStatement[465,492]
    expression: CallExpression[465,491]
      callee: MemberExpression[465,489]
        object: Identifier[465,475] name="globalThis"
        property: Identifier[476,489] name="readArrayOnce"
  body[4]: ExpressionStatement[493,557]
    expression: CallExpression[493,556]
      callee: MemberExpression[493,504]
        object: Identifier[493,500] name="console"
        property: Identifier[501,504] name="log"
      arguments[0]: CallExpression[505,532]
        callee: MemberExpression[505,530]
          object: Identifier[505,515] name="globalThis"
          property: Identifier[516,530] name="readArrayTwice"
      arguments[1]: CallExpression[534,555]
        callee: MemberExpression[534,553]
          object: Identifier[534,544] name="globalThis"
          property: Identifier[545,553] name="previous"
  body[5]: ExpressionStatement[558,589]
    expression: CallExpression[558,588]
      callee: MemberExpression[558,586]
        object: Identifier[558,568] name="globalThis"
        property: Identifier[569,586] name="readFailedPattern"
```

## prints {"mode":"beautify"}: code

```
globalThis.readArrayOnce =
  function() {
    var array = [{ value: console.log("initializer") }];
    var [{ value: array = console.log("default") }] = array;
  };
globalThis.readArrayTwice =
  function() {
    var array = [{ value: 8 }];
    globalThis.previous = () => array;
    var [{ value: array }] = array;
    return array;
  };
globalThis.readFailedPattern =
  function() {
    try {
      var array = [null];
      var [{ value: array }] = array;
    } catch {
      console.log(array[0]);
    }
  };
globalThis.readArrayOnce();
console.log(globalThis.readArrayTwice(), globalThis.previous());
globalThis.readFailedPattern();
```

## prints {"mode":"minify"}: code

```
globalThis.readArrayOnce=function(){var array=[{value:console.log("initializer")}];var[{value:array=console.log("default")}]=array};globalThis.readArrayTwice=function(){var array=[{value:8}];globalThis.previous=()=>array;var[{value:array}]=array;return array};globalThis.readFailedPattern=function(){try{var array=[null];var[{value:array}]=array}catch{console.log(array[0])}};globalThis.readArrayOnce();console.log(globalThis.readArrayTwice(),globalThis.previous());globalThis.readFailedPattern();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
globalThis.readArrayOnce=function(){var[{value:array=console.log("default")}]=[{value:console.log("initializer")}]},globalThis.readArrayTwice=function(){var array=[{value:8}];globalThis.previous=()=>array;var[{value:array}]=array;return array},globalThis.readFailedPattern=function(){try{var array=[null],[{value:array}]=array}catch{console.log(array[0])}},globalThis.readArrayOnce(),console.log(globalThis.readArrayTwice(),globalThis.previous()),globalThis.readFailedPattern();
```

## prints {"mode":"copy"}: code

```
globalThis.readArrayOnce = function () {
	var array = [{ value: console.log("initializer") }];
	var [{ value: array = console.log("default") }] = array;
};
globalThis.readArrayTwice = function () {
	var array = [{ value: 8 }];
	globalThis.previous = () => array;
	var [{ value: array }] = array;
	return array;
};
globalThis.readFailedPattern = function () {
	try {
		var array = [null];
		var [{ value: array }] = array;
	} catch {
		console.log(array[0]);
	}
};

globalThis.readArrayOnce();
console.log(globalThis.readArrayTwice(), globalThis.previous());
globalThis.readFailedPattern();

```
