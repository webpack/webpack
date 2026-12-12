## tokenizes: tokens

```
comment[0,67|2,67|0,2]// function[68,76] name[77,84] ([84,85] )[85,86] {[87,88] return[90,96] name[97,106] .[106,107] name[107,113] ;[113,114] }[115,116] name[117,124] ([124,125] num[125,126] ,[126,127] num[128,129] )[129,130] ;[130,131] ([132,133] function[133,141] ([142,143] )[143,144] {[145,146] var[148,151] name[152,158] =[159,160] name[161,170] .[170,171] name[171,177] ;[177,178] }[179,180] )[180,181] ([181,182] num[182,183] )[183,184] ;[184,185] name[186,193] .[193,194] name[194,197] ([197,198] ([200,201] function[201,209] ([210,211] )[211,212] {[213,214] return[217,223] ([224,225] function[225,233] ([234,235] )[235,236] {[237,238] return[242,248] name[249,258] .[258,259] name[259,265] ;[265,266] }[269,270] )[270,271] ([271,272] num[272,273] ,[273,274] num[275,276] ,[276,277] num[278,279] )[279,280] ;[280,281] }[283,284] )[284,285] ([285,286] )[286,287] )[288,289] ;[289,290] function[291,299] name[300,309] ([309,310] )[310,311] {[312,313] var[315,318] name[319,325] =[326,327] name[328,337] .[337,338] name[338,344] ;[344,345] name[347,353] .[353,354] name[354,368] ([368,369] name[369,378] ,[378,379] string[380,388|381,387]="length" ,[388,389] {[390,391] name[394,397] :[397,398] function[399,407] ([408,409] )[409,410] {[411,412] name[416,423] .[423,424] name[424,427] ([427,428] string[428,436|429,435]="getter" )[436,437] ;[437,438] return[442,448] num[449,450] ;[450,451] }[454,455] }[457,458] )[458,459] ;[459,460] return[462,468] name[469,478] .[478,479] name[479,485] ;[485,486] }[487,488] name[489,496] .[496,497] name[497,500] ([500,501] name[501,510] ([510,511] num[511,512] )[512,513] )[513,514] ;[514,515] function[516,524] name[525,532] ([532,533] )[533,534] {[535,536] var[538,541] name[542,548] =[549,550] name[551,560] .[560,561] name[561,567] ;[567,568] delete[570,576] name[577,586] .[586,587] name[587,593] ;[593,594] return[596,602] name[603,612] .[612,613] name[613,619] ;[619,620] }[621,622] name[623,630] .[630,631] name[631,634] ([634,635] name[635,642] ([642,643] num[643,644] )[644,645] )[645,646] ;[646,647] function[648,656] name[657,665] ([665,666] )[666,667] {[668,669] var[671,674] name[675,681] =[682,683] name[684,693] .[693,694] name[694,700] ;[700,701] [[703,704] name[704,713] .[713,714] name[714,720] ][720,721] =[722,723] [[724,725] num[725,726] ][726,727] ;[727,728] return[730,736] name[737,746] .[746,747] name[747,753] ;[753,754] }[755,756] name[757,764] .[764,765] name[765,768] ([768,769] name[769,777] ([777,778] num[778,779] )[779,780] )[780,781] ;[781,782] function[783,791] name[792,801] ([801,802] )[802,803] {[804,805] var[807,810] name[811,817] =[818,819] name[820,829] .[829,830] name[830,836] ;[836,837] return[839,845] name[846,850] ([850,851] string[851,869|852,868]="arguments.length" )[869,870] ;[870,871] }[872,873] name[874,881] .[881,882] name[882,885] ([885,886] name[886,895] ([895,896] num[896,897] ,[897,898] num[899,900] )[900,901] )[901,902] ;[902,903] function[904,912] name[913,918] ([918,919] )[919,920] {[921,922] var[924,927] name[928,932] =[933,934] function[935,943] ([944,945] )[945,946] {[947,948] return[951,957] name[958,967] .[967,968] name[968,974] ;[974,975] }[977,978] ;[978,979] var[981,984] name[985,990] =[991,992] ([993,994] ([994,995] )[995,996] =>[997,999] name[1000,1009] .[1009,1010] name[1010,1016] )[1016,1017] ([1017,1018] )[1018,1019] ;[1019,1020] return[1022,1028] name[1029,1034] +/-[1035,1036] name[1037,1041] ([1041,1042] num[1042,1043] )[1043,1044] ;[1044,1045] }[1046,1047] name[1048,1055] .[1055,1056] name[1056,1059] ([1059,1060] name[1060,1065] ([1065,1066] num[1066,1067] ,[1067,1068] num[1069,1070] )[1070,1071] )[1071,1072] ;[1072,1073] end=1074
```

