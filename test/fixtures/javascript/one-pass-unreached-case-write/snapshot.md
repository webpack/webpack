## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,14|9,13]="PASS" ;[14,15] ([16,17] function[17,25] ([26,27] name[27,28] )[28,29] {[30,31] switch[33,39] ([40,41] num[41,42] )[42,43] {[44,45] case[48,52] num[53,54] :[54,55] case[58,62] ([63,64] name[64,65] =[66,67] num[68,69] )[69,70] :[70,71] name[75,76] &&[77,79] ([80,81] name[81,82] =[83,84] string[85,91|86,90]="FAIL" )[91,92] ;[92,93] }[95,96] }[97,98] )[98,99] ([99,100] )[100,101] ;[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,116] )[116,117] ;[117,118] function[119,127] name[128,134] ([134,135] name[135,136] )[136,137] {[138,139] switch[141,147] ([148,149] num[149,150] )[150,151] {[152,153] case[156,160] num[161,162] :[162,163] name[167,168] =[169,170] num[171,172] ;[172,173] break[177,182] ;[182,183] case[186,190] num[191,192] :[192,193] name[197,204] .[204,205] name[205,208] ([208,209] name[209,210] )[210,211] ;[211,212] }[214,215] return[217,223] name[224,225] ;[225,226] }[227,228] function[229,237] name[238,246] ([246,247] name[247,248] )[248,249] {[250,251] switch[253,259] ([260,261] num[261,262] )[262,263] {[264,265] case[268,272] num[273,274] :[274,275] name[279,280] =[281,282] num[283,284] ;[284,285] default[288,295] :[295,296] name[300,307] .[307,308] name[308,311] ([311,312] name[312,313] )[313,314] ;[314,315] case[318,322] num[323,324] :[324,325] name[329,330] =[331,332] num[333,334] ;[334,335] }[337,338] return[340,346] name[347,348] ;[348,349] }[350,351] function[352,360] name[361,372] ([372,373] name[373,374] ,[374,375] name[376,377] )[377,378] {[379,380] switch[382,388] ([389,390] num[390,391] )[391,392] {[393,394] case[397,401] name[402,403] :[403,404] name[408,409] =[410,411] num[412,413] ;[413,414] break[418,423] ;[423,424] case[427,431] num[432,433] :[433,434] name[438,439] =[440,441] num[442,443] ;[443,444] }[446,447] return[449,455] name[456,457] ;[457,458] }[459,460] name[461,468] .[468,469] name[469,472] ([472,473] name[473,479] ([479,480] num[480,481] )[481,482] ,[482,483] name[484,492] ([492,493] num[493,494] )[494,495] ,[495,496] name[497,508] ([508,509] num[509,510] ,[510,511] num[512,513] )[513,514] ,[514,515] name[516,527] ([527,528] num[528,529] ,[529,530] num[531,532] )[532,533] )[533,534] ;[534,535] end=536
```

## parses: tree

```
Program[0,536] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="c"
      init: Literal[8,14] value="PASS" raw="\"PASS\""
  body[1]: ExpressionStatement[16,102]
    expression: CallExpression[16,101]
      callee: FunctionExpression[17,98]
        params: Identifier[27,28] name="b"
        body: BlockStatement[30,98]
          body: SwitchStatement[33,96]
            discriminant: Literal[41,42] value=0 raw="0"
            cases[0]: SwitchCase[48,55]
              test: Literal[53,54] value=0 raw="0"
            cases[1]: SwitchCase[58,93]
              test: AssignmentExpression[64,69] operator="="
                left: Identifier[64,65] name="b"
                right: Literal[68,69] value=1 raw="1"
              consequent: ExpressionStatement[75,93]
                expression: LogicalExpression[75,92] operator="&&"
                  left: Identifier[75,76] name="b"
                  right: AssignmentExpression[81,91] operator="="
                    left: Identifier[81,82] name="c"
                    right: Literal[85,91] value="FAIL" raw="\"FAIL\""
  body[2]: ExpressionStatement[103,118]
    expression: CallExpression[103,117]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments: Identifier[115,116] name="c"
  body[3]: FunctionDeclaration[119,228]
    id: Identifier[128,134] name="before"
    params: Identifier[135,136] name="b"
    body: BlockStatement[138,228]
      body[0]: SwitchStatement[141,215]
        discriminant: Literal[149,150] value=1 raw="1"
        cases[0]: SwitchCase[156,183]
          test: Literal[161,162] value=0 raw="0"
          consequent[0]: ExpressionStatement[167,173]
            expression: AssignmentExpression[167,172] operator="="
              left: Identifier[167,168] name="b"
              right: Literal[171,172] value=2 raw="2"
          consequent[1]: BreakStatement[177,183]
        cases[1]: SwitchCase[186,212]
          test: Literal[191,192] value=1 raw="1"
          consequent: ExpressionStatement[197,212]
            expression: CallExpression[197,211]
              callee: MemberExpression[197,208]
                object: Identifier[197,204] name="console"
                property: Identifier[205,208] name="log"
              arguments: Identifier[209,210] name="b"
      body[1]: ReturnStatement[217,226]
        argument: Identifier[224,225] name="b"
  body[4]: FunctionDeclaration[229,351]
    id: Identifier[238,246] name="fallback"
    params: Identifier[247,248] name="b"
    body: BlockStatement[250,351]
      body[0]: SwitchStatement[253,338]
        discriminant: Literal[261,262] value=3 raw="3"
        cases[0]: SwitchCase[268,285]
          test: Literal[273,274] value=1 raw="1"
          consequent: ExpressionStatement[279,285]
            expression: AssignmentExpression[279,284] operator="="
              left: Identifier[279,280] name="b"
              right: Literal[283,284] value=2 raw="2"
        cases[1]: SwitchCase[288,315]
          consequent: ExpressionStatement[300,315]
            expression: CallExpression[300,314]
              callee: MemberExpression[300,311]
                object: Identifier[300,307] name="console"
                property: Identifier[308,311] name="log"
              arguments: Identifier[312,313] name="b"
        cases[2]: SwitchCase[318,335]
          test: Literal[323,324] value=4 raw="4"
          consequent: ExpressionStatement[329,335]
            expression: AssignmentExpression[329,334] operator="="
              left: Identifier[329,330] name="b"
              right: Literal[333,334] value=9 raw="9"
      body[1]: ReturnStatement[340,349]
        argument: Identifier[347,348] name="b"
  body[5]: FunctionDeclaration[352,460]
    id: Identifier[361,372] name="unknownTest"
    params[0]: Identifier[373,374] name="b"
    params[1]: Identifier[376,377] name="k"
    body: BlockStatement[379,460]
      body[0]: SwitchStatement[382,447]
        discriminant: Literal[390,391] value=2 raw="2"
        cases[0]: SwitchCase[397,424]
          test: Identifier[402,403] name="k"
          consequent[0]: ExpressionStatement[408,414]
            expression: AssignmentExpression[408,413] operator="="
              left: Identifier[408,409] name="b"
              right: Literal[412,413] value=1 raw="1"
          consequent[1]: BreakStatement[418,424]
        cases[1]: SwitchCase[427,444]
          test: Literal[432,433] value=2 raw="2"
          consequent: ExpressionStatement[438,444]
            expression: AssignmentExpression[438,443] operator="="
              left: Identifier[438,439] name="b"
              right: Literal[442,443] value=3 raw="3"
      body[1]: ReturnStatement[449,458]
        argument: Identifier[456,457] name="b"
  body[6]: ExpressionStatement[461,535]
    expression: CallExpression[461,534]
      callee: MemberExpression[461,472]
        object: Identifier[461,468] name="console"
        property: Identifier[469,472] name="log"
      arguments[0]: CallExpression[473,482]
        callee: Identifier[473,479] name="before"
        arguments: Literal[480,481] value=5 raw="5"
      arguments[1]: CallExpression[484,495]
        callee: Identifier[484,492] name="fallback"
        arguments: Literal[493,494] value=5 raw="5"
      arguments[2]: CallExpression[497,514]
        callee: Identifier[497,508] name="unknownTest"
        arguments[0]: Literal[509,510] value=5 raw="5"
        arguments[1]: Literal[512,513] value=2 raw="2"
      arguments[3]: CallExpression[516,533]
        callee: Identifier[516,527] name="unknownTest"
        arguments[0]: Literal[528,529] value=5 raw="5"
        arguments[1]: Literal[531,532] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var c = "PASS";
