## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] ([5,6] )[6,7] ||[8,10] true[11,15] )[15,16] name[17,18] ([18,19] )[19,20] ;[20,21] if[22,24] ([25,26] name[26,27] ([27,28] )[28,29] &&[30,32] false[33,38] )[38,39] name[40,41] ([41,42] )[42,43] ;[43,44] if[45,47] ([48,49] name[49,52] ([52,53] )[53,54] &&[55,57] false[58,63] )[63,64] name[65,66] ([66,67] )[67,68] ;[68,69] for[70,73] ([74,75] ;[75,76] ;[76,77] )[77,78] if[79,81] ([82,83] name[83,84] ([84,85] )[85,86] ||[87,89] num[90,91] )[91,92] name[93,94] ([94,95] )[95,96] ;[96,97] function[98,106] name[107,108] ([108,109] )[109,110] {[111,112] if[114,116] ([117,118] name[118,119] ([119,120] )[120,121] ||[122,124] num[125,126] )[126,127] {[128,129] name[132,133] ([133,134] )[134,135] ;[135,136] name[139,140] ([140,141] )[141,142] ;[142,143] }[145,146] return[148,154] num[155,156] ;[156,157] }[158,159] if[160,162] ([163,164] ([164,165] name[165,166] ([166,167] )[167,168] ,[168,169] num[170,171] )[171,172] )[172,173] name[174,175] ([175,176] )[176,177] ;[177,178] if[179,181] ([182,183] name[183,184] ([184,185] )[185,186] ||[187,189] num[190,191] )[191,192] if[193,195] ([196,197] name[197,198] )[198,199] name[200,201] ([201,202] )[202,203] ;[203,204] if[205,207] ([208,209] name[209,210] ([210,211] )[211,212] ||[213,215] num[216,217] )[217,218] {[219,220] name[222,225] name[226,227] =[228,229] num[230,231] ;[231,232] name[234,237] ([237,238] name[238,239] )[239,240] ;[240,241] }[242,243] for[244,247] ([248,249] ;[249,250] ;[250,251] )[251,252] if[253,255] ([256,257] name[257,258] ([258,259] )[259,260] ||[261,263] num[264,265] )[265,266] {[267,268] name[269,270] ([270,271] )[271,272] ;[272,273] name[274,275] ([275,276] )[276,277] ;[277,278] }[279,280] if[281,283] ([284,285] name[285,286] ([286,287] )[287,288] ||[289,291] num[292,293] )[293,294] name[295,296] ([296,297] )[297,298] ;[298,299] else[300,304] name[305,306] ([306,307] )[307,308] ;[308,309] if[310,312] ([313,314] name[314,315] ([315,316] )[316,317] &&[318,320] num[321,322] )[322,323] name[324,325] ([325,326] )[326,327] ;[327,328] else[329,333] {[334,335] name[336,337] ([337,338] )[338,339] ;[339,340] name[341,342] ([342,343] )[343,344] ;[344,345] }[346,347] if[348,350] ([351,352] name[352,353] ([353,354] )[354,355] &&[356,358] num[359,360] )[360,361] name[362,363] ([363,364] )[364,365] ;[365,366] else[367,371] if[372,374] ([375,376] name[376,377] )[377,378] name[379,380] ([380,381] )[381,382] ;[382,383] end=384
```

## parses: tree

```
Program[0,384] sourceType="module"
  body[0]: IfStatement[0,21]
    test: LogicalExpression[4,15] operator="||"
      left: CallExpression[4,7]
        callee: Identifier[4,5] name="x"
      right: Literal[11,15] value=true raw="true"
    consequent: ExpressionStatement[17,21]
      expression: CallExpression[17,20]
        callee: Identifier[17,18] name="y"
  body[1]: IfStatement[22,44]
    test: LogicalExpression[26,38] operator="&&"
      left: CallExpression[26,29]
        callee: Identifier[26,27] name="x"
      right: Literal[33,38] value=false raw="false"
    consequent: ExpressionStatement[40,44]
      expression: CallExpression[40,43]
        callee: Identifier[40,41] name="y"
  body[2]: IfStatement[45,69]
    test: LogicalExpression[49,63] operator="&&"
      left: CallExpression[49,54]
        callee: Identifier[49,52] name="foo"
      right: Literal[58,63] value=false raw="false"
    consequent: ExpressionStatement[65,69]
      expression: CallExpression[65,68]
        callee: Identifier[65,66] name="z"
  body[3]: ForStatement[70,97]
    body: IfStatement[79,97]
      test: LogicalExpression[83,91] operator="||"
        left: CallExpression[83,86]
          callee: Identifier[83,84] name="x"
        right: Literal[90,91] value=1 raw="1"
      consequent: ExpressionStatement[93,97]
        expression: CallExpression[93,96]
          callee: Identifier[93,94] name="y"
  body[4]: FunctionDeclaration[98,159]
    id: Identifier[107,108] name="f"
    body: BlockStatement[111,159]
      body[0]: IfStatement[114,146]
        test: LogicalExpression[118,126] operator="||"
          left: CallExpression[118,121]
            callee: Identifier[118,119] name="g"
          right: Literal[125,126] value=1 raw="1"
        consequent: BlockStatement[128,146]
          body[0]: ExpressionStatement[132,136]
            expression: CallExpression[132,135]
              callee: Identifier[132,133] name="a"
          body[1]: ExpressionStatement[139,143]
            expression: CallExpression[139,142]
              callee: Identifier[139,140] name="b"
      body[1]: ReturnStatement[148,157]
        argument: Literal[155,156] value=1 raw="1"
  body[5]: IfStatement[160,178]
    test: SequenceExpression[165,171]
      expressions[0]: CallExpression[165,168]
        callee: Identifier[165,166] name="a"
      expressions[1]: Literal[170,171] value=1 raw="1"
    consequent: ExpressionStatement[174,178]
      expression: CallExpression[174,177]
        callee: Identifier[174,175] name="b"
  body[6]: IfStatement[179,204]
    test: LogicalExpression[183,191] operator="||"
      left: CallExpression[183,186]
        callee: Identifier[183,184] name="x"
      right: Literal[190,191] value=1 raw="1"
    consequent: IfStatement[193,204]
      test: Identifier[197,198] name="u"
      consequent: ExpressionStatement[200,204]
        expression: CallExpression[200,203]
          callee: Identifier[200,201] name="v"
  body[7]: IfStatement[205,243]
    test: LogicalExpression[209,217] operator="||"
      left: CallExpression[209,212]
        callee: Identifier[209,210] name="x"
      right: Literal[216,217] value=1 raw="1"
    consequent: BlockStatement[219,243]
      body[0]: VariableDeclaration[222,232] kind="let"
        declarations: VariableDeclarator[226,231]
          id: Identifier[226,227] name="w"
          init: Literal[230,231] value=1 raw="1"
      body[1]: ExpressionStatement[234,241]
        expression: CallExpression[234,240]
          callee: Identifier[234,237] name="use"
          arguments: Identifier[238,239] name="w"
  body[8]: ForStatement[244,280]
    body: IfStatement[253,280]
      test: LogicalExpression[257,265] operator="||"
        left: CallExpression[257,260]
          callee: Identifier[257,258] name="x"
        right: Literal[264,265] value=1 raw="1"
      consequent: BlockStatement[267,280]
        body[0]: ExpressionStatement[269,273]
          expression: CallExpression[269,272]
            callee: Identifier[269,270] name="a"
        body[1]: ExpressionStatement[274,278]
          expression: CallExpression[274,277]
            callee: Identifier[274,275] name="b"
  body[9]: IfStatement[281,309]
    test: LogicalExpression[285,293] operator="||"
      left: CallExpression[285,288]
        callee: Identifier[285,286] name="x"
      right: Literal[292,293] value=1 raw="1"
    consequent: ExpressionStatement[295,299]
      expression: CallExpression[295,298]
        callee: Identifier[295,296] name="y"
    alternate: ExpressionStatement[305,309]
      expression: CallExpression[305,308]
        callee: Identifier[305,306] name="z"
  body[10]: IfStatement[310,347]
    test: LogicalExpression[314,322] operator="&&"
      left: CallExpression[314,317]
        callee: Identifier[314,315] name="x"
      right: Literal[321,322] value=0 raw="0"
    consequent: ExpressionStatement[324,328]
      expression: CallExpression[324,327]
        callee: Identifier[324,325] name="y"
    alternate: BlockStatement[334,347]
      body[0]: ExpressionStatement[336,340]
        expression: CallExpression[336,339]
          callee: Identifier[336,337] name="a"
      body[1]: ExpressionStatement[341,345]
        expression: CallExpression[341,344]
          callee: Identifier[341,342] name="b"
  body[11]: IfStatement[348,383]
    test: LogicalExpression[352,360] operator="&&"
      left: CallExpression[352,355]
        callee: Identifier[352,353] name="x"
      right: Literal[359,360] value=0 raw="0"
    consequent: ExpressionStatement[362,366]
      expression: CallExpression[362,365]
        callee: Identifier[362,363] name="y"
    alternate: IfStatement[372,383]
      test: Identifier[376,377] name="u"
      consequent: ExpressionStatement[379,383]
        expression: CallExpression[379,382]
          callee: Identifier[379,380] name="v"