## parses: tree

```
Program[0,1074] sourceType="module"
  body[0]: FunctionDeclaration[68,116]
    id: Identifier[77,84] name="counted"
    body: BlockStatement[87,116]
      body: ReturnStatement[90,114]
        argument: MemberExpression[97,113]
          object: Identifier[97,106] name="arguments"
          property: Identifier[107,113] name="length"
  body[1]: ExpressionStatement[117,131]
    expression: CallExpression[117,130]
      callee: Identifier[117,124] name="counted"
      arguments[0]: Literal[125,126] value=1 raw="1"
      arguments[1]: Literal[128,129] value=2 raw="2"
  body[2]: ExpressionStatement[132,185]
    expression: CallExpression[132,184]
      callee: FunctionExpression[133,180]
        body: BlockStatement[145,180]
          body: VariableDeclaration[148,178] kind="var"
            declarations: VariableDeclarator[152,177]
              id: Identifier[152,158] name="unused"
              init: MemberExpression[161,177]
                object: Identifier[161,170] name="arguments"
                property: Identifier[171,177] name="length"
      arguments: Literal[182,183] value=1 raw="1"
  body[3]: ExpressionStatement[186,290]
    expression: CallExpression[186,289]
      callee: MemberExpression[186,197]
        object: Identifier[186,193] name="console"
        property: Identifier[194,197] name="log"
      arguments: CallExpression[200,287]
        callee: FunctionExpression[201,284]
          body: BlockStatement[213,284]
            body: ReturnStatement[217,281]
              argument: CallExpression[224,280]
                callee: FunctionExpression[225,270]
                  body: BlockStatement[237,270]
                    body: ReturnStatement[242,266]
                      argument: MemberExpression[249,265]
                        object: Identifier[249,258] name="arguments"
                        property: Identifier[259,265] name="length"
                arguments[0]: Literal[272,273] value=1 raw="1"
                arguments[1]: Literal[275,276] value=2 raw="2"
                arguments[2]: Literal[278,279] value=3 raw="3"
  body[4]: FunctionDeclaration[291,488]
    id: Identifier[300,309] name="redefined"
    body: BlockStatement[312,488]
      body[0]: VariableDeclaration[315,345] kind="var"
        declarations: VariableDeclarator[319,344]
          id: Identifier[319,325] name="before"
          init: MemberExpression[328,344]
            object: Identifier[328,337] name="arguments"
            property: Identifier[338,344] name="length"
      body[1]: ExpressionStatement[347,460]
        expression: CallExpression[347,459]
          callee: MemberExpression[347,368]
            object: Identifier[347,353] name="Object"
            property: Identifier[354,368] name="defineProperty"
          arguments[0]: Identifier[369,378] name="arguments"
          arguments[1]: Literal[380,388] value="length" raw="\"length\""
          arguments[2]: ObjectExpression[390,458]
            properties: Property[394,455] kind="init"
              key: Identifier[394,397] name="get"
              value: FunctionExpression[399,455]
                body: BlockStatement[411,455]
                  body[0]: ExpressionStatement[416,438]
                    expression: CallExpression[416,437]
                      callee: MemberExpression[416,427]
                        object: Identifier[416,423] name="console"
                        property: Identifier[424,427] name="log"
                      arguments: Literal[428,436] value="getter" raw="\"getter\""
                  body[1]: ReturnStatement[442,451]
                    argument: Literal[449,450] value=9 raw="9"
      body[2]: ReturnStatement[462,486]
        argument: MemberExpression[469,485]
          object: Identifier[469,478] name="arguments"
          property: Identifier[479,485] name="length"
  body[5]: ExpressionStatement[489,515]
    expression: CallExpression[489,514]
      callee: MemberExpression[489,500]
        object: Identifier[489,496] name="console"
        property: Identifier[497,500] name="log"
      arguments: CallExpression[501,513]
        callee: Identifier[501,510] name="redefined"
        arguments: Literal[511,512] value=1 raw="1"
  body[6]: FunctionDeclaration[516,622]
    id: Identifier[525,532] name="deleted"
    body: BlockStatement[535,622]
      body[0]: VariableDeclaration[538,568] kind="var"
        declarations: VariableDeclarator[542,567]
          id: Identifier[542,548] name="before"
          init: MemberExpression[551,567]
            object: Identifier[551,560] name="arguments"
            property: Identifier[561,567] name="length"
      body[1]: ExpressionStatement[570,594]
        expression: UnaryExpression[570,593] prefix operator="delete"
          argument: MemberExpression[577,593]
            object: Identifier[577,586] name="arguments"
            property: Identifier[587,593] name="length"
      body[2]: ReturnStatement[596,620]
        argument: MemberExpression[603,619]
          object: Identifier[603,612] name="arguments"
          property: Identifier[613,619] name="length"
  body[7]: ExpressionStatement[623,647]
    expression: CallExpression[623,646]
      callee: MemberExpression[623,634]
        object: Identifier[623,630] name="console"
        property: Identifier[631,634] name="log"
      arguments: CallExpression[635,645]
        callee: Identifier[635,642] name="deleted"
        arguments: Literal[643,644] value=1 raw="1"
  body[8]: FunctionDeclaration[648,756]
    id: Identifier[657,665] name="assigned"
    body: BlockStatement[668,756]
      body[0]: VariableDeclaration[671,701] kind="var"
        declarations: VariableDeclarator[675,700]
          id: Identifier[675,681] name="before"
          init: MemberExpression[684,700]
            object: Identifier[684,693] name="arguments"
            property: Identifier[694,700] name="length"
      body[1]: ExpressionStatement[703,728]
        expression: AssignmentExpression[703,727] operator="="
          left: ArrayPattern[703,721]
            elements: MemberExpression[704,720]
              object: Identifier[704,713] name="arguments"
              property: Identifier[714,720] name="length"
          right: ArrayExpression[724,727]
            elements: Literal[725,726] value=5 raw="5"
      body[2]: ReturnStatement[730,754]
        argument: MemberExpression[737,753]
          object: Identifier[737,746] name="arguments"
          property: Identifier[747,753] name="length"
  body[9]: ExpressionStatement[757,782]
    expression: CallExpression[757,781]
      callee: MemberExpression[757,768]
        object: Identifier[757,764] name="console"
        property: Identifier[765,768] name="log"
      arguments: CallExpression[769,780]
        callee: Identifier[769,777] name="assigned"
        arguments: Literal[778,779] value=1 raw="1"
  body[10]: FunctionDeclaration[783,873]
    id: Identifier[792,801] name="evaluated"
    body: BlockStatement[804,873]
      body[0]: VariableDeclaration[807,837] kind="var"
        declarations: VariableDeclarator[811,836]
          id: Identifier[811,817] name="before"
          init: MemberExpression[820,836]
            object: Identifier[820,829] name="arguments"
            property: Identifier[830,836] name="length"
      body[1]: ReturnStatement[839,871]
        argument: CallExpression[846,870]
          callee: Identifier[846,850] name="eval"
          arguments: Literal[851,869] value="arguments.length" raw="\"arguments.length\""
  body[11]: ExpressionStatement[874,903]
    expression: CallExpression[874,902]
      callee: MemberExpression[874,885]
        object: Identifier[874,881] name="console"
        property: Identifier[882,885] name="log"
      arguments: CallExpression[886,901]
        callee: Identifier[886,895] name="evaluated"
        arguments[0]: Literal[896,897] value=1 raw="1"
        arguments[1]: Literal[899,900] value=2 raw="2"
  body[12]: FunctionDeclaration[904,1047]
    id: Identifier[913,918] name="arrow"
    body: BlockStatement[921,1047]
      body[0]: VariableDeclaration[924,979] kind="var"
        declarations: VariableDeclarator[928,978]
          id: Identifier[928,932] name="read"
          init: FunctionExpression[935,978]
            body: BlockStatement[947,978]
              body: ReturnStatement[951,975]
                argument: MemberExpression[958,974]
                  object: Identifier[958,967] name="arguments"
                  property: Identifier[968,974] name="length"
      body[1]: VariableDeclaration[981,1020] kind="var"
        declarations: VariableDeclarator[985,1019]
          id: Identifier[985,990] name="outer"
          init: CallExpression[993,1019]
            callee: ArrowFunctionExpression[994,1016] expression
              body: MemberExpression[1000,1016]
                object: Identifier[1000,1009] name="arguments"
                property: Identifier[1010,1016] name="length"
      body[2]: ReturnStatement[1022,1045]
        argument: BinaryExpression[1029,1044] operator="+"
          left: Identifier[1029,1034] name="outer"
          right: CallExpression[1037,1044]
            callee: Identifier[1037,1041] name="read"
            arguments: Literal[1042,1043] value=1 raw="1"
  body[13]: ExpressionStatement[1048,1073]
    expression: CallExpression[1048,1072]
      callee: MemberExpression[1048,1059]
        object: Identifier[1048,1055] name="console"
        property: Identifier[1056,1059] name="log"
      arguments: CallExpression[1060,1071]
        callee: Identifier[1060,1065] name="arrow"
        arguments[0]: Literal[1066,1067] value=1 raw="1"
        arguments[1]: Literal[1069,1070] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function counted() {
  return arguments.length;
}
counted(1, 2);
(
  function() {
    var unused = arguments.length;
  }
)(1);
console.log(
  function() {
    return function() {
      return arguments.length;
    }(1, 2, 3);
  }()
);
function redefined() {
  var before = arguments.length;
  Object.defineProperty(
    arguments,
    "length",
    {
      get: function() {
        console.log("getter");
        return 9;
      }
    }
  );
  return arguments.length;
}
console.log(redefined(1));
function deleted() {
  var before = arguments.length;
  delete arguments.length;
  return arguments.length;
}
console.log(deleted(1));
function assigned() {
  var before = arguments.length;
  [arguments.length] = [5];
  return arguments.length;
}
console.log(assigned(1));
function evaluated() {
  var before = arguments.length;
  return eval("arguments.length");
}
console.log(evaluated(1, 2));
function arrow() {
  var read =
    function() {
      return arguments.length;
    };
  var outer = (() => arguments.length)();
  return outer + read(1);
}
console.log(arrow(1, 2));
```

