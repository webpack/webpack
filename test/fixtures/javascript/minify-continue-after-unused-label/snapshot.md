## tokenizes: tokens

```
name[0,3] name[4,14] =[15,16] num[17,18] ;[18,19] name[20,23] name[24,29] ;[29,30] name[31,35] :[35,36] while[37,42] ([43,44] name[44,54] </>/<=/>=[55,56] num[57,58] )[58,59] {[60,61] try[63,66] {[67,68] if[71,73] ([74,75] name[75,85] ==/!=/===/!==[86,89] num[90,91] )[91,92] break[93,98] name[99,103] ;[103,104] }[106,107] finally[108,115] {[116,117] name[120,125] =[126,127] ++/--[128,130] name[130,140] ==/!=/===/!==[141,144] num[145,146] ;[146,147] }[149,150] name[152,158] :[158,159] {[160,161] if[164,166] ([167,168] name[168,173] )[173,174] continue[175,183] name[184,188] ;[188,189] name[192,199] .[199,200] name[200,203] ([203,204] name[204,214] )[214,215] ;[215,216] }[218,219] switch[221,227] ([228,229] name[229,236] .[236,237] name[237,240] ([240,241] string[241,249|242,248]="switch" )[249,250] )[250,251] {[252,253] case[256,260] num[261,262] :[262,263] continue[264,272] name[273,277] ;[277,278] }[280,281] }[282,283] name[285,289] :[289,290] {[291,292] if[294,296] ([297,298] name[298,308] )[308,309] break[310,315] name[316,320] ;[320,321] try[323,326] {[327,328] name[331,338] .[338,339] name[339,342] ([342,343] string[343,356|344,355]="unreachable" )[356,357] ;[357,358] }[360,361] finally[362,369] {[370,371] name[374,381] .[381,382] name[382,385] ([385,386] string[386,395|387,394]="finally" )[395,396] ;[396,397] }[399,400] }[401,402] name[403,410] .[410,411] name[411,414] ([414,415] name[415,425] )[425,426] ;[426,427] end=428
```

## parses: tree

```
Program[0,428] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="let"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,14] name="iterations"
      init: Literal[17,18] value=0 raw="0"
  body[1]: VariableDeclaration[20,30] kind="let"
    declarations: VariableDeclarator[24,29]
      id: Identifier[24,29] name="first"
  body[2]: LabeledStatement[31,283]
    label: Identifier[31,35] name="loop"
    body: WhileStatement[37,283]
      test: BinaryExpression[44,58] operator="<"
        left: Identifier[44,54] name="iterations"
        right: Literal[57,58] value=3 raw="3"
      body: BlockStatement[60,283]
        body[0]: TryStatement[63,150]
          block: BlockStatement[67,107]
            body: IfStatement[71,104]
              test: BinaryExpression[75,91] operator="==="
                left: Identifier[75,85] name="iterations"
                right: Literal[90,91] value=2 raw="2"
              consequent: BreakStatement[93,104]
                label: Identifier[99,103] name="loop"
          finalizer: BlockStatement[116,150]
            body: ExpressionStatement[120,147]
              expression: AssignmentExpression[120,146] operator="="
                left: Identifier[120,125] name="first"
                right: BinaryExpression[128,146] operator="==="
                  left: UpdateExpression[128,140] prefix operator="++"
                    argument: Identifier[130,140] name="iterations"
                  right: Literal[145,146] value=1 raw="1"
        body[1]: LabeledStatement[152,219]
          label: Identifier[152,158] name="unused"
          body: BlockStatement[160,219]
            body[0]: IfStatement[164,189]
              test: Identifier[168,173] name="first"
              consequent: ContinueStatement[175,189]
                label: Identifier[184,188] name="loop"
            body[1]: ExpressionStatement[192,216]
              expression: CallExpression[192,215]
                callee: MemberExpression[192,203]
                  object: Identifier[192,199] name="console"
                  property: Identifier[200,203] name="log"
                arguments: Identifier[204,214] name="iterations"
        body[2]: SwitchStatement[221,281]
          discriminant: CallExpression[229,250]
            callee: MemberExpression[229,240]
              object: Identifier[229,236] name="console"
              property: Identifier[237,240] name="log"
            arguments: Literal[241,249] value="switch" raw="\"switch\""
          cases: SwitchCase[256,278]
            test: Literal[261,262] value=1 raw="1"
            consequent: ContinueStatement[264,278]
              label: Identifier[273,277] name="loop"
  body[3]: LabeledStatement[285,402]
    label: Identifier[285,289] name="used"
    body: BlockStatement[291,402]
      body[0]: IfStatement[294,321]
        test: Identifier[298,308] name="iterations"
        consequent: BreakStatement[310,321]
          label: Identifier[316,320] name="used"
      body[1]: TryStatement[323,400]
        block: BlockStatement[327,361]
          body: ExpressionStatement[331,358]
            expression: CallExpression[331,357]
              callee: MemberExpression[331,342]
                object: Identifier[331,338] name="console"
                property: Identifier[339,342] name="log"
              arguments: Literal[343,356] value="unreachable" raw="\"unreachable\""
        finalizer: BlockStatement[370,400]
          body: ExpressionStatement[374,397]
            expression: CallExpression[374,396]
              callee: MemberExpression[374,385]
                object: Identifier[374,381] name="console"
                property: Identifier[382,385] name="log"
              arguments: Literal[386,395] value="finally" raw="\"finally\""
  body[4]: ExpressionStatement[403,427]
    expression: CallExpression[403,426]
      callee: MemberExpression[403,414]
        object: Identifier[403,410] name="console"
        property: Identifier[411,414] name="log"
      arguments: Identifier[415,425] name="iterations"
```

## prints {"mode":"beautify"}: code

```
let iterations = 0;
let first;
loop: while (iterations < 3) {
  try {
    if (iterations === 2) break loop;
  } finally {
    first = ++iterations === 1;
  }
  unused: {
    if (first) continue loop;
    console.log(iterations);
  }
  switch (console.log("switch")) {
    case 1:
      continue loop;
  }
}

used: {
  if (iterations) break used;
  try {
    console.log("unreachable");
  } finally {
    console.log("finally");
  }
}
console.log(iterations);
```

## prints {"mode":"minify"}: code

```
let iterations=0;let first;loop:while(iterations<3){try{if(iterations===2)break loop}finally{first=++iterations===1}unused:{if(first)continue loop;console.log(iterations)}switch(console.log("switch")){case 1:continue loop}}used:{if(iterations)break used;try{console.log("unreachable")}finally{console.log("finally")}}console.log(iterations);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let iterations=0,first;for(;iterations<3;){try{if(iterations===2)break}finally{first=++iterations===1}first||(console.log(iterations),console.log("switch"))}if(!iterations)try{console.log("unreachable")}finally{console.log("finally")}console.log(iterations);
```

## prints {"mode":"copy"}: code

```
let iterations = 0;
let first;
loop: while (iterations < 3) {
	try {
		if (iterations === 2) break loop;
	} finally {
		first = ++iterations === 1;
	}
	unused: {
		if (first) continue loop;
		console.log(iterations);
	}
	switch (console.log("switch")) {
		case 1: continue loop;
	}
}

used: {
	if (iterations) break used;
	try {
		console.log("unreachable");
	} finally {
		console.log("finally");
	}
}
console.log(iterations);

```
