## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] name[26,27] ?[28,29] name[30,31] ([31,32] name[32,33] )[33,34] :[35,36] name[37,38] ([38,39] name[39,40] )[40,41] ;[41,42] name[44,45] ?[46,47] name[48,49] ([49,50] name[50,51] )[51,52] :[53,54] name[55,56] ([56,57] name[57,58] )[58,59] ;[59,60] name[62,63] ?[64,65] name[66,67] ([67,68] name[68,69] )[69,70] :[71,72] name[73,74] ([74,75] name[75,76] =[77,78] num[79,80] )[80,81] ;[81,82] if[84,86] ([87,88] name[88,89] )[89,90] name[91,92] ([92,93] name[93,94] )[94,95] ;[95,96] else[98,102] name[103,104] ([104,105] name[105,106] )[106,107] ;[107,108] name[110,111] ?[112,113] name[114,115] =[116,117] name[118,119] :[120,121] name[122,123] =[124,125] name[126,127] ;[127,128] name[130,131] ?[132,133] name[134,135] =[136,137] name[138,139] :[140,141] name[142,143] =[144,145] name[146,147] ;[147,148] if[150,152] ([153,154] name[154,155] )[155,156] name[157,158] =[159,160] name[161,162] ;[162,163] else[165,169] name[170,171] =[172,173] name[174,175] ([175,176] )[176,177] ;[177,178] if[180,182] ([183,184] name[184,185] )[185,186] name[187,188] =[189,190] name[191,192] ;[192,193] else[195,199] name[200,201] =[202,203] name[204,205] ?[206,207] num[208,209] :[210,211] num[212,213] ;[213,214] name[216,217] ?[218,219] name[220,221] .[221,222] name[222,223] =[224,225] name[226,227] :[228,229] name[230,231] .[231,232] name[232,233] =[234,235] name[236,237] ;[237,238] return[240,246] name[247,248] ;[248,249] }[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body: FunctionDeclaration[0,251]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    params[3]: Identifier[20,21] name="x"
    body: BlockStatement[23,251]
      body[0]: ExpressionStatement[26,42]
        expression: ConditionalExpression[26,41]
          test: Identifier[26,27] name="a"
          consequent: CallExpression[30,34]
            callee: Identifier[30,31] name="b"
            arguments: Identifier[32,33] name="a"
          alternate: CallExpression[37,41]
            callee: Identifier[37,38] name="b"
            arguments: Identifier[39,40] name="c"
      body[1]: ExpressionStatement[44,60]
        expression: ConditionalExpression[44,59]
          test: Identifier[44,45] name="a"
          consequent: CallExpression[48,52]
            callee: Identifier[48,49] name="b"
            arguments: Identifier[50,51] name="c"
          alternate: CallExpression[55,59]
            callee: Identifier[55,56] name="b"
            arguments: Identifier[57,58] name="a"
      body[2]: ExpressionStatement[62,82]
        expression: ConditionalExpression[62,81]
          test: Identifier[62,63] name="a"
          consequent: CallExpression[66,70]
            callee: Identifier[66,67] name="b"
            arguments: Identifier[68,69] name="a"
          alternate: CallExpression[73,81]
            callee: Identifier[73,74] name="b"
            arguments: AssignmentExpression[75,80] operator="="
              left: Identifier[75,76] name="c"
              right: Literal[79,80] value=1 raw="1"
      body[3]: IfStatement[84,108]
        test: Identifier[88,89] name="a"
        consequent: ExpressionStatement[91,96]
          expression: CallExpression[91,95]
            callee: Identifier[91,92] name="b"
            arguments: Identifier[93,94] name="a"
        alternate: ExpressionStatement[103,108]
          expression: CallExpression[103,107]
            callee: Identifier[103,104] name="b"
            arguments: Identifier[105,106] name="c"
      body[4]: ExpressionStatement[110,128]
        expression: ConditionalExpression[110,127]
          test: Identifier[110,111] name="a"
          consequent: AssignmentExpression[114,119] operator="="
            left: Identifier[114,115] name="x"
            right: Identifier[118,119] name="a"
          alternate: AssignmentExpression[122,127] operator="="
            left: Identifier[122,123] name="x"
            right: Identifier[126,127] name="c"
      body[5]: ExpressionStatement[130,148]
        expression: ConditionalExpression[130,147]
          test: Identifier[130,131] name="a"
          consequent: AssignmentExpression[134,139] operator="="
            left: Identifier[134,135] name="x"
            right: Identifier[138,139] name="c"
          alternate: AssignmentExpression[142,147] operator="="
            left: Identifier[142,143] name="x"
            right: Identifier[146,147] name="a"
      body[6]: IfStatement[150,178]
        test: Identifier[154,155] name="a"
        consequent: ExpressionStatement[157,163]
          expression: AssignmentExpression[157,162] operator="="
            left: Identifier[157,158] name="x"
            right: Identifier[161,162] name="a"
        alternate: ExpressionStatement[170,178]
          expression: AssignmentExpression[170,177] operator="="
            left: Identifier[170,171] name="x"
            right: CallExpression[174,177]
              callee: Identifier[174,175] name="c"
      body[7]: IfStatement[180,214]
        test: Identifier[184,185] name="a"
        consequent: ExpressionStatement[187,193]
          expression: AssignmentExpression[187,192] operator="="
            left: Identifier[187,188] name="x"
            right: Identifier[191,192] name="a"
        alternate: ExpressionStatement[200,214]
          expression: AssignmentExpression[200,213] operator="="
            left: Identifier[200,201] name="x"
            right: ConditionalExpression[204,213]
              test: Identifier[204,205] name="c"
              consequent: Literal[208,209] value=1 raw="1"
              alternate: Literal[212,213] value=2 raw="2"
      body[8]: ExpressionStatement[216,238]
        expression: ConditionalExpression[216,237]
          test: Identifier[216,217] name="a"
          consequent: AssignmentExpression[220,227] operator="="
            left: MemberExpression[220,223]
              object: Identifier[220,221] name="x"
              property: Identifier[222,223] name="y"
            right: Identifier[226,227] name="a"
          alternate: AssignmentExpression[230,237] operator="="
            left: MemberExpression[230,233]
              object: Identifier[230,231] name="x"
              property: Identifier[232,233] name="y"
            right: Identifier[236,237] name="c"
      body[9]: ReturnStatement[240,249]
        argument: Identifier[247,248] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, c, x) {
  a ? b(a) : b(c);
  a ? b(c) : b(a);
  a ? b(a) : b(c = 1);
  if (a) b(a); else b(c);
  a ? x = a : x = c;
  a ? x = c : x = a;
  if (a) x = a; else x = c();
  if (a) x = a; else x = c ? 1 : 2;
  a ? x.y = a : x.y = c;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b,c,x){a?b(a):b(c);a?b(c):b(a);a?b(a):b(c=1);if(a)b(a);else b(c);a?x=a:x=c;a?x=c:x=a;if(a)x=a;else x=c();if(a)x=a;else x=c?1:2;a?x.y=a:x.y=c;return x}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a,b,c,x){return b(a||c),b(a&&c),b(a?a:c=1),b(a||c),x=a||c,x=a&&c,x=a||c(),x=a?a:c?1:2,x.y=a||c,x}
```

## prints {"mode":"copy"}: code

```
function f(a, b, c, x) {
	a ? b(a) : b(c);
	a ? b(c) : b(a);
	a ? b(a) : b(c = 1);
	if (a) b(a);
	else b(c);
	a ? x = a : x = c;
	a ? x = c : x = a;
	if (a) x = a;
	else x = c();
	if (a) x = a;
	else x = c ? 1 : 2;
	a ? x.y = a : x.y = c;
	return x;
}

```
