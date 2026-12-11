## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[17,19] ([20,21] name[21,22] ==/!=/===/!==[23,25] null[26,30] )[30,31] name[32,33] .[33,34] name[34,35] ([35,36] )[36,37] ;[37,38] }[39,40] function[41,49] name[50,51] ([51,52] name[52,53] )[53,54] {[55,56] if[58,60] ([61,62] name[62,63] ==/!=/===/!==[64,66] null[67,71] )[71,72] ;[72,73] else[75,79] name[80,81] .[81,82] name[82,83] ([83,84] )[84,85] ;[85,86] if[88,90] ([91,92] null[92,96] ==/!=/===/!==[97,99] name[100,101] )[101,102] {[103,104] name[107,108] ([108,109] num[109,110] )[110,111] ;[111,112] }[114,115] name[117,118] ([118,119] )[119,120] ;[120,121] }[122,123] function[124,132] name[133,134] ([134,135] name[135,136] ,[136,137] name[138,139] )[139,140] {[141,142] if[144,146] ([147,148] name[148,149] )[149,150] return[151,157] ;[157,158] if[160,162] ([163,164] name[164,165] ==/!=/===/!==[166,168] null[169,173] )[173,174] name[175,176] .[176,177] name[177,178] ([178,179] )[179,180] ;[180,181] }[182,183] function[184,192] name[193,194] ([194,195] name[195,196] ,[196,197] name[198,199] )[199,200] {[201,202] if[204,206] ([207,208] name[208,209] )[209,210] if[211,213] ([214,215] name[215,216] ==/!=/===/!==[217,219] null[220,224] )[224,225] name[226,227] .[227,228] name[228,229] ([229,230] )[230,231] ;[231,232] if[234,236] ([237,238] name[238,239] ==/!=/===/!==[240,242] null[243,247] )[247,248] name[249,250] .[250,251] name[251,252] =[253,254] num[255,256] ;[256,257] if[259,261] ([262,263] name[263,264] ==/!=/===/!==[265,267] null[268,272] )[272,273] name[274,275] .[275,276] name[276,277] ([277,278] )[278,279] ;[279,280] }[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,40]
      body: IfStatement[17,38]
        test: BinaryExpression[21,30] operator="!="
          left: Identifier[21,22] name="a"
          right: Literal[26,30] raw="null"
        consequent: ExpressionStatement[32,38]
          expression: CallExpression[32,37]
            callee: MemberExpression[32,35]
              object: Identifier[32,33] name="a"
              property: Identifier[34,35] name="b"
  body[1]: FunctionDeclaration[41,123]
    id: Identifier[50,51] name="g"
    params: Identifier[52,53] name="a"
    body: BlockStatement[55,123]
      body[0]: IfStatement[58,86]
        test: BinaryExpression[62,71] operator="=="
          left: Identifier[62,63] name="a"
          right: Literal[67,71] raw="null"
        consequent: EmptyStatement[72,73]
        alternate: ExpressionStatement[80,86]
          expression: CallExpression[80,85]
            callee: MemberExpression[80,83]
              object: Identifier[80,81] name="a"
              property: Identifier[82,83] name="b"
      body[1]: IfStatement[88,115]
        test: BinaryExpression[92,101] operator="!="
          left: Literal[92,96] raw="null"
          right: Identifier[100,101] name="a"
        consequent: BlockStatement[103,115]
          body: ExpressionStatement[107,112]
            expression: CallExpression[107,111]
              callee: Identifier[107,108] name="a"
              arguments: Literal[109,110] value=1 raw="1"
      body[2]: ExpressionStatement[117,121]
        expression: CallExpression[117,120]
          callee: Identifier[117,118] name="h"
  body[2]: FunctionDeclaration[124,183]
    id: Identifier[133,134] name="k"
    params[0]: Identifier[135,136] name="a"
    params[1]: Identifier[138,139] name="t"
    body: BlockStatement[141,183]
      body[0]: IfStatement[144,158]
        test: Identifier[148,149] name="t"
        consequent: ReturnStatement[151,158]
      body[1]: IfStatement[160,181]
        test: BinaryExpression[164,173] operator="!="
          left: Identifier[164,165] name="a"
          right: Literal[169,173] raw="null"
        consequent: ExpressionStatement[175,181]
          expression: CallExpression[175,180]
            callee: MemberExpression[175,178]
              object: Identifier[175,176] name="a"
              property: Identifier[177,178] name="b"
  body[3]: FunctionDeclaration[184,282]
    id: Identifier[193,194] name="l"
    params[0]: Identifier[195,196] name="a"
    params[1]: Identifier[198,199] name="t"
    body: BlockStatement[201,282]
      body[0]: IfStatement[204,232]
        test: Identifier[208,209] name="t"
        consequent: IfStatement[211,232]
          test: BinaryExpression[215,224] operator="!="
            left: Identifier[215,216] name="a"
            right: Literal[220,224] raw="null"
          consequent: ExpressionStatement[226,232]
            expression: CallExpression[226,231]
              callee: MemberExpression[226,229]
                object: Identifier[226,227] name="a"
                property: Identifier[228,229] name="b"
      body[1]: IfStatement[234,257]
        test: BinaryExpression[238,247] operator="!="
          left: Identifier[238,239] name="a"
          right: Literal[243,247] raw="null"
        consequent: ExpressionStatement[249,257]
          expression: AssignmentExpression[249,256] operator="="
            left: MemberExpression[249,252]
              object: Identifier[249,250] name="a"
              property: Identifier[251,252] name="b"
            right: Literal[255,256] value=1 raw="1"
      body[2]: IfStatement[259,280]
        test: BinaryExpression[263,272] operator="!="
          left: Identifier[263,264] name="a"
          right: Literal[268,272] raw="null"
        consequent: ExpressionStatement[274,280]
          expression: CallExpression[274,279]
            callee: MemberExpression[274,277]
              object: Identifier[274,275] name="b"
              property: Identifier[276,277] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a != null) a.b();
}
function g(a) {
  if (a == null) ; else a.b();
  if (null != a) {
    a(1);
  }
  h();
}
function k(a, t) {
  if (t) return;
  if (a != null) a.b();
}
function l(a, t) {
  if (t) if (a != null) a.b();
  if (a != null) a.b = 1;
  if (a != null) b.c();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a!=null)a.b()}function g(a){if(a==null);else a.b();if(null!=a){a(1)}h()}function k(a,t){if(t)return;if(a!=null)a.b()}function l(a,t){if(t)if(a!=null)a.b();if(a!=null)a.b=1;if(a!=null)b.c()}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function f(a){a?.b()}function g(a){a?.b(),a?.(1),h()}function k(a,t){if(!t&&a!=null)a.b()}function l(a,t){if(t&&a!=null)a.b();if(a!=null)a.b=1;if(a!=null)b.c()}
```

## prints {"mode":"copy"}: code

```
function f(a) {
	if (a != null) a.b();
}
function g(a) {
	if (a == null);
	else a.b();
	if (null != a) {
		a(1);
	}
	h();
}
function k(a, t) {
	if (t) return;
	if (a != null) a.b();
}
function l(a, t) {
	if (t) if (a != null) a.b();
	if (a != null) a.b = 1;
	if (a != null) b.c();
}

```
