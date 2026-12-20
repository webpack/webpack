## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] string[44,47|45,46]="a" +/-[48,49] name[50,55] )[55,56] ;[56,57] return[59,65] name[66,71] ;[71,72] }[73,74] function[75,83] name[84,88] ([88,89] name[89,90] ,[90,91] name[92,93] )[93,94] {[95,96] for[98,101] ([102,103] var[103,106] name[107,108] =[109,110] num[111,112] ;[112,113] name[114,115] </>/<=/>=[116,117] num[118,119] ;[119,120] name[121,122] ++/--[122,124] )[124,125] {[126,127] name[130,133] .[133,134] name[134,138] ([138,139] name[139,140] )[140,141] ;[141,142] if[145,147] ([148,149] name[149,150] ([150,151] name[151,152] )[152,153] )[153,154] {[155,156] continue[160,168] ;[168,169] }[172,173] else[174,178] if[179,181] ([182,183] name[183,184] ([184,185] name[185,186] )[186,187] )[187,188] {[189,190] name[194,197] .[197,198] name[198,202] ([202,203] string[203,206|204,205]="z" )[206,207] ;[207,208] continue[212,220] ;[220,221] }[224,225] else[226,230] {[231,232] continue[236,244] ;[244,245] }[248,249] }[251,252] }[253,254] name[255,259] ([259,260] num[260,261] ,[261,262] num[263,264] )[264,265] ;[265,266] name[267,271] ([271,272] num[272,273] ,[273,274] num[275,276] )[276,277] ;[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[291,294] .[294,295] name[295,299] ([299,300] )[300,301] )[301,302] ;[302,303] end=304
```

## parses: tree

```
Program[0,304] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,74]
    id: Identifier[23,24] name="a"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,74]
      body[0]: ExpressionStatement[35,57]
        expression: CallExpression[35,56]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: BinaryExpression[44,55] operator="+"
            left: Literal[44,47] value="a" raw="\"a\""
            right: Identifier[50,55] name="value"
      body[1]: ReturnStatement[59,72]
        argument: Identifier[66,71] name="value"
  body[2]: FunctionDeclaration[75,254]
    id: Identifier[84,88] name="loop"
    params[0]: Identifier[89,90] name="t"
    params[1]: Identifier[92,93] name="u"
    body: BlockStatement[95,254]
      body: ForStatement[98,252]
        init: VariableDeclaration[103,112] kind="var"
          declarations: VariableDeclarator[107,112]
            id: Identifier[107,108] name="i"
            init: Literal[111,112] value=0 raw="0"
        test: BinaryExpression[114,119] operator="<"
          left: Identifier[114,115] name="i"
          right: Literal[118,119] value=2 raw="2"
        update: UpdateExpression[121,124] operator="++"
          argument: Identifier[121,122] name="i"
        body: BlockStatement[126,252]
          body[0]: ExpressionStatement[130,142]
            expression: CallExpression[130,141]
              callee: MemberExpression[130,138]
                object: Identifier[130,133] name="log"
                property: Identifier[134,138] name="push"
              arguments: Identifier[139,140] name="i"
          body[1]: IfStatement[145,249]
            test: CallExpression[149,153]
              callee: Identifier[149,150] name="a"
              arguments: Identifier[151,152] name="t"
            consequent: BlockStatement[155,173]
              body: ContinueStatement[160,169]
            alternate: IfStatement[179,249]
              test: CallExpression[183,187]
                callee: Identifier[183,184] name="a"
                arguments: Identifier[185,186] name="u"
              consequent: BlockStatement[189,225]
                body[0]: ExpressionStatement[194,208]
                  expression: CallExpression[194,207]
                    callee: MemberExpression[194,202]
                      object: Identifier[194,197] name="log"
                      property: Identifier[198,202] name="push"
                    arguments: Literal[203,206] value="z" raw="\"z\""
                body[1]: ContinueStatement[212,221]
              alternate: BlockStatement[231,249]
                body: ContinueStatement[236,245]
  body[3]: ExpressionStatement[255,266]
    expression: CallExpression[255,265]
      callee: Identifier[255,259] name="loop"
      arguments[0]: Literal[260,261] value=0 raw="0"
      arguments[1]: Literal[263,264] value=1 raw="1"
  body[4]: ExpressionStatement[267,278]
    expression: CallExpression[267,277]
      callee: Identifier[267,271] name="loop"
      arguments[0]: Literal[272,273] value=1 raw="1"
      arguments[1]: Literal[275,276] value=0 raw="0"
  body[5]: ExpressionStatement[279,303]
    expression: CallExpression[279,302]
      callee: MemberExpression[279,290]
        object: Identifier[279,286] name="console"
        property: Identifier[287,290] name="log"
      arguments: CallExpression[291,301]
        callee: MemberExpression[291,299]
          object: Identifier[291,294] name="log"
          property: Identifier[295,299] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function a(value) {
  log.push("a" + value);
  return value;
}
function loop(t, u) {
  for (var i = 0; i < 2; i++) {
    log.push(i);
    if (a(t)) {
      continue;
    } else if (a(u)) {
      log.push("z");
      continue;
    } else {
      continue;
    }
  }
}
loop(0, 1);
loop(1, 0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function a(value){log.push("a"+value);return value}function loop(t,u){for(var i=0;i<2;i++){log.push(i);if(a(t)){continue}else if(a(u)){log.push("z");continue}else{continue}}}loop(0,1);loop(1,0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function a(o){return log.push("a"+o),o}function loop(o,l){for(var u=0;u<2;u++)log.push(u),a(o)||a(l)&&log.push("z")}loop(0,1),loop(1,0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function a(value) {
	log.push("a" + value);
	return value;
}
function loop(t, u) {
	for (var i = 0; i < 2; i++) {
		log.push(i);
		if (a(t)) {
			continue;
		} else if (a(u)) {
			log.push("z");
			continue;
		} else {
			continue;
		}
	}
}
loop(0, 1);
loop(1, 0);
console.log(log.join());

```
