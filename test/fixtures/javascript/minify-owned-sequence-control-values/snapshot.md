## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] var[19,22] name[23,28] =[29,30] ([31,32] name[32,39] .[39,40] name[40,43] ([43,44] string[44,50|45,49]="zero" )[50,51] ,[51,52] num[53,54] )[54,55] ;[55,56] return[58,64] name[65,70] ?[71,72] string[73,78|74,77]="bad" :[79,80] string[81,88|82,87]="unset" ;[88,89] }[90,91] function[92,100] name[101,107] ([107,108] )[108,109] {[110,111] var[113,116] name[117,122] =[123,124] ([125,126] name[126,133] .[133,134] name[134,137] ([137,138] string[138,146|139,145]="truthy" )[146,147] ,[147,148] num[149,150] )[150,151] ;[151,152] name[154,159] &&[160,162] name[163,170] .[170,171] name[171,174] ([174,175] string[175,181|176,180]="kept" )[181,182] ;[182,183] }[184,185] function[186,194] name[195,206] ([206,207] )[207,208] {[209,210] var[212,215] name[216,221] =[222,223] ([224,225] name[225,232] .[232,233] name[233,236] ([236,237] string[237,241|238,240]="or" )[241,242] ,[242,243] num[244,245] )[245,246] ;[246,247] return[249,255] name[256,261] ||[262,264] name[265,272] ([272,273] )[273,274] ;[274,275] }[276,277] function[278,286] name[287,299] ([299,300] )[300,301] {[302,303] var[305,308] name[309,314] =[315,316] ([317,318] name[318,325] .[325,326] name[326,329] ([329,330] string[330,335|331,334]="and" )[335,336] ,[336,337] false[338,343] )[343,344] ;[344,345] return[347,353] name[354,359] &&[360,362] name[363,370] ([370,371] )[371,372] ;[372,373] }[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,392] ([392,393] )[393,394] )[394,395] ;[395,396] name[397,403] ([403,404] )[404,405] ;[405,406] name[407,414] .[414,415] name[415,418] ([418,419] name[419,430] ([430,431] )[431,432] ,[432,433] name[434,446] ([446,447] )[447,448] )[448,449] ;[449,450] end=451
```

## parses: tree

```
Program[0,451] sourceType="module"
  body[0]: FunctionDeclaration[0,91]
    id: Identifier[9,13] name="zero"
    body: BlockStatement[16,91]
      body[0]: VariableDeclaration[19,56] kind="var"
        declarations: VariableDeclarator[23,55]
          id: Identifier[23,28] name="value"
          init: SequenceExpression[32,54]
            expressions[0]: CallExpression[32,51]
              callee: MemberExpression[32,43]
                object: Identifier[32,39] name="console"
                property: Identifier[40,43] name="log"
              arguments: Literal[44,50] value="zero" raw="\"zero\""
            expressions[1]: Literal[53,54] value=0 raw="0"
      body[1]: ReturnStatement[58,89]
        argument: ConditionalExpression[65,88]
          test: Identifier[65,70] name="value"
          consequent: Literal[73,78] value="bad" raw="\"bad\""
          alternate: Literal[81,88] value="unset" raw="\"unset\""
  body[1]: FunctionDeclaration[92,185]
    id: Identifier[101,107] name="truthy"
    body: BlockStatement[110,185]
      body[0]: VariableDeclaration[113,152] kind="var"
        declarations: VariableDeclarator[117,151]
          id: Identifier[117,122] name="value"
          init: SequenceExpression[126,150]
            expressions[0]: CallExpression[126,147]
              callee: MemberExpression[126,137]
                object: Identifier[126,133] name="console"
                property: Identifier[134,137] name="log"
              arguments: Literal[138,146] value="truthy" raw="\"truthy\""
            expressions[1]: Literal[149,150] value=1 raw="1"
      body[1]: ExpressionStatement[154,183]
        expression: LogicalExpression[154,182] operator="&&"
          left: Identifier[154,159] name="value"
          right: CallExpression[163,182]
            callee: MemberExpression[163,174]
              object: Identifier[163,170] name="console"
              property: Identifier[171,174] name="log"
            arguments: Literal[175,181] value="kept" raw="\"kept\""
  body[2]: FunctionDeclaration[186,277]
    id: Identifier[195,206] name="keepOrValue"
    body: BlockStatement[209,277]
      body[0]: VariableDeclaration[212,247] kind="var"
        declarations: VariableDeclarator[216,246]
          id: Identifier[216,221] name="value"
          init: SequenceExpression[225,245]
            expressions[0]: CallExpression[225,242]
              callee: MemberExpression[225,236]
                object: Identifier[225,232] name="console"
                property: Identifier[233,236] name="log"
              arguments: Literal[237,241] value="or" raw="\"or\""
            expressions[1]: Literal[244,245] value=7 raw="7"
      body[1]: ReturnStatement[249,275]
        argument: LogicalExpression[256,274] operator="||"
          left: Identifier[256,261] name="value"
          right: CallExpression[265,274]
            callee: Identifier[265,272] name="missing"
  body[3]: FunctionDeclaration[278,375]
    id: Identifier[287,299] name="keepAndValue"
    body: BlockStatement[302,375]
      body[0]: VariableDeclaration[305,345] kind="var"
        declarations: VariableDeclarator[309,344]
          id: Identifier[309,314] name="value"
          init: SequenceExpression[318,343]
            expressions[0]: CallExpression[318,336]
              callee: MemberExpression[318,329]
                object: Identifier[318,325] name="console"
                property: Identifier[326,329] name="log"
              arguments: Literal[330,335] value="and" raw="\"and\""
            expressions[1]: Literal[338,343] value=false raw="false"
      body[1]: ReturnStatement[347,373]
        argument: LogicalExpression[354,372] operator="&&"
          left: Identifier[354,359] name="value"
          right: CallExpression[363,372]
            callee: Identifier[363,370] name="missing"
  body[4]: ExpressionStatement[376,396]
    expression: CallExpression[376,395]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments: CallExpression[388,394]
        callee: Identifier[388,392] name="zero"
  body[5]: ExpressionStatement[397,406]
    expression: CallExpression[397,405]
      callee: Identifier[397,403] name="truthy"
  body[6]: ExpressionStatement[407,450]
    expression: CallExpression[407,449]
      callee: MemberExpression[407,418]
        object: Identifier[407,414] name="console"
        property: Identifier[415,418] name="log"
      arguments[0]: CallExpression[419,432]
        callee: Identifier[419,430] name="keepOrValue"
      arguments[1]: CallExpression[434,448]
        callee: Identifier[434,446] name="keepAndValue"
