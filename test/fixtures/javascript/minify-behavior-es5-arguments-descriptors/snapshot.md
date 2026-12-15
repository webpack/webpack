## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] )[16,17] {[18,19] name[21,28] .[28,29] name[29,32] ([32,33] string[33,41|34,40]="mapped" ,[41,42] name[43,48] ,[48,49] name[50,59] [[59,60] num[60,61] ][61,62] )[62,63] ;[63,64] name[66,72] .[72,73] name[73,87] ([87,88] name[88,97] ,[97,98] string[99,102|100,101]="0" ,[102,103] {[104,105] name[106,111] :[111,112] num[113,114] }[115,116] )[116,117] ;[117,118] name[120,125] =[126,127] num[128,129] ;[129,130] name[132,139] .[139,140] name[140,143] ([143,144] string[144,162|145,161]="value descriptor" ,[162,163] name[164,169] ,[169,170] name[171,180] [[180,181] num[181,182] ][182,183] )[183,184] ;[184,185] name[187,193] .[193,194] name[194,208] ([208,209] name[209,218] ,[218,219] string[220,223|221,222]="0" ,[223,224] {[225,226] name[227,235] :[235,236] false[237,242] }[243,244] )[244,245] ;[245,246] name[248,253] =[254,255] num[256,257] ;[257,258] name[260,267] .[267,268] name[268,271] ([271,272] string[272,282|273,281]="unmapped" ,[282,283] name[284,289] ,[289,290] name[291,300] [[300,301] num[301,302] ][302,303] )[303,304] ;[304,305] }[306,307] )[307,308] ([308,309] num[309,310] )[310,311] ;[311,312] ([313,314] function[314,322] ([323,324] name[324,329] )[329,330] {[331,332] delete[334,340] name[341,350] [[350,351] num[351,352] ][352,353] ;[353,354] name[356,361] =[362,363] num[364,365] ;[365,366] name[368,375] .[375,376] name[376,379] ([379,380] string[380,389|381,388]="deleted" ,[389,390] name[391,396] ,[396,397] name[398,407] [[407,408] num[408,409] ][409,410] ,[410,411] num[412,413] in[414,416] name[417,426] )[426,427] ;[427,428] name[430,439] [[439,440] num[440,441] ][441,442] =[443,444] num[445,446] ;[446,447] name[449,456] .[456,457] name[457,460] ([460,461] string[461,472|462,471]="recreated" ,[472,473] name[474,479] ,[479,480] name[481,490] [[490,491] num[491,492] ][492,493] )[493,494] ;[494,495] }[496,497] )[497,498] ([498,499] num[499,500] )[500,501] ;[501,502] ([503,504] function[504,512] ([513,514] name[514,519] )[519,520] {[521,522] name[524,530] .[530,531] name[531,545] ([545,546] name[546,555] ,[555,556] string[557,560|558,559]="0" ,[560,561] {[562,563] name[566,569] :[569,570] function[571,579] ([580,581] )[581,582] {[583,584] return[585,591] num[592,593] ;[593,594] }[595,596] ,[596,597] name[600,612] :[612,613] true[614,618] }[620,621] )[621,622] ;[622,623] name[625,630] =[631,632] num[633,634] ;[634,635] name[637,644] .[644,645] name[645,648] ([648,649] string[649,659|650,658]="accessor" ,[659,660] name[661,666] ,[666,667] name[668,677] [[677,678] num[678,679] ][679,680] )[680,681] ;[681,682] }[683,684] )[684,685] ([685,686] num[686,687] )[687,688] ;[688,689] end=690
```

## parses: tree

```
Program[0,690] sourceType="module"
  body[0]: ExpressionStatement[0,312]
    expression: CallExpression[0,311]
      callee: FunctionExpression[1,307]
        params: Identifier[11,16] name="value"
        body: BlockStatement[18,307]
          body[0]: ExpressionStatement[21,64]
            expression: CallExpression[21,63]
              callee: MemberExpression[21,32]
                object: Identifier[21,28] name="console"
                property: Identifier[29,32] name="log"
              arguments[0]: Literal[33,41] value="mapped" raw="\"mapped\""
              arguments[1]: Identifier[43,48] name="value"
              arguments[2]: MemberExpression[50,62] computed
                object: Identifier[50,59] name="arguments"
                property: Literal[60,61] value=0 raw="0"
          body[1]: ExpressionStatement[66,118]
            expression: CallExpression[66,117]
              callee: MemberExpression[66,87]
                object: Identifier[66,72] name="Object"
                property: Identifier[73,87] name="defineProperty"
              arguments[0]: Identifier[88,97] name="arguments"
              arguments[1]: Literal[99,102] value="0" raw="\"0\""
              arguments[2]: ObjectExpression[104,116]
                properties: Property[106,114] kind="init"
                  key: Identifier[106,111] name="value"
                  value: Literal[113,114] value=2 raw="2"
          body[2]: ExpressionStatement[120,130]
            expression: AssignmentExpression[120,129] operator="="
              left: Identifier[120,125] name="value"
              right: Literal[128,129] value=3 raw="3"
          body[3]: ExpressionStatement[132,185]
            expression: CallExpression[132,184]
              callee: MemberExpression[132,143]
                object: Identifier[132,139] name="console"
                property: Identifier[140,143] name="log"
              arguments[0]: Literal[144,162] value="value descriptor" raw="\"value descriptor\""
              arguments[1]: Identifier[164,169] name="value"
              arguments[2]: MemberExpression[171,183] computed
                object: Identifier[171,180] name="arguments"
                property: Literal[181,182] value=0 raw="0"
          body[4]: ExpressionStatement[187,246]
            expression: CallExpression[187,245]
              callee: MemberExpression[187,208]
                object: Identifier[187,193] name="Object"
                property: Identifier[194,208] name="defineProperty"
              arguments[0]: Identifier[209,218] name="arguments"
              arguments[1]: Literal[220,223] value="0" raw="\"0\""
              arguments[2]: ObjectExpression[225,244]
                properties: Property[227,242] kind="init"
                  key: Identifier[227,235] name="writable"
                  value: Literal[237,242] value=false raw="false"
          body[5]: ExpressionStatement[248,258]
            expression: AssignmentExpression[248,257] operator="="
              left: Identifier[248,253] name="value"
              right: Literal[256,257] value=4 raw="4"
          body[6]: ExpressionStatement[260,305]
            expression: CallExpression[260,304]
              callee: MemberExpression[260,271]
                object: Identifier[260,267] name="console"
                property: Identifier[268,271] name="log"
              arguments[0]: Literal[272,282] value="unmapped" raw="\"unmapped\""
              arguments[1]: Identifier[284,289] name="value"
              arguments[2]: MemberExpression[291,303] computed
                object: Identifier[291,300] name="arguments"
                property: Literal[301,302] value=0 raw="0"
      arguments: Literal[309,310] value=1 raw="1"
  body[1]: ExpressionStatement[313,502]
    expression: CallExpression[313,501]
      callee: FunctionExpression[314,497]
        params: Identifier[324,329] name="value"
        body: BlockStatement[331,497]
          body[0]: ExpressionStatement[334,354]
            expression: UnaryExpression[334,353] prefix operator="delete"
              argument: MemberExpression[341,353] computed
                object: Identifier[341,350] name="arguments"
                property: Literal[351,352] value=0 raw="0"
          body[1]: ExpressionStatement[356,366]
            expression: AssignmentExpression[356,365] operator="="
              left: Identifier[356,361] name="value"
              right: Literal[364,365] value=5 raw="5"
          body[2]: ExpressionStatement[368,428]
            expression: CallExpression[368,427]
              callee: MemberExpression[368,379]
                object: Identifier[368,375] name="console"
                property: Identifier[376,379] name="log"
              arguments[0]: Literal[380,389] value="deleted" raw="\"deleted\""
              arguments[1]: Identifier[391,396] name="value"
              arguments[2]: MemberExpression[398,410] computed
                object: Identifier[398,407] name="arguments"
                property: Literal[408,409] value=0 raw="0"
              arguments[3]: BinaryExpression[412,426] operator="in"
                left: Literal[412,413] value=0 raw="0"
                right: Identifier[417,426] name="arguments"
          body[3]: ExpressionStatement[430,447]
            expression: AssignmentExpression[430,446] operator="="
              left: MemberExpression[430,442] computed
                object: Identifier[430,439] name="arguments"
                property: Literal[440,441] value=0 raw="0"
              right: Literal[445,446] value=6 raw="6"
          body[4]: ExpressionStatement[449,495]
            expression: CallExpression[449,494]
              callee: MemberExpression[449,460]
                object: Identifier[449,456] name="console"
                property: Identifier[457,460] name="log"
              arguments[0]: Literal[461,472] value="recreated" raw="\"recreated\""
              arguments[1]: Identifier[474,479] name="value"
              arguments[2]: MemberExpression[481,493] computed
                object: Identifier[481,490] name="arguments"
                property: Literal[491,492] value=0 raw="0"
      arguments: Literal[499,500] value=1 raw="1"
  body[2]: ExpressionStatement[503,689]
    expression: CallExpression[503,688]
      callee: FunctionExpression[504,684]
        params: Identifier[514,519] name="value"
        body: BlockStatement[521,684]
          body[0]: ExpressionStatement[524,623]
            expression: CallExpression[524,622]
              callee: MemberExpression[524,545]
                object: Identifier[524,530] name="Object"
                property: Identifier[531,545] name="defineProperty"
              arguments[0]: Identifier[546,555] name="arguments"
              arguments[1]: Literal[557,560] value="0" raw="\"0\""
              arguments[2]: ObjectExpression[562,621]
                properties[0]: Property[566,596] kind="init"
                  key: Identifier[566,569] name="get"
                  value: FunctionExpression[571,596]
                    body: BlockStatement[583,596]
                      body: ReturnStatement[585,594]
                        argument: Literal[592,593] value=7 raw="7"
                properties[1]: Property[600,618] kind="init"
                  key: Identifier[600,612] name="configurable"
                  value: Literal[614,618] value=true raw="true"
          body[1]: ExpressionStatement[625,635]
            expression: AssignmentExpression[625,634] operator="="
              left: Identifier[625,630] name="value"
              right: Literal[633,634] value=8 raw="8"
          body[2]: ExpressionStatement[637,682]
            expression: CallExpression[637,681]
              callee: MemberExpression[637,648]
                object: Identifier[637,644] name="console"
                property: Identifier[645,648] name="log"
              arguments[0]: Literal[649,659] value="accessor" raw="\"accessor\""
              arguments[1]: Identifier[661,666] name="value"
              arguments[2]: MemberExpression[668,680] computed
                object: Identifier[668,677] name="arguments"
                property: Literal[678,679] value=0 raw="0"
      arguments: Literal[686,687] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function(value) {
    console.log("mapped", value, arguments[0]);
    Object.defineProperty(arguments, "0", { value: 2 });
    value = 3;
    console.log("value descriptor", value, arguments[0]);
    Object.defineProperty(arguments, "0", { writable: false });
    value = 4;
    console.log("unmapped", value, arguments[0]);
  }
)(1);
(
  function(value) {
    delete arguments[0];
    value = 5;
    console.log("deleted", value, arguments[0], 0 in arguments);
    arguments[0] = 6;
    console.log("recreated", value, arguments[0]);
  }
)(1);
(
  function(value) {
    Object.defineProperty(
      arguments,
      "0",
      {
        get: function() {
          return 7;
        },
        configurable: true
      }
    );
    value = 8;
    console.log("accessor", value, arguments[0]);
  }
)(1);
```

## prints {"mode":"minify"}: code

```
(function(value){console.log("mapped",value,arguments[0]);Object.defineProperty(arguments,"0",{value:2});value=3;console.log("value descriptor",value,arguments[0]);Object.defineProperty(arguments,"0",{writable:false});value=4;console.log("unmapped",value,arguments[0])})(1);(function(value){delete arguments[0];value=5;console.log("deleted",value,arguments[0],0 in arguments);arguments[0]=6;console.log("recreated",value,arguments[0])})(1);(function(value){Object.defineProperty(arguments,"0",{get:function(){return 7},configurable:true});value=8;console.log("accessor",value,arguments[0])})(1);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
(function(value){console.log("mapped",value,arguments[0]);Object.defineProperty(arguments,"0",{value:2});value=3;console.log("value descriptor",value,arguments[0]);Object.defineProperty(arguments,"0",{writable:false});value=4;console.log("unmapped",value,arguments[0])})(1);(function(value){delete arguments[0];value=5;console.log("deleted",value,arguments[0],0 in arguments);arguments[0]=6;console.log("recreated",value,arguments[0])})(1);(function(value){Object.defineProperty(arguments,"0",{get:function(){return 7},configurable:true});value=8;console.log("accessor",value,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
(function(value){console.log("mapped",value,arguments[0]),Object.defineProperty(arguments,"0",{value:2}),value=3,console.log("value descriptor",value,arguments[0]),Object.defineProperty(arguments,"0",{writable:!1}),value=4,console.log("unmapped",value,arguments[0])})(1);(function(value){delete arguments[0],value=5,console.log("deleted",value,arguments[0],0 in arguments),arguments[0]=6,console.log("recreated",value,arguments[0])})(1);(function(value){Object.defineProperty(arguments,"0",{get:function(){return 7},configurable:!0}),value=8,console.log("accessor",value,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
(function(e){console.log("mapped",e,arguments[0]),Object.defineProperty(arguments,"0",{value:2}),e=3,console.log("value descriptor",e,arguments[0]),Object.defineProperty(arguments,"0",{writable:!1}),e=4,console.log("unmapped",e,arguments[0])})(1);(function(e){delete arguments[0],e=5,console.log("deleted",e,arguments[0],0 in arguments),arguments[0]=6,console.log("recreated",e,arguments[0])})(1);(function(e){Object.defineProperty(arguments,"0",{get:function(){return 7},configurable:!0}),e=8,console.log("accessor",e,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
(function(value){console.log("mapped",value,arguments[0]),Object.defineProperty(arguments,"0",{value:2}),value=3,console.log("value descriptor",value,arguments[0]),Object.defineProperty(arguments,"0",{writable:!1}),value=4,console.log("unmapped",value,arguments[0])})(1);(function(value){delete arguments[0],value=5,console.log("deleted",value,arguments[0],0 in arguments),arguments[0]=6,console.log("recreated",value,arguments[0])})(1);(function(value){Object.defineProperty(arguments,"0",{get:function(){return 7},configurable:!0}),value=8,console.log("accessor",value,arguments[0])})(1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
(function(e){console.log("mapped",e,arguments[0])
Object.defineProperty(arguments,"0",{value:2})
e=3
console.log("value descriptor",e,arguments[0])
Object.defineProperty(arguments,"0",{writable:!1})
e=4
console.log("unmapped",e,arguments[0])})(1);(function(e){delete arguments[0]
e=5
console.log("deleted",e,arguments[0],0 in arguments)
arguments[0]=6
console.log("recreated",e,arguments[0])})(1);(function(e){Object.defineProperty(arguments,"0",{get:function(){return 7},configurable:!0})
e=8
console.log("accessor",e,arguments[0])})(1)

```

## prints {"mode":"copy"}: code

```
(function (value) {
	console.log("mapped", value, arguments[0]);
	Object.defineProperty(arguments, "0", { value: 2 });
	value = 3;
	console.log("value descriptor", value, arguments[0]);
	Object.defineProperty(arguments, "0", { writable: false });
	value = 4;
	console.log("unmapped", value, arguments[0]);
})(1);
(function (value) {
	delete arguments[0];
	value = 5;
	console.log("deleted", value, arguments[0], 0 in arguments);
	arguments[0] = 6;
	console.log("recreated", value, arguments[0]);
})(1);
(function (value) {
	Object.defineProperty(arguments, "0", {
		get: function () { return 7; },
		configurable: true
	});
	value = 8;
	console.log("accessor", value, arguments[0]);
})(1);

```
