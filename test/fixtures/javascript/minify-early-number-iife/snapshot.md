## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] )[13,14] {[15,16] var[18,21] name[22,23] =[24,25] num[26,27] ,[27,28] name[29,30] =[31,32] name[33,34] .[34,35] name[35,39] ,[39,40] name[41,42] =[43,44] num[45,46] ,[46,47] name[48,49] =[50,51] name[52,63] ([63,64] )[64,65] ,[65,66] name[67,68] =[69,70] name[71,82] ([82,83] )[83,84] ;[84,85] return[87,93] name[94,95] +/-[96,97] ([98,99] function[99,107] ([107,108] )[108,109] {[110,111] return[112,118] name[119,120] +/-[121,122] name[123,124] *[125,126] name[127,128] +/-[129,130] name[131,132] ;[132,133] }[134,135] )[135,136] ([136,137] )[137,138] ;[138,139] }[140,141] function[142,150] name[151,153] ([153,154] name[154,155] )[155,156] {[157,158] var[160,163] name[164,165] =[166,167] num[168,169] ,[169,170] name[171,172] =[173,174] name[175,176] .[176,177] name[177,181] ,[181,182] name[183,184] =[185,186] num[187,188] ,[188,189] name[190,196] =[197,198] name[199,210] ([210,211] )[211,212] ,[212,213] name[214,215] =[216,217] name[218,229] ([229,230] )[230,231] ;[231,232] return[234,240] name[241,242] +/-[243,244] ([245,246] function[246,254] ([254,255] )[255,256] {[257,258] return[259,265] +/-[266,267] name[267,268] *[269,270] name[271,272] +/-[273,274] name[275,276] ;[276,277] }[278,279] )[279,280] ([280,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,304] ([304,305] name[305,306] )[306,307] {[308,309] var[311,314] name[315,321] =[322,323] name[324,325] ,[325,326] name[327,328] =[329,330] num[331,332] ,[332,333] name[334,335] =[336,337] name[338,339] .[339,340] name[340,344] ,[344,345] name[346,347] =[348,349] num[350,351] ,[351,352] name[353,354] =[355,356] name[357,368] ([368,369] )[369,370] ,[370,371] name[372,373] =[374,375] name[376,387] ([387,388] )[388,389] ;[389,390] return[392,398] name[399,405] +/-[406,407] name[408,409] +/-[410,411] ([412,413] function[413,421] ([421,422] )[422,423] {[424,425] return[426,432] name[433,434] +/-[435,436] name[437,438] *[439,440] name[441,442] +/-[443,444] name[445,446] ;[446,447] }[448,449] )[449,450] ([450,451] )[451,452] ;[452,453] }[454,455] function[456,464] name[465,477] ([477,478] name[478,479] )[479,480] {[481,482] var[484,487] name[488,494] =[495,496] name[497,501] ([501,502] )[502,503] ,[503,504] name[505,506] =[507,508] num[509,510] ,[510,511] name[512,513] =[514,515] name[516,517] .[517,518] name[518,522] ,[522,523] name[524,525] =[526,527] num[528,529] ,[529,530] name[531,532] =[533,534] name[535,546] ([546,547] )[547,548] ,[548,549] name[550,551] =[552,553] name[554,565] ([565,566] )[566,567] ;[567,568] return[570,576] name[577,583] +/-[584,585] name[586,587] +/-[588,589] ([590,591] function[591,599] ([599,600] )[600,601] {[602,603] return[604,610] name[611,612] +/-[613,614] name[615,616] *[617,618] name[619,620] +/-[621,622] name[623,624] ;[624,625] }[626,627] )[627,628] ([628,629] )[629,630] ;[630,631] function[633,641] name[642,646] ([646,647] )[647,648] {[649,650] return[651,657] name[658,659] ;[659,660] }[661,662] }[663,664] end=665
```

## parses: tree

```
Program[0,665] sourceType="module"
  body[0]: FunctionDeclaration[0,141]
    id: Identifier[9,11] name="f1"
    params: Identifier[12,13] name="x"
    body: BlockStatement[15,141]
      body[0]: VariableDeclaration[18,85] kind="var"
        declarations[0]: VariableDeclarator[22,27]
          id: Identifier[22,23] name="a"
          init: Literal[26,27] value=4 raw="4"
        declarations[1]: VariableDeclarator[29,39]
          id: Identifier[29,30] name="b"
          init: MemberExpression[33,39]
            object: Identifier[33,34] name="x"
            property: Identifier[35,39] name="prop"
        declarations[2]: VariableDeclarator[41,46]
          id: Identifier[41,42] name="c"
          init: Literal[45,46] value=5 raw="5"
        declarations[3]: VariableDeclarator[48,65]
          id: Identifier[48,49] name="d"
          init: CallExpression[52,65]
            callee: Identifier[52,63] name="sideeffect1"
        declarations[4]: VariableDeclarator[67,84]
          id: Identifier[67,68] name="e"
          init: CallExpression[71,84]
            callee: Identifier[71,82] name="sideeffect2"
      body[1]: ReturnStatement[87,139]
        argument: BinaryExpression[94,138] operator="+"
          left: Identifier[94,95] name="b"
          right: CallExpression[98,138]
            callee: FunctionExpression[99,135]
              body: BlockStatement[110,135]
                body: ReturnStatement[112,133]
                  argument: BinaryExpression[119,132] operator="-"
                    left: BinaryExpression[119,128] operator="-"
                      left: Identifier[119,120] name="d"
                      right: BinaryExpression[123,128] operator="*"
                        left: Identifier[123,124] name="a"
                        right: Identifier[127,128] name="e"
                    right: Identifier[131,132] name="c"
  body[1]: FunctionDeclaration[142,285]
    id: Identifier[151,153] name="f2"
    params: Identifier[154,155] name="x"
    body: BlockStatement[157,285]
      body[0]: VariableDeclaration[160,232] kind="var"
        declarations[0]: VariableDeclarator[164,169]
          id: Identifier[164,165] name="a"
          init: Literal[168,169] value=4 raw="4"
        declarations[1]: VariableDeclarator[171,181]
          id: Identifier[171,172] name="b"
          init: MemberExpression[175,181]
            object: Identifier[175,176] name="x"
            property: Identifier[177,181] name="prop"
        declarations[2]: VariableDeclarator[183,188]
          id: Identifier[183,184] name="c"
          init: Literal[187,188] value=5 raw="5"
        declarations[3]: VariableDeclarator[190,212]
          id: Identifier[190,196] name="unused"
          init: CallExpression[199,212]
            callee: Identifier[199,210] name="sideeffect1"
        declarations[4]: VariableDeclarator[214,231]
          id: Identifier[214,215] name="e"
          init: CallExpression[218,231]
            callee: Identifier[218,229] name="sideeffect2"
      body[1]: ReturnStatement[234,283]
        argument: BinaryExpression[241,282] operator="+"
          left: Identifier[241,242] name="b"
          right: CallExpression[245,282]
            callee: FunctionExpression[246,279]
              body: BlockStatement[257,279]
                body: ReturnStatement[259,277]
                  argument: BinaryExpression[266,276] operator="-"
                    left: BinaryExpression[266,272] operator="*"
                      left: UnaryExpression[266,268] prefix operator="-"
                        argument: Identifier[267,268] name="a"
                      right: Identifier[271,272] name="e"
                    right: Identifier[275,276] name="c"
  body[2]: FunctionDeclaration[286,455]
    id: Identifier[295,304] name="earlyRead"
    params: Identifier[305,306] name="x"
    body: BlockStatement[308,455]
      body[0]: VariableDeclaration[311,390] kind="var"
        declarations[0]: VariableDeclarator[315,325]
          id: Identifier[315,321] name="before"
          init: Identifier[324,325] name="a"
        declarations[1]: VariableDeclarator[327,332]
          id: Identifier[327,328] name="a"
          init: Literal[331,332] value=4 raw="4"
        declarations[2]: VariableDeclarator[334,344]
          id: Identifier[334,335] name="b"
          init: MemberExpression[338,344]
            object: Identifier[338,339] name="x"
            property: Identifier[340,344] name="prop"
        declarations[3]: VariableDeclarator[346,351]
          id: Identifier[346,347] name="c"
          init: Literal[350,351] value=5 raw="5"
        declarations[4]: VariableDeclarator[353,370]
          id: Identifier[353,354] name="d"
          init: CallExpression[357,370]
            callee: Identifier[357,368] name="sideeffect1"
        declarations[5]: VariableDeclarator[372,389]
          id: Identifier[372,373] name="e"
          init: CallExpression[376,389]
            callee: Identifier[376,387] name="sideeffect2"
      body[1]: ReturnStatement[392,453]
        argument: BinaryExpression[399,452] operator="+"
          left: BinaryExpression[399,409] operator="+"
            left: Identifier[399,405] name="before"
            right: Identifier[408,409] name="b"
          right: CallExpression[412,452]
            callee: FunctionExpression[413,449]
              body: BlockStatement[424,449]
                body: ReturnStatement[426,447]
                  argument: BinaryExpression[433,446] operator="-"
                    left: BinaryExpression[433,442] operator="-"
                      left: Identifier[433,434] name="d"
                      right: BinaryExpression[437,442] operator="*"
                        left: Identifier[437,438] name="a"
                        right: Identifier[441,442] name="e"
                    right: Identifier[445,446] name="c"
  body[3]: FunctionDeclaration[456,664]
    id: Identifier[465,477] name="earlyClosure"
    params: Identifier[478,479] name="x"
    body: BlockStatement[481,664]
      body[0]: VariableDeclaration[484,568] kind="var"
        declarations[0]: VariableDeclarator[488,503]
          id: Identifier[488,494] name="before"
          init: CallExpression[497,503]
            callee: Identifier[497,501] name="read"
        declarations[1]: VariableDeclarator[505,510]
          id: Identifier[505,506] name="a"
          init: Literal[509,510] value=4 raw="4"
        declarations[2]: VariableDeclarator[512,522]
          id: Identifier[512,513] name="b"
          init: MemberExpression[516,522]
            object: Identifier[516,517] name="x"
            property: Identifier[518,522] name="prop"
        declarations[3]: VariableDeclarator[524,529]
          id: Identifier[524,525] name="c"
          init: Literal[528,529] value=5 raw="5"
        declarations[4]: VariableDeclarator[531,548]
          id: Identifier[531,532] name="d"
          init: CallExpression[535,548]
            callee: Identifier[535,546] name="sideeffect1"
        declarations[5]: VariableDeclarator[550,567]
          id: Identifier[550,551] name="e"
          init: CallExpression[554,567]
            callee: Identifier[554,565] name="sideeffect2"
      body[1]: ReturnStatement[570,631]
        argument: BinaryExpression[577,630] operator="+"
          left: BinaryExpression[577,587] operator="+"
            left: Identifier[577,583] name="before"
            right: Identifier[586,587] name="b"
          right: CallExpression[590,630]
            callee: FunctionExpression[591,627]
              body: BlockStatement[602,627]
                body: ReturnStatement[604,625]
                  argument: BinaryExpression[611,624] operator="-"
                    left: BinaryExpression[611,620] operator="-"
                      left: Identifier[611,612] name="d"
                      right: BinaryExpression[615,620] operator="*"
                        left: Identifier[615,616] name="a"
                        right: Identifier[619,620] name="e"
                    right: Identifier[623,624] name="c"
      body[2]: FunctionDeclaration[633,662]
        id: Identifier[642,646] name="read"
        body: BlockStatement[649,662]
          body: ReturnStatement[651,660]
            argument: Identifier[658,659] name="a"
