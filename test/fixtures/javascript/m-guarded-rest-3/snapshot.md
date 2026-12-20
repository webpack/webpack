## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[17,18] if[20,22] ([23,24] name[24,28] )[28,29] return[30,36] ;[36,37] if[39,41] ([42,43] name[43,46] ([46,47] )[47,48] ||[49,51] num[52,53] )[53,54] {[55,56] ([59,60] ([60,61] )[61,62] =>[63,65] {[66,67] name[71,75] ([75,76] )[76,77] ;[77,78] }[81,82] )[82,83] ([83,84] )[84,85] ;[85,86] name[89,93] ([93,94] )[94,95] ;[95,96] }[98,99] }[100,101] function[102,110] name[111,112] ([112,113] name[113,117] )[117,118] {[119,120] if[122,124] ([125,126] name[126,130] )[130,131] name[132,133] ([133,134] )[134,135] ;[135,136] else[138,142] if[143,145] ([146,147] name[147,150] ([150,151] )[151,152] ||[153,155] num[156,157] )[157,158] {[159,160] ([163,164] ([164,165] )[165,166] =>[167,169] {[170,171] name[175,179] ([179,180] )[180,181] ;[181,182] }[185,186] )[186,187] ([187,188] )[188,189] ;[189,190] name[193,197] ([197,198] )[198,199] ;[199,200] }[202,203] }[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: FunctionDeclaration[0,101]
    id: Identifier[9,10] name="a"
    params: Identifier[11,15] name="skip"
    body: BlockStatement[17,101]
      body[0]: IfStatement[20,37]
        test: Identifier[24,28] name="skip"
        consequent: ReturnStatement[30,37]
      body[1]: IfStatement[39,99]
        test: LogicalExpression[43,53] operator="||"
          left: CallExpression[43,48]
            callee: Identifier[43,46] name="log"
          right: Literal[52,53] value=1 raw="1"
        consequent: BlockStatement[55,99]
          body[0]: ExpressionStatement[59,86]
            expression: CallExpression[59,85]
              callee: ArrowFunctionExpression[60,82]
                body: BlockStatement[66,82]
                  body: ExpressionStatement[71,78]
                    expression: CallExpression[71,77]
                      callee: Identifier[71,75] name="work"
          body[1]: ExpressionStatement[89,96]
            expression: CallExpression[89,95]
              callee: Identifier[89,93] name="done"
  body[1]: FunctionDeclaration[102,205]
    id: Identifier[111,112] name="b"
    params: Identifier[113,117] name="skip"
    body: BlockStatement[119,205]
      body: IfStatement[122,203]
        test: Identifier[126,130] name="skip"
        consequent: ExpressionStatement[132,136]
          expression: CallExpression[132,135]
            callee: Identifier[132,133] name="g"
        alternate: IfStatement[143,203]
          test: LogicalExpression[147,157] operator="||"
            left: CallExpression[147,152]
              callee: Identifier[147,150] name="log"
            right: Literal[156,157] value=1 raw="1"
          consequent: BlockStatement[159,203]
            body[0]: ExpressionStatement[163,190]
              expression: CallExpression[163,189]
                callee: ArrowFunctionExpression[164,186]
                  body: BlockStatement[170,186]
                    body: ExpressionStatement[175,182]
                      expression: CallExpression[175,181]
                        callee: Identifier[175,179] name="work"
            body[1]: ExpressionStatement[193,200]
              expression: CallExpression[193,199]
                callee: Identifier[193,197] name="done"
```

## prints {"mode":"beautify"}: code

```
function a(skip) {
  if (skip) return;
  if (log() || 1) {
    (
      () => {
        work();
      }
    )();
    done();
  }
}
function b(skip) {
  if (skip) g(); else if (log() || 1) {
    (
      () => {
        work();
      }
    )();
    done();
  }
}
```

## prints {"mode":"minify"}: code

```
function a(skip){if(skip)return;if(log()||1){(()=>{work()})();done()}}function b(skip){if(skip)g();else if(log()||1){(()=>{work()})();done()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(skip){if(!skip){log();{work(),done()}}}function b(skip){if(skip)g();else{log();{work(),done()}}}
```

## prints {"mode":"copy"}: code

```
function a(skip) {
	if (skip) return;
	if (log() || 1) {
		(() => {
			work();
		})();
		done();
	}
}
function b(skip) {
	if (skip) g();
	else if (log() || 1) {
		(() => {
			work();
		})();
		done();
	}
}

```
