## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,87|16,87|14,16]// function[88,96] name[97,101] ([101,102] name[102,103] )[103,104] {[105,106] switch[108,114] ([115,116] name[116,117] )[117,118] {[119,120] case[123,127] num[128,129] :[129,130] name[134,137] .[137,138] name[138,142] ([142,143] string[143,149|144,148]="zero" )[149,150] ;[150,151] break[155,160] ;[160,161] case[164,168] num[169,170] :[170,171] case[174,178] num[179,180] :[180,181] case[184,188] num[189,190] :[190,191] default[194,201] :[201,202] name[206,209] .[209,210] name[210,214] ([214,215] string[215,222|216,221]="other" )[222,223] ;[223,224] }[226,227] }[228,229] name[230,234] ([234,235] num[235,236] )[236,237] ;[237,238] name[239,243] ([243,244] num[244,245] )[245,246] ;[246,247] name[248,252] ([252,253] num[253,254] )[254,255] ;[255,256] name[257,261] ([261,262] string[262,265|263,264]="0" )[265,266] ;[266,267] name[268,275] .[275,276] name[276,279] ([279,280] name[280,284] .[284,285] name[285,294] ([294,295] name[295,298] )[298,299] )[299,300] ;[300,301] end=302
```

## parses: tree

```
Program[0,302] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[88,229]
    id: Identifier[97,101] name="pick"
    params: Identifier[102,103] name="x"
    body: BlockStatement[105,229]
      body: SwitchStatement[108,227]
        discriminant: Identifier[116,117] name="x"
        cases[0]: SwitchCase[123,161]
          test: Literal[128,129] value=0 raw="0"
          consequent[0]: ExpressionStatement[134,151]
            expression: CallExpression[134,150]
              callee: MemberExpression[134,142]
                object: Identifier[134,137] name="log"
                property: Identifier[138,142] name="push"
              arguments: Literal[143,149] value="zero" raw="\"zero\""
          consequent[1]: BreakStatement[155,161]
        cases[1]: SwitchCase[164,171]
          test: Literal[169,170] value=1 raw="1"
        cases[2]: SwitchCase[174,181]
          test: Literal[179,180] value=2 raw="2"
        cases[3]: SwitchCase[184,191]
          test: Literal[189,190] value=3 raw="3"
        cases[4]: SwitchCase[194,224]
          consequent: ExpressionStatement[206,224]
            expression: CallExpression[206,223]
              callee: MemberExpression[206,214]
                object: Identifier[206,209] name="log"
                property: Identifier[210,214] name="push"
              arguments: Literal[215,222] value="other" raw="\"other\""
  body[2]: ExpressionStatement[230,238]
    expression: CallExpression[230,237]
      callee: Identifier[230,234] name="pick"
      arguments: Literal[235,236] value=0 raw="0"
  body[3]: ExpressionStatement[239,247]
    expression: CallExpression[239,246]
      callee: Identifier[239,243] name="pick"
      arguments: Literal[244,245] value=1 raw="1"
  body[4]: ExpressionStatement[248,256]
    expression: CallExpression[248,255]
      callee: Identifier[248,252] name="pick"
      arguments: Literal[253,254] value=3 raw="3"
  body[5]: ExpressionStatement[257,267]
    expression: CallExpression[257,266]
      callee: Identifier[257,261] name="pick"
      arguments: Literal[262,265] value="0" raw="\"0\""
  body[6]: ExpressionStatement[268,301]
    expression: CallExpression[268,300]
      callee: MemberExpression[268,279]
        object: Identifier[268,275] name="console"
        property: Identifier[276,279] name="log"
      arguments: CallExpression[280,299]
        callee: MemberExpression[280,294]
          object: Identifier[280,284] name="JSON"
          property: Identifier[285,294] name="stringify"
        arguments: Identifier[295,298] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function pick(x) {
  switch (x) {
    case 0:
    log.push("zero");
    break;
    case 1:
    case 2:
    case 3:
    default:
    log.push("other");
  }
}
pick(0);
pick(1);
pick(3);
pick("0");
console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
var log=[];function pick(x){switch(x){case 0:log.push("zero");break;case 1:case 2:case 3:default:log.push("other")}}pick(0);pick(1);pick(3);pick("0");console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function pick(x){x===0?log.push("zero"):log.push("other")}pick(0),pick(1),pick(3),pick("0"),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function pick(x){x===0?log.push(`zero`):log.push(`other`)}pick(0),pick(1),pick(3),pick(`0`),console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
var log = [];
// Cases falling through to the default, however many, print as one test.
function pick(x) {
	switch (x) {
		case 0:
			log.push("zero");
			break;
		case 1:
		case 2:
		case 3:
		default:
			log.push("other");
	}
}
pick(0);
pick(1);
pick(3);
pick("0");
console.log(JSON.stringify(log));

```
