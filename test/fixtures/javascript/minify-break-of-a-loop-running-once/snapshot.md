## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] do[37,39] {[40,41] if[44,46] ([47,48] name[48,52] )[52,53] break[54,59] ;[59,60] name[63,66] .[66,67] name[67,71] ([71,72] string[72,77|73,76]="ran" )[77,78] ;[78,79] }[81,82] while[83,88] ([89,90] false[90,95] )[95,96] ;[96,97] }[98,99] function[100,108] name[109,117] ([117,118] )[118,119] {[120,121] var[123,126] name[127,135] =[136,137] name[138,142] ;[142,143] return[145,151] name[152,160] ?.[160,162] ([162,163] string[163,175|164,174]="typeof log" )[175,176] ;[176,177] }[178,179] name[180,184] ([184,185] num[185,186] )[186,187] ;[187,188] name[189,193] ([193,194] num[194,195] )[195,196] ;[196,197] name[198,201] .[201,202] name[202,206] ([206,207] name[207,215] ([215,216] )[216,217] )[217,218] ;[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,235] .[235,236] name[236,240] ([240,241] )[241,242] )[242,243] ;[243,244] end=245
```

## parses: tree

```
Program[0,245] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,99]
    id: Identifier[23,27] name="once"
    params: Identifier[28,32] name="skip"
    body: BlockStatement[34,99]
      body: DoWhileStatement[37,97]
        body: BlockStatement[40,82]
          body[0]: IfStatement[44,60]
            test: Identifier[48,52] name="skip"
            consequent: BreakStatement[54,60]
          body[1]: ExpressionStatement[63,79]
            expression: CallExpression[63,78]
              callee: MemberExpression[63,71]
                object: Identifier[63,66] name="log"
                property: Identifier[67,71] name="push"
              arguments: Literal[72,77] value="ran" raw="\"ran\""
        test: Literal[90,95] value=false raw="false"
  body[2]: FunctionDeclaration[100,179]
    id: Identifier[109,117] name="viaAlias"
    body: BlockStatement[120,179]
      body[0]: VariableDeclaration[123,143] kind="var"
        declarations: VariableDeclarator[127,142]
          id: Identifier[127,135] name="indirect"
          init: Identifier[138,142] name="eval"
      body[1]: ReturnStatement[145,177]
        argument: ChainExpression[152,176]
          expression: CallExpression[152,176] optional
            callee: Identifier[152,160] name="indirect"
            arguments: Literal[163,175] value="typeof log" raw="\"typeof log\""
  body[3]: ExpressionStatement[180,188]
    expression: CallExpression[180,187]
      callee: Identifier[180,184] name="once"
      arguments: Literal[185,186] value=0 raw="0"
  body[4]: ExpressionStatement[189,197]
    expression: CallExpression[189,196]
      callee: Identifier[189,193] name="once"
      arguments: Literal[194,195] value=1 raw="1"
  body[5]: ExpressionStatement[198,219]
    expression: CallExpression[198,218]
      callee: MemberExpression[198,206]
        object: Identifier[198,201] name="log"
        property: Identifier[202,206] name="push"
      arguments: CallExpression[207,217]
        callee: Identifier[207,215] name="viaAlias"
  body[6]: ExpressionStatement[220,244]
    expression: CallExpression[220,243]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments: CallExpression[232,242]
        callee: MemberExpression[232,240]
          object: Identifier[232,235] name="log"
          property: Identifier[236,240] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function once(skip) {
  do {
    if (skip) break;
    log.push("ran");
  } while (false);
}
function viaAlias() {
  var indirect = eval;
  return indirect?.("typeof log");
}
once(0);
once(1);
log.push(viaAlias());
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function once(skip){do{if(skip)break;log.push("ran")}while(false)}function viaAlias(){var indirect=eval;return indirect?.("typeof log")}once(0);once(1);log.push(viaAlias());console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function once(skip){skip||log.push("ran")}function viaAlias(){return eval?.("typeof log")}once(0),once(1),log.push(viaAlias()),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function once(skip){skip||log.push(`ran`)}function viaAlias(){return eval?.(`typeof log`)}once(0),once(1),log.push(viaAlias()),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function once(skip) {
	do {
		if (skip) break;
		log.push("ran");
	} while (false);
}
function viaAlias() {
	var indirect = eval;
	return indirect?.("typeof log");
}
once(0);
once(1);
log.push(viaAlias());
console.log(log.join());

```
