## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,84|16,84|14,16]// comment[85,115|87,115|85,87]// ([116,117] function[117,125] ([126,127] )[127,128] {[129,130] function[132,140] name[141,146] ([146,147] name[147,152] )[152,153] {[154,155] return[158,164] name[165,170] +/-[171,172] string[173,178|174,177]="000" ;[178,179] }[181,182] function[184,192] name[193,200] ([200,201] name[201,207] )[207,208] {[209,210] var[213,216] name[217,222] =[223,224] {[225,226] name[227,228] :[228,229] name[230,235] ,[235,236] name[237,238] :[238,239] name[240,246] }[247,248] ;[248,249] return[252,258] name[259,264] ;[264,265] }[267,268] function[270,278] name[279,285] ([285,286] name[286,292] )[292,293] {[294,295] name[298,301] .[301,302] name[302,306] ([306,307] name[307,314] ([314,315] name[315,321] )[321,322] .[322,323] name[323,324] ([324,325] name[325,331] .[331,332] name[332,338] )[338,339] )[339,340] ;[340,341] }[343,344] name[346,352] ([352,353] string[353,356|354,355]="x" )[356,357] ;[357,358] }[359,360] )[360,361] ([361,362] )[362,363] ;[363,364] comment[365,422|367,422|365,367]// ([423,424] function[424,432] ([433,434] )[434,435] {[436,437] function[439,447] name[448,454] ([454,455] name[455,460] )[460,461] {[462,463] return[466,472] name[473,478] ;[478,479] }[481,482] function[484,492] name[493,497] ([497,498] )[498,499] {[500,501] return[504,510] {[511,512] name[513,517] :[517,518] name[519,525] }[526,527] ;[527,528] }[530,531] function[533,541] name[542,547] ([547,548] )[548,549] {[550,551] name[554,557] .[557,558] name[558,562] ([562,563] name[563,567] ([567,568] )[568,569] .[569,570] name[570,574] ==/!=/===/!==[575,578] name[579,583] ([583,584] )[584,585] .[585,586] name[586,590] )[590,591] ;[591,592] }[594,595] name[597,602] ([602,603] )[603,604] ;[604,605] }[606,607] )[607,608] ([608,609] )[609,610] ;[610,611] name[612,619] .[619,620] name[620,623] ([623,624] name[624,627] .[627,628] name[628,632] ([632,633] )[633,634] )[634,635] ;[635,636] end=637
```

## parses: tree

```
Program[0,637] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[116,364]
    expression: CallExpression[116,363]
      callee: FunctionExpression[117,360]
        body: BlockStatement[129,360]
          body[0]: FunctionDeclaration[132,182]
            id: Identifier[141,146] name="micro"
            params: Identifier[147,152] name="value"
            body: BlockStatement[154,182]
              body: ReturnStatement[158,179]
                argument: BinaryExpression[165,178] operator="+"
                  left: Identifier[165,170] name="value"
                  right: Literal[173,178] value="000" raw="\"000\""
          body[1]: FunctionDeclaration[184,268]
            id: Identifier[193,200] name="formats"
            params: Identifier[201,207] name="prefix"
            body: BlockStatement[209,268]
              body[0]: VariableDeclaration[213,249] kind="var"
                declarations: VariableDeclarator[217,248]
                  id: Identifier[217,222] name="table"
                  init: ObjectExpression[225,248]
                    properties[0]: Property[227,235] kind="init"
                      key: Identifier[227,228] name="f"
                      value: Identifier[230,235] name="micro"
                    properties[1]: Property[237,246] kind="init"
                      key: Identifier[237,238] name="p"
                      value: Identifier[240,246] name="prefix"
              body[1]: ReturnStatement[252,265]
                argument: Identifier[259,264] name="table"
          body[2]: FunctionDeclaration[270,344]
            id: Identifier[279,285] name="locale"
            params: Identifier[286,292] name="prefix"
            body: BlockStatement[294,344]
              body: ExpressionStatement[298,341]
                expression: CallExpression[298,340]
                  callee: MemberExpression[298,306]
                    object: Identifier[298,301] name="log"
                    property: Identifier[302,306] name="push"
                  arguments: CallExpression[307,339]
                    callee: MemberExpression[307,324]
                      object: CallExpression[307,322]
                        callee: Identifier[307,314] name="formats"
                        arguments: Identifier[315,321] name="prefix"
                      property: Identifier[323,324] name="f"
                    arguments: MemberExpression[325,338]
                      object: Identifier[325,331] name="prefix"
                      property: Identifier[332,338] name="length"
          body[3]: ExpressionStatement[346,358]
            expression: CallExpression[346,357]
              callee: Identifier[346,352] name="locale"
              arguments: Literal[353,356] value="x" raw="\"x\""
  body[2]: ExpressionStatement[423,611]
    expression: CallExpression[423,610]
      callee: FunctionExpression[424,607]
        body: BlockStatement[436,607]
          body[0]: FunctionDeclaration[439,482]
            id: Identifier[448,454] name="shared"
            params: Identifier[455,460] name="value"
            body: BlockStatement[462,482]
              body: ReturnStatement[466,479]
                argument: Identifier[473,478] name="value"
          body[1]: FunctionDeclaration[484,531]
            id: Identifier[493,497] name="make"
            body: BlockStatement[500,531]
              body: ReturnStatement[504,528]
                argument: ObjectExpression[511,527]
                  properties: Property[513,525] kind="init"
                    key: Identifier[513,517] name="read"
                    value: Identifier[519,525] name="shared"
          body[2]: FunctionDeclaration[533,595]
            id: Identifier[542,547] name="twice"
            body: BlockStatement[550,595]
              body: ExpressionStatement[554,592]
                expression: CallExpression[554,591]
                  callee: MemberExpression[554,562]
                    object: Identifier[554,557] name="log"
                    property: Identifier[558,562] name="push"
                  arguments: BinaryExpression[563,590] operator="==="
                    left: MemberExpression[563,574]
                      object: CallExpression[563,569]
                        callee: Identifier[563,567] name="make"
                      property: Identifier[570,574] name="read"
                    right: MemberExpression[579,590]
                      object: CallExpression[579,585]
                        callee: Identifier[579,583] name="make"
                      property: Identifier[586,590] name="read"
          body[3]: ExpressionStatement[597,605]
            expression: CallExpression[597,604]
              callee: Identifier[597,602] name="twice"
  body[3]: ExpressionStatement[612,636]
    expression: CallExpression[612,635]
      callee: MemberExpression[612,623]
        object: Identifier[612,619] name="console"
        property: Identifier[620,623] name="log"
      arguments: CallExpression[624,634]
        callee: MemberExpression[624,632]
          object: Identifier[624,627] name="log"
          property: Identifier[628,632] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
