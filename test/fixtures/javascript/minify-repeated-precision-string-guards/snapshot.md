## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] ,[21,22] name[23,31] )[31,32] {[33,34] name[36,43] .[43,44] name[44,47] ([47,48] name[48,54] ,[54,55] name[56,64] )[64,65] ;[65,66] }[67,68] name[69,74] ([74,75] ([75,76] num[76,85]=1.2345e+27 )[85,86] .[86,87] name[87,98] ([98,99] num[99,101] )[101,102] ,[102,103] string[104,115|105,114]="different" )[115,116] ;[116,117] var[118,121] name[122,130] =[131,132] string[133,159|134,158]="1.234499999999999962e+27" ;[159,160] name[161,166] ([166,167] ([167,168] num[168,177]=1.2345e+27 )[177,178] .[178,179] name[179,190] ([190,191] num[191,193] )[193,194] ,[194,195] name[196,204] )[204,205] ;[205,206] name[207,212] ([212,213] ([213,214] num[214,223]=1.2345e+27 )[223,224] .[224,225] name[225,236] ([236,237] num[237,239] )[239,240] ,[240,241] string[242,268|243,267]="1.234499999999999962e+27" ,[268,269] string[270,277|271,276]="third" )[277,278] ;[278,279] function[280,288] name[289,295] ([295,296] name[296,302] )[302,303] {[304,305] name[307,312] ([312,313] name[313,319] .[319,320] name[320,331] ([331,332] num[332,334] )[334,335] ,[335,336] string[337,363|338,362]="1.234499999999999962e+27" )[363,364] ;[364,365] }[366,367] name[368,374] ([374,375] {[375,376] name[377,388] ([388,389] )[389,390] {[391,392] name[393,400] .[400,401] name[401,404] ([404,405] string[405,413|406,412]="custom" )[413,414] ;[414,415] return[416,422] string[423,431|424,430]="custom" ;[431,432] }[433,434] }[435,436] )[436,437] ;[437,438] end=439
```

## parses: tree

```
Program[0,439] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,14] name="check"
    params[0]: Identifier[15,21] name="actual"
    params[1]: Identifier[23,31] name="expected"
    body: BlockStatement[33,68]
      body: ExpressionStatement[36,66]
        expression: CallExpression[36,65]
          callee: MemberExpression[36,47]
            object: Identifier[36,43] name="console"
            property: Identifier[44,47] name="log"
          arguments[0]: Identifier[48,54] name="actual"
          arguments[1]: Identifier[56,64] name="expected"
  body[1]: ExpressionStatement[69,117]
    expression: CallExpression[69,116]
      callee: Identifier[69,74] name="check"
      arguments[0]: CallExpression[75,102]
        callee: MemberExpression[75,98]
          object: Literal[76,85] value=1.2345e+27 raw="1.2345e27"
          property: Identifier[87,98] name="toPrecision"
        arguments: Literal[99,101] value=19 raw="19"
      arguments[1]: Literal[104,115] value="different" raw="\"different\""
  body[2]: VariableDeclaration[118,160] kind="var"
    declarations: VariableDeclarator[122,159]
      id: Identifier[122,130] name="expected"
      init: Literal[133,159] value="1.234499999999999962e+27" raw="\"1.234499999999999962e+27\""
  body[3]: ExpressionStatement[161,206]
    expression: CallExpression[161,205]
      callee: Identifier[161,166] name="check"
      arguments[0]: CallExpression[167,194]
        callee: MemberExpression[167,190]
          object: Literal[168,177] value=1.2345e+27 raw="1.2345e27"
          property: Identifier[179,190] name="toPrecision"
        arguments: Literal[191,193] value=19 raw="19"
      arguments[1]: Identifier[196,204] name="expected"
  body[4]: ExpressionStatement[207,279]
    expression: CallExpression[207,278]
      callee: Identifier[207,212] name="check"
      arguments[0]: CallExpression[213,240]
        callee: MemberExpression[213,236]
          object: Literal[214,223] value=1.2345e+27 raw="1.2345e27"
          property: Identifier[225,236] name="toPrecision"
        arguments: Literal[237,239] value=19 raw="19"
      arguments[1]: Literal[242,268] value="1.234499999999999962e+27" raw="\"1.234499999999999962e+27\""
      arguments[2]: Literal[270,277] value="third" raw="\"third\""
  body[5]: FunctionDeclaration[280,367]
    id: Identifier[289,295] name="shadow"
    params: Identifier[296,302] name="Number"
    body: BlockStatement[304,367]
      body: ExpressionStatement[307,365]
        expression: CallExpression[307,364]
          callee: Identifier[307,312] name="check"
          arguments[0]: CallExpression[313,335]
            callee: MemberExpression[313,331]
              object: Identifier[313,319] name="Number"
              property: Identifier[320,331] name="toPrecision"
            arguments: Literal[332,334] value=19 raw="19"
          arguments[1]: Literal[337,363] value="1.234499999999999962e+27" raw="\"1.234499999999999962e+27\""
  body[6]: ExpressionStatement[368,438]
    expression: CallExpression[368,437]
      callee: Identifier[368,374] name="shadow"
      arguments: ObjectExpression[375,436]
        properties: Property[377,434] method kind="init"
          key: Identifier[377,388] name="toPrecision"
          value: FunctionExpression[388,434]
            body: BlockStatement[391,434]
              body[0]: ExpressionStatement[393,415]
                expression: CallExpression[393,414]
                  callee: MemberExpression[393,404]
                    object: Identifier[393,400] name="console"
                    property: Identifier[401,404] name="log"
                  arguments: Literal[405,413] value="custom" raw="\"custom\""
              body[1]: ReturnStatement[416,432]
                argument: Literal[423,431] value="custom" raw="\"custom\""
