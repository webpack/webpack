## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] )[8,9] {[10,11] if[13,15] ([16,17] name[17,18] )[18,19] continue[20,28] ;[28,29] if[31,33] ([34,35] name[35,36] )[36,37] continue[38,46] ;[46,47] }[48,49] for[50,53] ([54,55] ;[55,56] ;[56,57] )[57,58] {[59,60] if[62,64] ([65,66] name[66,67] )[67,68] break[69,74] ;[74,75] if[77,79] ([80,81] name[81,82] )[82,83] break[84,89] ;[89,90] }[91,92] function[93,101] name[102,103] ([103,104] )[104,105] {[106,107] if[109,111] ([112,113] name[113,114] )[114,115] {[116,117] if[120,122] ([123,124] name[124,125] )[125,126] return[127,133] ;[133,134] if[137,139] ([140,141] name[141,142] )[142,143] return[144,150] ;[150,151] }[153,154] else[155,159] name[160,161] ([161,162] )[162,163] ;[163,164] while[166,171] ([172,173] name[173,174] )[174,175] {[176,177] if[180,182] ([183,184] name[184,185] )[185,186] {[187,188] throw[192,197] name[198,199] ;[199,200] }[203,204] throw[207,212] name[213,214] ;[214,215] }[217,218] }[219,220] end=221
```

## parses: tree

```
Program[0,221] sourceType="module"
  body[0]: WhileStatement[0,49]
    test: Identifier[7,8] name="x"
    body: BlockStatement[10,49]
      body[0]: IfStatement[13,29]
        test: Identifier[17,18] name="a"
        consequent: ContinueStatement[20,29]
      body[1]: IfStatement[31,47]
        test: Identifier[35,36] name="b"
        consequent: ContinueStatement[38,47]
  body[1]: ForStatement[50,92]
    body: BlockStatement[59,92]
      body[0]: IfStatement[62,75]
        test: Identifier[66,67] name="a"
        consequent: BreakStatement[69,75]
      body[1]: IfStatement[77,90]
        test: Identifier[81,82] name="b"
        consequent: BreakStatement[84,90]
  body[2]: FunctionDeclaration[93,220]
    id: Identifier[102,103] name="f"
    body: BlockStatement[106,220]
      body[0]: IfStatement[109,164]
        test: Identifier[113,114] name="x"
        consequent: BlockStatement[116,154]
          body[0]: IfStatement[120,134]
            test: Identifier[124,125] name="a"
            consequent: ReturnStatement[127,134]
          body[1]: IfStatement[137,151]
            test: Identifier[141,142] name="b"
            consequent: ReturnStatement[144,151]
        alternate: ExpressionStatement[160,164]
          expression: CallExpression[160,163]
            callee: Identifier[160,161] name="z"
      body[1]: WhileStatement[166,218]
        test: Identifier[173,174] name="x"
        body: BlockStatement[176,218]
          body[0]: IfStatement[180,204]
            test: Identifier[184,185] name="y"
            consequent: BlockStatement[187,204]
              body: ThrowStatement[192,200]
                argument: Identifier[198,199] name="x"
          body[1]: ThrowStatement[207,215]
            argument: Identifier[213,214] name="x"
```

## prints {"mode":"beautify"}: code

```
while (x) {
  if (a) continue;
  if (b) continue;
}
for (;;) {
  if (a) break;
  if (b) break;
}
function f() {
  if (x) {
    if (a) return;
    if (b) return;
  } else z();
  while (x) {
    if (y) {
      throw x;
    }
    throw x;
  }
}
```

## prints {"mode":"minify"}: code

```
while(x){if(a)continue;if(b)continue}for(;;){if(a)break;if(b)break}function f(){if(x){if(a)return;if(b)return}else z();while(x){if(y){throw x}throw x}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
for(;x;)a||b;for(;!(a||b););function f(){if(x){if(a||b)return}else z();for(;x;)throw y,x}
```

## prints {"mode":"copy"}: code

```
while (x) {
	if (a) continue;
	if (b) continue;
}
for (;;) {
	if (a) break;
	if (b) break;
}
function f() {
	if (x) {
		if (a) return;
		if (b) return;
	} else z();
	while (x) {
		if (y) {
			throw x;
		}
		throw x;
	}
}

```