```

## prints {"mode":"beautify"}: code

```
function f1(x) {
  var a = 4, b = x.prop, c = 5, d = sideeffect1(), e = sideeffect2();
  return b +
    function () {
      return d - a * e - c;
    }();
}
function f2(x) {
  var a = 4, b = x.prop, c = 5, unused = sideeffect1(), e = sideeffect2();
  return b +
    function () {
      return -a * e - c;
    }();
}
function earlyRead(x) {
  var before = a,
  a = 4,
  b = x.prop,
  c = 5,
  d = sideeffect1(),
  e = sideeffect2();
  return before + b +
    function () {
      return d - a * e - c;
    }();
}
function earlyClosure(x) {
  var before = read(),
  a = 4,
  b = x.prop,
  c = 5,
  d = sideeffect1(),
  e = sideeffect2();
  return before + b +
    function () {
      return d - a * e - c;
    }();
  function read() {
    return a;
  }
}
```

## prints {"mode":"minify"}: code

```
function f1(x){var a=4,b=x.prop,c=5,d=sideeffect1(),e=sideeffect2();return b+function(){return d-a*e-c}()}function f2(x){var a=4,b=x.prop,c=5,unused=sideeffect1(),e=sideeffect2();return b+function(){return-a*e-c}()}function earlyRead(x){var before=a,a=4,b=x.prop,c=5,d=sideeffect1(),e=sideeffect2();return before+b+function(){return d-a*e-c}()}function earlyClosure(x){var before=read(),a=4,b=x.prop,c=5,d=sideeffect1(),e=sideeffect2();return before+b+function(){return d-a*e-c}();function read(){return a}}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
function f1(x){return x.prop+(sideeffect1()-4*sideeffect2()-5)}function f2(x){var b=x.prop;return sideeffect1(),b+(-4*sideeffect2()-5)}function earlyRead(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}function earlyClosure(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"inline":false},"mangle":false}: code