```

## prints {"mode":"beautify"}: code

```
function check(actual, expected) {
  console.log(actual, expected);
}
check(12345e23.toPrecision(19), "different");
var expected = "1.234499999999999962e+27";
check(12345e23.toPrecision(19), expected);
check(12345e23.toPrecision(19), "1.234499999999999962e+27", "third");
function shadow(Number) {
  check(Number.toPrecision(19), "1.234499999999999962e+27");
}
shadow({
  toPrecision() {
    console.log("custom");
    return "custom";
  },
});
```

## prints {"mode":"minify"}: code

```
function check(actual,expected){console.log(actual,expected)}check(12345e23.toPrecision(19),"different");var expected="1.234499999999999962e+27";check(12345e23.toPrecision(19),expected);check(12345e23.toPrecision(19),"1.234499999999999962e+27","third");function shadow(Number){check(Number.toPrecision(19),"1.234499999999999962e+27")}shadow({toPrecision(){console.log("custom");return"custom"}});
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function check(actual,expected){console.log(actual,expected)}check(12345e23.toPrecision(19),`different`);var expected=`1.234499999999999962e+27`;check(12345e23.toPrecision(19),expected),check(12345e23.toPrecision(19),`1.234499999999999962e+27`,`third`);function shadow(Number){check(Number.toPrecision(19),`1.234499999999999962e+27`)}shadow({toPrecision:()=>(console.log(`custom`),`custom`)});
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false,"ecma":2020}: code

```
function check(actual,expected){console.log(actual,expected)}check(12345e23.toPrecision(19),`different`);var expected=`1.234499999999999962e+27`;check(12345e23.toPrecision(19),expected),check(12345e23.toPrecision(19),`1.234499999999999962e+27`,`third`);function shadow(Number){check(Number.toPrecision(19),`1.234499999999999962e+27`)}shadow({toPrecision:()=>(console.log(`custom`),`custom`)});
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
function check(actual,expected){console.log(actual,expected)}check(12345e23.toPrecision(19),"different");var expected="1.234499999999999962e+27";check(12345e23.toPrecision(19),expected);check(12345e23.toPrecision(19),"1.234499999999999962e+27","third");function shadow(Number){check(Number.toPrecision(19),"1.234499999999999962e+27")}shadow({toPrecision(){console.log("custom");return"custom"}});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function check(e,c){console.log(e,c)}check(12345e23.toPrecision(19),`different`);var expected=`1.234499999999999962e+27`;check(12345e23.toPrecision(19),expected),check(12345e23.toPrecision(19),`1.234499999999999962e+27`,`third`);function shadow(e){check(e.toPrecision(19),`1.234499999999999962e+27`)}shadow({toPrecision:()=>(console.log(`custom`),`custom`)});
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
function check(actual,expected){console.log(actual,expected)}check(12345e23.toPrecision(19),"different"),check("1.234499999999999962e+27","1.234499999999999962e+27"),check("1.234499999999999962e+27","1.234499999999999962e+27"),check((console.log("custom"),"custom"),"1.234499999999999962e+27");
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":true,"module":false,"sourceType":"script"}: code

```
function check(r,t){console.log(r,t)}check(12345e23.toPrecision(19),"different"),check("1.234499999999999962e+27","1.234499999999999962e+27"),check("1.234499999999999962e+27","1.234499999999999962e+27"),check((console.log("custom"),"custom"),"1.234499999999999962e+27");
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":true,"module":true,"sourceType":"module"}: code

```
function o(o,r){console.log(o,r)}o(12345e23.toPrecision(19),"different"),o("1.234499999999999962e+27","1.234499999999999962e+27"),o("1.234499999999999962e+27","1.234499999999999962e+27"),o((console.log("custom"),"custom"),"1.234499999999999962e+27");
```

## prints {"mode":"copy"}: code

```
function check(actual, expected) {
	console.log(actual, expected);
}
check((1.2345e27).toPrecision(19), "different");
var expected = "1.234499999999999962e+27";
check((1.2345e27).toPrecision(19), expected);
check((1.2345e27).toPrecision(19), "1.234499999999999962e+27", "third");
function shadow(Number) {
	check(Number.toPrecision(19), "1.234499999999999962e+27");
}
shadow({ toPrecision() { console.log("custom"); return "custom"; } });

```
