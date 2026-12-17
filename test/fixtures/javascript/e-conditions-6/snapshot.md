## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] ?[7,8] name[9,10] :[11,12] name[13,14] ;[14,15] name[16,17] ([17,18] )[18,19] ,[19,20] ([21,22] name[22,23] ([23,24] )[24,25] ,[25,26] name[27,28] )[28,29] ?[30,31] name[32,33] :[34,35] name[36,37] ;[37,38] name[39,40] =[41,42] ([43,44] name[44,45] ([45,46] )[46,47] ,[47,48] name[49,50] )[50,51] ?[52,53] name[54,55] :[56,57] name[58,59] ;[59,60] ([61,62] name[62,63] ([63,64] )[64,65] ,[65,66] name[67,68] =[69,70] name[71,72] ([72,73] )[73,74] )[74,75] ?[76,77] name[78,79] ([79,80] )[80,81] :[82,83] name[84,85] ([85,86] )[86,87] ;[87,88] ([89,90] name[90,91] ([91,92] )[92,93] ,[93,94] name[95,96] ?[97,98] name[99,100] :[101,102] name[103,104] )[104,105] ?[106,107] name[108,109] ([109,110] )[110,111] :[112,113] name[114,115] ([115,116] )[116,117] ;[117,118] ([119,120] function[120,128] ([129,130] )[130,131] {[132,133] name[134,135] ([135,136] )[136,137] ;[137,138] }[139,140] ([140,141] )[141,142] ,[142,143] name[144,145] )[145,146] ?[147,148] name[149,150] ([150,151] )[151,152] :[153,154] name[155,156] ([156,157] )[157,158] ;[158,159] function[160,168] name[169,170] ([170,171] )[171,172] {[173,174] return[176,182] ([183,184] name[184,185] ([185,186] )[186,187] ,[187,188] name[189,190] )[190,191] ?[192,193] name[194,195] :[196,197] name[198,199] ;[199,200] }[201,202] if[203,205] ([206,207] ([207,208] name[208,209] ([209,210] )[210,211] ,[211,212] name[213,214] )[214,215] ?[216,217] name[218,219] :[220,221] name[222,223] )[223,224] name[225,226] ([226,227] )[227,228] ;[228,229] function[230,238] name[239,240] ([240,241] name[241,242] )[242,243] {[244,245] return[247,253] ([254,255] name[255,256] =[257,258] name[259,260] ([260,261] )[261,262] ,[262,263] name[264,265] )[265,266] ?[267,268] name[269,270] ++/--[270,272] :[273,274] name[275,276] ([276,277] )[277,278] ;[278,279] }[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: ConditionalExpression[0,14]
      test: SequenceExpression[1,5]
        expressions[0]: Identifier[1,2] name="a"
        expressions[1]: Identifier[4,5] name="b"
      consequent: Identifier[9,10] name="c"
      alternate: Identifier[13,14] name="d"
  body[1]: ExpressionStatement[16,38]
    expression: SequenceExpression[16,37]
      expressions[0]: CallExpression[16,19]
        callee: Identifier[16,17] name="f"
      expressions[1]: ConditionalExpression[21,37]
        test: SequenceExpression[22,28]
          expressions[0]: CallExpression[22,25]
            callee: Identifier[22,23] name="a"
          expressions[1]: Identifier[27,28] name="b"
        consequent: Identifier[32,33] name="c"
        alternate: Identifier[36,37] name="d"
  body[2]: ExpressionStatement[39,60]
    expression: AssignmentExpression[39,59] operator="="
      left: Identifier[39,40] name="x"
      right: ConditionalExpression[43,59]
        test: SequenceExpression[44,50]
          expressions[0]: CallExpression[44,47]
            callee: Identifier[44,45] name="a"
          expressions[1]: Identifier[49,50] name="b"
        consequent: Identifier[54,55] name="c"
        alternate: Identifier[58,59] name="d"
  body[3]: ExpressionStatement[61,88]
    expression: ConditionalExpression[61,87]
      test: SequenceExpression[62,74]
        expressions[0]: CallExpression[62,65]
          callee: Identifier[62,63] name="a"
        expressions[1]: AssignmentExpression[67,74] operator="="
          left: Identifier[67,68] name="b"
          right: CallExpression[71,74]
            callee: Identifier[71,72] name="g"
      consequent: CallExpression[78,81]
        callee: Identifier[78,79] name="c"
      alternate: CallExpression[84,87]
        callee: Identifier[84,85] name="d"
  body[4]: ExpressionStatement[89,118]
    expression: ConditionalExpression[89,117]
      test: SequenceExpression[90,104]
        expressions[0]: CallExpression[90,93]
          callee: Identifier[90,91] name="a"
        expressions[1]: ConditionalExpression[95,104]
          test: Identifier[95,96] name="b"
          consequent: Identifier[99,100] name="e"
          alternate: Identifier[103,104] name="f"
      consequent: CallExpression[108,111]
        callee: Identifier[108,109] name="c"
      alternate: CallExpression[114,117]
        callee: Identifier[114,115] name="d"
  body[5]: ExpressionStatement[119,159]
    expression: ConditionalExpression[119,158]
      test: SequenceExpression[120,145]
        expressions[0]: CallExpression[120,142]
          callee: FunctionExpression[120,140]
            body: BlockStatement[132,140]
              body: ExpressionStatement[134,138]
                expression: CallExpression[134,137]
                  callee: Identifier[134,135] name="g"
        expressions[1]: Identifier[144,145] name="b"
      consequent: CallExpression[149,152]
        callee: Identifier[149,150] name="c"
      alternate: CallExpression[155,158]
        callee: Identifier[155,156] name="d"
  body[6]: FunctionDeclaration[160,202]
    id: Identifier[169,170] name="g"
    body: BlockStatement[173,202]
      body: ReturnStatement[176,200]
        argument: ConditionalExpression[183,199]
          test: SequenceExpression[184,190]
            expressions[0]: CallExpression[184,187]
              callee: Identifier[184,185] name="a"
            expressions[1]: Identifier[189,190] name="b"
          consequent: Identifier[194,195] name="c"
          alternate: Identifier[198,199] name="d"
  body[7]: IfStatement[203,229]
    test: ConditionalExpression[207,223]
      test: SequenceExpression[208,214]
        expressions[0]: CallExpression[208,211]
          callee: Identifier[208,209] name="a"
        expressions[1]: Identifier[213,214] name="b"
      consequent: Identifier[218,219] name="c"
      alternate: Identifier[222,223] name="d"
    consequent: ExpressionStatement[225,229]
      expression: CallExpression[225,228]
        callee: Identifier[225,226] name="g"
  body[8]: FunctionDeclaration[230,281]
    id: Identifier[239,240] name="k"
    params: Identifier[241,242] name="n"
    body: BlockStatement[244,281]
      body: ReturnStatement[247,279]
        argument: ConditionalExpression[254,278]
          test: SequenceExpression[255,265]
            expressions[0]: AssignmentExpression[255,262] operator="="
              left: Identifier[255,256] name="n"
              right: CallExpression[259,262]
                callee: Identifier[259,260] name="x"
            expressions[1]: Identifier[264,265] name="n"
          consequent: UpdateExpression[269,272] operator="++"
            argument: Identifier[269,270] name="n"
          alternate: CallExpression[275,278]
            callee: Identifier[275,276] name="u"
