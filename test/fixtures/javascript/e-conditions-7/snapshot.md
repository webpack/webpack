## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] if[20,22] ([23,24] name[24,25] )[25,26] name[27,28] ([28,29] name[29,30] )[30,31] ;[31,32] else[34,38] name[39,40] ([40,41] name[41,42] )[42,43] ;[43,44] }[45,46] function[47,55] name[56,57] ([57,58] name[58,59] ,[59,60] name[61,62] )[62,63] {[64,65] if[67,69] ([70,71] name[71,72] )[72,73] {[74,75] name[78,79] ([79,80] name[80,81] ,[81,82] num[83,84] )[84,85] ;[85,86] }[88,89] else[90,94] {[95,96] name[99,100] ([100,101] name[101,102] ,[102,103] num[104,105] )[105,106] ;[106,107] }[109,110] name[112,113] ([113,114] )[114,115] ;[115,116] }[117,118] function[119,127] name[128,129] ([129,130] name[130,131] ,[131,132] name[133,134] )[134,135] {[136,137] name[139,140] ?[141,142] new[143,146] name[147,148] ([148,149] num[149,150] )[150,151] :[152,153] new[154,157] name[158,159] ([159,160] num[160,161] )[161,162] ;[162,163] if[165,167] ([168,169] name[169,170] )[170,171] new[172,175] name[176,177] ([177,178] num[178,179] )[179,180] ;[180,181] else[183,187] new[188,191] name[192,193] ([193,194] num[194,195] )[195,196] ;[196,197] }[198,199] function[200,208] name[209,210] ([210,211] name[211,212] ,[212,213] name[214,215] )[215,216] {[217,218] if[220,222] ([223,224] name[224,225] ([225,226] )[226,227] )[227,228] name[229,230] ([230,231] name[231,232] )[232,233] ;[233,234] else[236,240] name[241,242] ([242,243] name[243,244] )[244,245] ;[245,246] if[248,250] ([251,252] name[252,253] )[253,254] name[255,256] ([256,257] name[257,258] )[258,259] ([259,260] num[260,261] )[261,262] ;[262,263] else[265,269] name[270,271] ([271,272] name[272,273] )[273,274] ([274,275] num[275,276] )[276,277] ;[277,278] if[280,282] ([283,284] name[284,285] )[285,286] name[287,288] ([288,289] name[289,290] ([290,291] )[291,292] ,[292,293] name[294,295] )[295,296] ;[296,297] else[299,303] name[304,305] ([305,306] name[306,307] ([307,308] )[308,309] ,[309,310] name[311,312] )[312,313] ;[313,314] }[315,316] end=317
```

## parses: tree

```
Program[0,317] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[14,15] name="e"
    body: BlockStatement[17,46]
      body: IfStatement[20,44]
        test: Identifier[24,25] name="e"
        consequent: ExpressionStatement[27,32]
          expression: CallExpression[27,31]
            callee: Identifier[27,28] name="o"
            arguments: Identifier[29,30] name="x"
        alternate: ExpressionStatement[39,44]
          expression: CallExpression[39,43]
            callee: Identifier[39,40] name="o"
            arguments: Identifier[41,42] name="y"
  body[1]: FunctionDeclaration[47,118]
    id: Identifier[56,57] name="g"
    params[0]: Identifier[58,59] name="o"
    params[1]: Identifier[61,62] name="e"
    body: BlockStatement[64,118]
      body[0]: IfStatement[67,110]
        test: Identifier[71,72] name="e"
        consequent: BlockStatement[74,89]
          body: ExpressionStatement[78,86]
            expression: CallExpression[78,85]
              callee: Identifier[78,79] name="o"
              arguments[0]: Identifier[80,81] name="x"
              arguments[1]: Literal[83,84] value=1 raw="1"
        alternate: BlockStatement[95,110]
          body: ExpressionStatement[99,107]
            expression: CallExpression[99,106]
              callee: Identifier[99,100] name="o"
              arguments[0]: Identifier[101,102] name="y"
              arguments[1]: Literal[104,105] value=1 raw="1"
      body[1]: ExpressionStatement[112,116]
        expression: CallExpression[112,115]
          callee: Identifier[112,113] name="h"
  body[2]: FunctionDeclaration[119,199]
    id: Identifier[128,129] name="k"
    params[0]: Identifier[130,131] name="o"
    params[1]: Identifier[133,134] name="e"
    body: BlockStatement[136,199]
      body[0]: ExpressionStatement[139,163]
        expression: ConditionalExpression[139,162]
          test: Identifier[139,140] name="e"
          consequent: NewExpression[143,151]
            callee: Identifier[147,148] name="o"
            arguments: Literal[149,150] value=1 raw="1"
          alternate: NewExpression[154,162]
            callee: Identifier[158,159] name="o"
            arguments: Literal[160,161] value=2 raw="2"
      body[1]: IfStatement[165,197]
        test: Identifier[169,170] name="e"
        consequent: ExpressionStatement[172,181]
          expression: NewExpression[172,180]
            callee: Identifier[176,177] name="o"
            arguments: Literal[178,179] value=1 raw="1"
        alternate: ExpressionStatement[188,197]
          expression: NewExpression[188,196]
            callee: Identifier[192,193] name="o"
            arguments: Literal[194,195] value=2 raw="2"
  body[3]: FunctionDeclaration[200,316]
    id: Identifier[209,210] name="l"
    params[0]: Identifier[211,212] name="o"
    params[1]: Identifier[214,215] name="e"
    body: BlockStatement[217,316]
      body[0]: IfStatement[220,246]
        test: CallExpression[224,227]
          callee: Identifier[224,225] name="e"
        consequent: ExpressionStatement[229,234]
          expression: CallExpression[229,233]
            callee: Identifier[229,230] name="o"
            arguments: Identifier[231,232] name="x"
        alternate: ExpressionStatement[241,246]
          expression: CallExpression[241,245]
            callee: Identifier[241,242] name="o"
            arguments: Identifier[243,244] name="y"
      body[1]: IfStatement[248,278]
        test: Identifier[252,253] name="e"
        consequent: ExpressionStatement[255,263]
          expression: CallExpression[255,262]
            callee: CallExpression[255,259]
              callee: Identifier[255,256] name="o"
              arguments: Identifier[257,258] name="x"
            arguments: Literal[260,261] value=1 raw="1"
        alternate: ExpressionStatement[270,278]
          expression: CallExpression[270,277]
            callee: CallExpression[270,274]
              callee: Identifier[270,271] name="o"
              arguments: Identifier[272,273] name="y"
            arguments: Literal[275,276] value=1 raw="1"
      body[2]: IfStatement[280,314]
        test: Identifier[284,285] name="e"
        consequent: ExpressionStatement[287,297]
          expression: CallExpression[287,296]
            callee: Identifier[287,288] name="o"
            arguments[0]: CallExpression[289,292]
              callee: Identifier[289,290] name="h"
            arguments[1]: Identifier[294,295] name="x"
        alternate: ExpressionStatement[304,314]
          expression: CallExpression[304,313]
            callee: Identifier[304,305] name="o"
            arguments[0]: CallExpression[306,309]
              callee: Identifier[306,307] name="h"
            arguments[1]: Identifier[311,312] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(o, e) {
  if (e) o(x); else o(y);
}
function g(o, e) {
  if (e) {
    o(x, 1);
  } else {
    o(y, 1);
  }
  h();
}
function k(o, e) {
  e ? new o(1) : new o(2);
  if (e) new o(1); else new o(2);
}
function l(o, e) {
  if (e()) o(x); else o(y);
  if (e) o(x)(1); else o(y)(1);
  if (e) o(h(), x); else o(h(), y);
}
```

## prints {"mode":"minify"}: code

```
function f(o,e){if(e)o(x);else o(y)}function g(o,e){if(e){o(x,1)}else{o(y,1)}h()}function k(o,e){e?new o(1):new o(2);if(e)new o(1);else new o(2)}function l(o,e){if(e())o(x);else o(y);if(e)o(x)(1);else o(y)(1);if(e)o(h(),x);else o(h(),y)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(o,e){o(e?x:y)}function g(o,e){o(e?x:y,1),h()}function k(o,e){new o(e?1:2),new o(e?1:2)}function l(o,e){e()?o(x):o(y),e?o(x)(1):o(y)(1),e?o(h(),x):o(h(),y)}
```

## prints {"mode":"copy"}: code

```
function f(o, e) {
	if (e) o(x);
	else o(y);
}
function g(o, e) {
	if (e) {
		o(x, 1);
	} else {
		o(y, 1);
	}
	h();
}
function k(o, e) {
	e ? new o(1) : new o(2);
	if (e) new o(1);
	else new o(2);
}
function l(o, e) {
	if (e()) o(x);
	else o(y);
	if (e) o(x)(1);
	else o(y)(1);
	if (e) o(h(), x);
	else o(h(), y);
}

```