(
  function (b) {
    switch (0) {
      case 0:
      case b = 1:
        b && (c = "FAIL");
    }
  }
)();
console.log(c);
function before(b) {
  switch (1) {
    case 0:
      b = 2;
      break;
    case 1:
      console.log(b);
  }
  return b;
}
function fallback(b) {
  switch (3) {
    case 1:
      b = 2;
    default:
      console.log(b);
    case 4:
      b = 9;
  }
  return b;
}
function unknownTest(b, k) {
  switch (2) {
    case k:
      b = 1;
      break;
    case 2:
      b = 3;
  }
  return b;
}
console.log(before(5), fallback(5), unknownTest(5, 2), unknownTest(5, 0));
```

## prints {"mode":"minify"}: code

```
var c="PASS";(function(b){switch(0){case 0:case b=1:b&&(c="FAIL")}})();console.log(c);function before(b){switch(1){case 0:b=2;break;case 1:console.log(b)}return b}function fallback(b){switch(3){case 1:b=2;default:console.log(b);case 4:b=9}return b}function unknownTest(b,k){switch(2){case k:b=1;break;case 2:b=3}return b}console.log(before(5),fallback(5),unknownTest(5,2),unknownTest(5,0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var c="PASS";function unknownTest(b,k){return b=k===2?1:3}console.log(c),console.log((console.log(5),5),function(b){return console.log(b),9}(5),unknownTest(5,2),unknownTest(5,0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c="PASS";function before(b){return console.log(b),b}function fallback(b){return console.log(b),9}function unknownTest(b,k){return b=k===2?1:3}console.log(c),console.log(before(5),fallback(5),unknownTest(5,2),unknownTest(5,0));
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
var c="PASS";switch(0){case 0:case 1:}function before(b){switch(1){case 0:b=2;break;case 1:console.log(b)}return b}function fallback(b){switch(3){case 1:b=2;default:console.log(b);case 4:b=9}return b}function unknownTest(b,k){switch(2){case k:b=1;break;case 2:b=3}return b}console.log(c),console.log(before(5),fallback(5),unknownTest(5,2),unknownTest(5,0));
```

## prints {"mode":"copy"}: code

```
var c = "PASS";
(function (b) {
	switch (0) {
		case 0:
		case (b = 1):
			b && (c = "FAIL");
	}
})();
console.log(c);
function before(b) {
	switch (1) {
		case 0:
			b = 2;
			break;
		case 1:
			console.log(b);
	}
	return b;
}
function fallback(b) {
	switch (3) {
		case 1:
			b = 2;
		default:
			console.log(b);
		case 4:
			b = 9;
	}
	return b;
}
function unknownTest(b, k) {
	switch (2) {
		case k:
			b = 1;
			break;
		case 2:
			b = 3;
	}
	return b;
}
console.log(before(5), fallback(5), unknownTest(5, 2), unknownTest(5, 0));

```