```
function f1(x){var b=x.prop,d=sideeffect1(),e=sideeffect2();return b+function(){return d-4*e-5}()}function f2(x){var b=x.prop,e=(sideeffect1(),sideeffect2());return b+function(){return-4*e-5}()}function earlyRead(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+function(){return d-a*e-5}()}function earlyClosure(x){var before=read(),a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+function(){return d-a*e-5}();function read(){return a}}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"collapse_vars":false},"mangle":false}: code

```
function f1(x){var b=x.prop;return b+(sideeffect1()-4*sideeffect2()-5)}function f2(x){var b=x.prop,e=(sideeffect1(),sideeffect2());return b+(-4*e-5)}function earlyRead(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}function earlyClosure(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"evaluate":false},"mangle":false}: code

```
function f1(x){var b=x.prop;return b+(sideeffect1()-4*sideeffect2()-5)}function f2(x){var b=x.prop,e=(sideeffect1(),sideeffect2());return b+(-4*e-5)}function earlyRead(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}function earlyClosure(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"reduce_vars":false},"mangle":false}: code

```
function f1(x){var b=x.prop;return b+(sideeffect1()-4*sideeffect2()-5)}function f2(x){var b=x.prop,e=(sideeffect1(),sideeffect2());return b+(-4*e-5)}function earlyRead(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}function earlyClosure(x){var before=a,a=4,b=x.prop,d=sideeffect1(),e=sideeffect2();return before+b+(d-a*e-5)}
```

## prints {"mode":"copy"}: code

```
function f1(x) {
	var a = 4, b = x.prop, c = 5, d = sideeffect1(), e = sideeffect2();
	return b + (function() { return d - a * e - c; })();
}
function f2(x) {
	var a = 4, b = x.prop, c = 5, unused = sideeffect1(), e = sideeffect2();
	return b + (function() { return -a * e - c; })();
}
function earlyRead(x) {
	var before = a, a = 4, b = x.prop, c = 5, d = sideeffect1(), e = sideeffect2();
	return before + b + (function() { return d - a * e - c; })();
}
function earlyClosure(x) {
	var before = read(), a = 4, b = x.prop, c = 5, d = sideeffect1(), e = sideeffect2();
	return before + b + (function() { return d - a * e - c; })();
	function read() { return a; }
}

```
