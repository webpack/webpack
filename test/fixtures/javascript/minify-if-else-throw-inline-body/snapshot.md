## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] if[19,21] ([22,23] name[23,33] .[33,34] name[34,39] )[39,40] {[41,42] name[45,52] .[52,53] name[53,56] ([56,57] string[57,64|58,63]="debug" )[64,65] ;[65,66] throw[69,74] new[75,78] name[79,84] ([84,85] string[85,92|86,91]="debug" )[92,93] ;[93,94] }[96,97] else[98,102] {[103,104] throw[107,112] new[113,116] name[117,122] ([122,123] string[123,135|124,134]="unexpected" )[135,136] ;[136,137] }[139,140] }[141,142] function[143,151] name[152,157] ([157,158] )[158,159] {[160,161] if[163,165] ([166,167] name[167,177] .[177,178] name[178,183] )[183,184] {[185,186] name[189,196] .[196,197] name[197,200] ([200,201] string[201,208|202,207]="debug" )[208,209] ;[209,210] throw[213,218] new[219,222] name[223,228] ([228,229] string[229,236|230,235]="debug" )[236,237] ;[237,238] }[240,241] else[242,246] {[247,248] throw[251,256] new[257,260] name[261,266] ([266,267] string[267,274|268,273]="check" )[274,275] ;[275,276] }[278,279] }[280,281] function[282,290] name[291,295] ([295,296] )[296,297] {[298,299] if[301,303] ([304,305] name[305,315] .[315,316] name[316,321] )[321,322] name[323,330] .[330,331] name[331,334] ([334,335] string[335,341|336,340]="warn" )[341,342] ;[342,343] else[345,349] throw[350,355] new[356,359] name[360,365] ([365,366] string[366,372|367,371]="warn" )[372,373] ;[373,374] }[375,376] function[377,385] name[386,389] ([389,390] name[390,397] )[397,398] {[399,400] if[402,404] ([405,406] name[406,413] )[413,414] {[415,416] name[419,423] ([423,424] )[424,425] ;[425,426] }[428,429] if[431,433] ([434,435] name[435,442] )[442,443] {[444,445] name[448,453] ([453,454] )[454,455] ;[455,456] }[458,459] else[460,464] {[465,466] name[469,476] .[476,477] name[477,480] ([480,481] string[481,487|482,486]="skip" )[487,488] ;[488,489] }[491,492] if[494,496] ([497,498] name[498,505] )[505,506] {[507,508] name[511,515] ([515,516] )[516,517] ;[517,518] }[520,521] name[523,530] .[530,531] name[531,534] ([534,535] string[535,539|536,538]="ok" )[539,540] ;[540,541] }[542,543] name[544,547] ([547,548] false[548,553] )[553,554] ;[554,555] name[556,559] ([559,560] false[560,565] )[565,566] ;[566,567] end=568
```

## parses: tree

```
Program[0,568] sourceType="module"
  body[0]: FunctionDeclaration[0,142]
    id: Identifier[9,13] name="fail"
    body: BlockStatement[16,142]
      body: IfStatement[19,140]
        test: MemberExpression[23,39]
          object: Identifier[23,33] name="globalThis"
          property: Identifier[34,39] name="debug"
        consequent: BlockStatement[41,97]
          body[0]: ExpressionStatement[45,66]
            expression: CallExpression[45,65]
              callee: MemberExpression[45,56]
                object: Identifier[45,52] name="console"
                property: Identifier[53,56] name="log"
              arguments: Literal[57,64] value="debug" raw="\"debug\""
          body[1]: ThrowStatement[69,94]
            argument: NewExpression[75,93]
              callee: Identifier[79,84] name="Error"
              arguments: Literal[85,92] value="debug" raw="\"debug\""
        alternate: BlockStatement[103,140]
          body: ThrowStatement[107,137]
            argument: NewExpression[113,136]
              callee: Identifier[117,122] name="Error"
              arguments: Literal[123,135] value="unexpected" raw="\"unexpected\""
  body[1]: FunctionDeclaration[143,281]
    id: Identifier[152,157] name="check"
    body: BlockStatement[160,281]
      body: IfStatement[163,279]
        test: MemberExpression[167,183]
          object: Identifier[167,177] name="globalThis"
          property: Identifier[178,183] name="debug"
        consequent: BlockStatement[185,241]
          body[0]: ExpressionStatement[189,210]
            expression: CallExpression[189,209]
              callee: MemberExpression[189,200]
                object: Identifier[189,196] name="console"
                property: Identifier[197,200] name="log"
              arguments: Literal[201,208] value="debug" raw="\"debug\""
          body[1]: ThrowStatement[213,238]
            argument: NewExpression[219,237]
              callee: Identifier[223,228] name="Error"
              arguments: Literal[229,236] value="debug" raw="\"debug\""
        alternate: BlockStatement[247,279]
          body: ThrowStatement[251,276]
            argument: NewExpression[257,275]
              callee: Identifier[261,266] name="Error"
              arguments: Literal[267,274] value="check" raw="\"check\""
  body[2]: FunctionDeclaration[282,376]
    id: Identifier[291,295] name="warn"
    body: BlockStatement[298,376]
      body: IfStatement[301,374]
        test: MemberExpression[305,321]
          object: Identifier[305,315] name="globalThis"
          property: Identifier[316,321] name="debug"
        consequent: ExpressionStatement[323,343]
          expression: CallExpression[323,342]
            callee: MemberExpression[323,334]
              object: Identifier[323,330] name="console"
              property: Identifier[331,334] name="log"
            arguments: Literal[335,341] value="warn" raw="\"warn\""
        alternate: ThrowStatement[350,374]
          argument: NewExpression[356,373]
            callee: Identifier[360,365] name="Error"
            arguments: Literal[366,372] value="warn" raw="\"warn\""
  body[3]: FunctionDeclaration[377,543]
    id: Identifier[386,389] name="run"
    params: Identifier[390,397] name="enabled"
    body: BlockStatement[399,543]
      body[0]: IfStatement[402,429]
        test: Identifier[406,413] name="enabled"
        consequent: BlockStatement[415,429]
          body: ExpressionStatement[419,426]
            expression: CallExpression[419,425]
              callee: Identifier[419,423] name="fail"
      body[1]: IfStatement[431,492]
        test: Identifier[435,442] name="enabled"
        consequent: BlockStatement[444,459]
          body: ExpressionStatement[448,456]
            expression: CallExpression[448,455]
              callee: Identifier[448,453] name="check"
        alternate: BlockStatement[465,492]
          body: ExpressionStatement[469,489]
            expression: CallExpression[469,488]
              callee: MemberExpression[469,480]
                object: Identifier[469,476] name="console"
                property: Identifier[477,480] name="log"
              arguments: Literal[481,487] value="skip" raw="\"skip\""
      body[2]: IfStatement[494,521]
        test: Identifier[498,505] name="enabled"
        consequent: BlockStatement[507,521]
          body: ExpressionStatement[511,518]
            expression: CallExpression[511,517]
              callee: Identifier[511,515] name="warn"
      body[3]: ExpressionStatement[523,541]
        expression: CallExpression[523,540]
          callee: MemberExpression[523,534]
            object: Identifier[523,530] name="console"
            property: Identifier[531,534] name="log"
          arguments: Literal[535,539] value="ok" raw="\"ok\""
  body[4]: ExpressionStatement[544,555]
    expression: CallExpression[544,554]
      callee: Identifier[544,547] name="run"
      arguments: Literal[548,553] value=false raw="false"
  body[5]: ExpressionStatement[556,567]
    expression: CallExpression[556,566]
      callee: Identifier[556,559] name="run"
      arguments: Literal[560,565] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function fail() {
  if (globalThis.debug) {
    console.log("debug");
    throw new Error("debug");
  } else {
    throw new Error("unexpected");
  }
}
function check() {
  if (globalThis.debug) {
    console.log("debug");
    throw new Error("debug");
  } else {
    throw new Error("check");
  }
}
function warn() {
  if (globalThis.debug) console.log("warn"); else throw new Error("warn");
}
function run(enabled) {
  if (enabled) {
    fail();
  }
  if (enabled) {
    check();
  } else {
    console.log("skip");
  }
  if (enabled) {
    warn();
  }
  console.log("ok");
}
run(false);
run(false);
```

## prints {"mode":"minify"}: code

```
function fail(){if(globalThis.debug){console.log("debug");throw new Error("debug")}else{throw new Error("unexpected")}}function check(){if(globalThis.debug){console.log("debug");throw new Error("debug")}else{throw new Error("check")}}function warn(){if(globalThis.debug)console.log("warn");else throw new Error("warn")}function run(enabled){if(enabled){fail()}if(enabled){check()}else{console.log("skip")}if(enabled){warn()}console.log("ok")}run(false);run(false);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
function run(enabled){if(enabled){if(globalThis.debug){console.log("debug");throw Error("debug")}throw Error("unexpected")}if(enabled){if(globalThis.debug){console.log("debug");throw Error("debug")}throw Error("check")}else console.log("skip");if(enabled){if(!globalThis.debug)throw Error("warn");console.log("warn")}console.log("ok")}run(!1);run(!1);
```

## prints {"mode":"copy"}: code

```
function fail() {
	if (globalThis.debug) {
		console.log("debug");
		throw new Error("debug");
	} else {
		throw new Error("unexpected");
	}
}
function check() {
	if (globalThis.debug) {
		console.log("debug");
		throw new Error("debug");
	} else {
		throw new Error("check");
	}
}
function warn() {
	if (globalThis.debug) console.log("warn");
	else throw new Error("warn");
}
function run(enabled) {
	if (enabled) {
		fail();
	}
	if (enabled) {
		check();
	} else {
		console.log("skip");
	}
	if (enabled) {
		warn();
	}
	console.log("ok");
}
run(false);
run(false);

```