```

## prints {"mode":"beautify"}: code

```
function zero() {
  var value = (console.log("zero"), 0);
  return value ? "bad" : "unset";
}
function truthy() {
  var value = (console.log("truthy"), 1);
  value && console.log("kept");
}
function keepOrValue() {
  var value = (console.log("or"), 7);
  return value || missing();
}
function keepAndValue() {
  var value = (console.log("and"), false);
  return value && missing();
}
console.log(zero());
truthy();
console.log(keepOrValue(), keepAndValue());
```

## prints {"mode":"minify"}: code

```
function zero(){var value=(console.log("zero"),0);return value?"bad":"unset"}function truthy(){var value=(console.log("truthy"),1);value&&console.log("kept")}function keepOrValue(){var value=(console.log("or"),7);return value||missing()}function keepAndValue(){var value=(console.log("and"),false);return value&&missing()}console.log(zero());truthy();console.log(keepOrValue(),keepAndValue());
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false},"mangle":false}: code

```
function zero(){return console.log("zero"),"unset"}function truthy(){console.log("truthy"),console.log("kept")}function keepOrValue(){return console.log("or"),7}function keepAndValue(){return console.log("and"),!1}console.log(zero()),truthy(),console.log(keepOrValue(),keepAndValue());
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false},"mangle":true}: code

```
function zero(){return console.log("zero"),"unset"}function truthy(){console.log("truthy"),console.log("kept")}function keepOrValue(){return console.log("or"),7}function keepAndValue(){return console.log("and"),!1}console.log(zero()),truthy(),console.log(keepOrValue(),keepAndValue());
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false},"mangle":false}: code

```
console.log((console.log("zero"),"unset")),console.log("truthy"),console.log("kept"),console.log((console.log("or"),7),(console.log("and"),!1));
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false},"mangle":true}: code

```
console.log((console.log("zero"),"unset")),console.log("truthy"),console.log("kept"),console.log((console.log("or"),7),(console.log("and"),!1));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":false,"map":true}: code

```
console.log((console.log("zero"),"unset")),console.log("truthy"),console.log("kept"),console.log((console.log("or"),7),(console.log("and"),!1));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":false,"map":true}: map

```
1:0 console.log( <- 17:0 console
1:12 ( <- 3:8
1:13 console.log( <- 2:14 console
1:25 "zero"), <- 2:26
1:33 "unset")), <- 3:24
1:43 console.log( <- 6:14 console
1:55 "truthy"), <- 6:26
1:65 console.log( <- 7:10 console
1:77 "kept"), <- 7:22
1:85 console.log( <- 19:0 console
1:97 ( <- 10:14
1:98 console.log( <- 10:14 console
1:110 "or"), <- 10:26
1:116 7), <- 10:33
1:119 ( <- 14:14
1:120 console.log( <- 14:14 console
1:132 "and"), <- 14:26
1:139 !1)); <- 14:34
```

## prints {"mode":"copy"}: code

```
function zero() {
	var value = (console.log("zero"), 0);
	return value ? "bad" : "unset";
}
function truthy() {
	var value = (console.log("truthy"), 1);
	value && console.log("kept");
}
function keepOrValue() {
	var value = (console.log("or"), 7);
	return value || missing();
}
function keepAndValue() {
	var value = (console.log("and"), false);
	return value && missing();
}
console.log(zero());
truthy();
console.log(keepOrValue(), keepAndValue());

```