```

## prints {"mode":"beautify"}: code

```
(a, b) ? c : d;
f(), (a(), b) ? c : d;
x = (a(), b) ? c : d;
(a(), b = g()) ? c() : d();
(a(), b ? e : f) ? c() : d();
(
  function () {
    g();
  }(),
  b
) ? c() : d();
function g() {
  return (a(), b) ? c : d;
}
if ((a(), b) ? c : d) g();
function k(n) {
  return (n = x(), n) ? n++ : u();
}
```

## prints {"mode":"minify"}: code

```
(a,b)?c:d;f(),(a(),b)?c:d;x=(a(),b)?c:d;(a(),b=g())?c():d();(a(),b?e:f)?c():d();(function(){g()}(),b)?c():d();function g(){return(a(),b)?c:d}if((a(),b)?c:d)g();function k(n){return(n=x(),n)?n++:u()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
a,b?c:d,f(),a(),b?c:d,x=(a(),b)?c:d,(a(),b=g())?c():d(),(a(),b?e:f)?c():d(),g(),b?c():d();function g(){return a(),b?c:d}if(a(),b?c:d)g();function k(n){return(n=x())?n++:u()}
```

## prints {"mode":"copy"}: code

```
(a, b) ? c : d;
f(), (a(), b) ? c : d;
x = (a(), b) ? c : d;
(a(), b = g()) ? c() : d();
(a(), b ? e : f) ? c() : d();
(function () { g(); }(), b) ? c() : d();
function g() {
	return (a(), b) ? c : d;
}
if ((a(), b) ? c : d) g();
function k(n) {
	return (n = x(), n) ? n++ : u();
}

```