(
  function () {
    function micro(value) {
      return value + "000";
    }
    function formats(prefix) {
      var table = { f: micro, p: prefix };
      return table;
    }
    function locale(prefix) {
      log.push(formats(prefix).f(prefix.length));
    }
    locale("x");
  }
)();
(
  function () {
    function shared(value) {
      return value;
    }
    function make() {
      return { read: shared };
    }
    function twice() {
      log.push(make().read === make().read);
    }
    twice();
  }
)();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];(function(){function micro(value){return value+"000"}function formats(prefix){var table={f:micro,p:prefix};return table}function locale(prefix){log.push(formats(prefix).f(prefix.length))}locale("x")})();(function(){function shared(value){return value}function make(){return{read:shared}}function twice(){log.push(make().read===make().read)}twice()})();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];log.push("1000"),function(){function shared(value){return value}function make(){return{read:shared}}log.push(make().read===make().read)}(),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];log.push(`1000`),function(){function shared(value){return value}function make(){return{read:shared}}log.push(make().read===make().read)}(),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"passedPrimitiveArgumentData"}}: code

```
var e=[];e.push("1000");function r(e){return e}function n(){return{read:r}}e.push(n().read===n().read),console.log(e.join());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"passedPrimitiveArgumentData"}}: check

```
{"profiles":34,"actualScript":12,"actualModule":22,"recovered":true,"quoteCertificates":10}
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"passedPrimitiveArgumentData"}}: code

```
var e=[];e.push("1000");function r(e){return e}function n(){return{read:r}}e.push(n().read===n().read),console.log(e.join());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"passedPrimitiveArgumentData"}}: check

```
{"profiles":34,"actualScript":12,"actualModule":22,"recovered":true,"quoteCertificates":10}
```

## prints {"mode":"copy"}: code

```
var log = [];
// Read once in a function called once, through another called once, a
// function moves to its read.
(function () {
	function micro(value) {
		return value + "000";
	}
	function formats(prefix) {
		var table = { f: micro, p: prefix };
		return table;
	}
	function locale(prefix) {
		log.push(formats(prefix).f(prefix.length));
	}
	locale("x");
})();
// Called twice, each call would make the function again.
(function () {
	function shared(value) {
		return value;
	}
	function make() {
		return { read: shared };
	}
	function twice() {
		log.push(make().read === make().read);
	}
	twice();
})();
console.log(log.join());

```