## prints {"mode":"minify"}: code

```
function counted(){return arguments.length}counted(1,2);(function(){var unused=arguments.length})(1);console.log(function(){return function(){return arguments.length}(1,2,3)}());function redefined(){var before=arguments.length;Object.defineProperty(arguments,"length",{get:function(){console.log("getter");return 9}});return arguments.length}console.log(redefined(1));function deleted(){var before=arguments.length;delete arguments.length;return arguments.length}console.log(deleted(1));function assigned(){var before=arguments.length;[arguments.length]=[5];return arguments.length}console.log(assigned(1));function evaluated(){var before=arguments.length;return eval("arguments.length")}console.log(evaluated(1,2));function arrow(){var read=function(){return arguments.length};var outer=(()=>arguments.length)();return outer+read(1)}console.log(arrow(1,2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function counted(){return arguments.length}counted(1,2),console.log(function(){return arguments.length}(1,2,3));function redefined(){return arguments.length,Object.defineProperty(arguments,"length",{get:function(){return console.log("getter"),9}}),arguments.length}console.log(redefined(1));function deleted(){return arguments.length,delete arguments.length,arguments.length}console.log(deleted(1));function assigned(){return arguments.length,[arguments.length]=[5],arguments.length}console.log(assigned(1));function evaluated(){var before=arguments.length;return eval("arguments.length")}console.log(evaluated(1,2));function arrow(){return arguments.length+function(){return arguments.length}(1)}console.log(arrow(1,2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function counted(){return arguments.length}counted(1,2),console.log(function(){return arguments.length}(1,2,3));function redefined(){return arguments.length,Object.defineProperty(arguments,"length",{get:function(){return console.log("getter"),9}}),arguments.length}console.log(redefined(1));function deleted(){return arguments.length,delete arguments.length,arguments.length}console.log(deleted(1));function assigned(){return arguments.length,[arguments.length]=[5],arguments.length}console.log(assigned(1));function evaluated(){var before=arguments.length;return eval("arguments.length")}console.log(evaluated(1,2));function arrow(){return arguments.length+function(){return arguments.length}(1)}console.log(arrow(1,2));
```

## prints {"mode":"copy"}: code

```
// A function's own `arguments.length` reads its own data property.
function counted() {
	return arguments.length;
}
counted(1, 2);
(function () {
	var unused = arguments.length;
})(1);
console.log(
	(function () {
		return (function () {
			return arguments.length;
		})(1, 2, 3);
	})()
);
function redefined() {
	var before = arguments.length;
	Object.defineProperty(arguments, "length", {
		get: function () {
			console.log("getter");
			return 9;
		}
	});
	return arguments.length;
}
console.log(redefined(1));
function deleted() {
	var before = arguments.length;
	delete arguments.length;
	return arguments.length;
}
console.log(deleted(1));
function assigned() {
	var before = arguments.length;
	[arguments.length] = [5];
	return arguments.length;
}
console.log(assigned(1));
function evaluated() {
	var before = arguments.length;
	return eval("arguments.length");
}
console.log(evaluated(1, 2));
function arrow() {
	var read = function () {
		return arguments.length;
	};
	var outer = (() => arguments.length)();
	return outer + read(1);
}
console.log(arrow(1, 2));

```