```

## prints {"mode":"beautify"}: code

```
if (x() || true) y();
if (x() && false) y();
if (foo() && false) z();
for (;;) if (x() || 1) y();
function f() {
  if (g() || 1) {
    a();
    b();
  }
  return 1;
}
if (a(), 1) b();
if (x() || 1) if (u) v();
if (x() || 1) {
  let w = 1;
  use(w);
}
for (;;) if (x() || 1) {
  a();
  b();
}
if (x() || 1) y(); else z();
if (x() && 0) y(); else {
  a();
  b();
}
if (x() && 0) y(); else if (u) v();
```

## prints {"mode":"minify"}: code

```
if(x()||true)y();if(x()&&false)y();if(foo()&&false)z();for(;;)if(x()||1)y();function f(){if(g()||1){a();b()}return 1}if(a(),1)b();if(x()||1)if(u)v();if(x()||1){let w=1;use(w)}for(;;)if(x()||1){a();b()}if(x()||1)y();else z();if(x()&&0)y();else{a();b()}if(x()&&0)y();else if(u)v();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
for(x(),y(),x(),foo();;)x(),y();function f(){return g(),a(),b(),1}a(),b();if(x()||1)if(u)v();if(x()||1)use(1);for(;;)x(),a(),b();x(),y(),x(),a(),b();if(x()&&0)y();else if(u)v();
```

## prints {"mode":"copy"}: code

```
if (x() || true) y();
if (x() && false) y();
if (foo() && false) z();
for (;;) if (x() || 1) y();
function f() {
	if (g() || 1) {
		a();
		b();
	}
	return 1;
}
if ((a(), 1)) b();
if (x() || 1) if (u) v();
if (x() || 1) {
	let w = 1;
	use(w);
}
for (;;) if (x() || 1) { a(); b(); }
if (x() || 1) y(); else z();
if (x() && 0) y(); else { a(); b(); }
if (x() && 0) y(); else if (u) v();

```
