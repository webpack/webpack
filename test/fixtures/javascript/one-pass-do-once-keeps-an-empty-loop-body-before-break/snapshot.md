## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,28] )[28,29] {[30,31] if[33,35] ([36,37] name[37,38] )[38,39] {[40,41] do[44,46] {[47,48] for[52,55] ([56,57] var[57,60] name[61,62] =[63,64] num[65,66] ;[66,67] name[68,69] </>/<=/>=[70,71] num[72,73] ;[73,74] name[75,76] ++/--[76,78] )[78,79] {[80,81] }[81,82] break[86,91] ;[91,92] }[95,96] while[97,102] ([103,104] name[104,105] )[105,106] ;[106,107] }[109,110] name[112,115] .[115,116] name[116,120] ([120,121] name[121,122] )[122,123] ;[123,124] }[125,126] name[127,130] ([130,131] true[131,135] )[135,136] ;[136,137] name[138,141] ([141,142] false[142,147] )[147,148] ;[148,149] name[150,157] .[157,158] name[158,161] ([161,162] name[162,165] .[165,166] name[166,170] ([170,171] )[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,126]
    id: Identifier[23,26] name="run"
    params: Identifier[27,28] name="a"
    body: BlockStatement[30,126]
      body[0]: IfStatement[33,110]
        test: Identifier[37,38] name="a"
        consequent: BlockStatement[40,110]
          body: DoWhileStatement[44,107]
            body: BlockStatement[47,96]
              body[0]: ForStatement[52,82]
                init: VariableDeclaration[57,66] kind="var"
                  declarations: VariableDeclarator[61,66]
                    id: Identifier[61,62] name="i"
                    init: Literal[65,66] value=0 raw="0"
                test: BinaryExpression[68,73] operator="<"
                  left: Identifier[68,69] name="i"
                  right: Literal[72,73] value=1 raw="1"
                update: UpdateExpression[75,78] operator="++"
                  argument: Identifier[75,76] name="i"
                body: BlockStatement[80,82]
              body[1]: BreakStatement[86,92]
            test: Identifier[104,105] name="a"
      body[1]: ExpressionStatement[112,124]
        expression: CallExpression[112,123]
          callee: MemberExpression[112,120]
            object: Identifier[112,115] name="log"
            property: Identifier[116,120] name="push"
          arguments: Identifier[121,122] name="i"
  body[2]: ExpressionStatement[127,137]
    expression: CallExpression[127,136]
      callee: Identifier[127,130] name="run"
      arguments: Literal[131,135] value=true raw="true"
  body[3]: ExpressionStatement[138,149]
    expression: CallExpression[138,148]
      callee: Identifier[138,141] name="run"
      arguments: Literal[142,147] value=false raw="false"
  body[4]: ExpressionStatement[150,174]
    expression: CallExpression[150,173]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments: CallExpression[162,172]
        callee: MemberExpression[162,170]
          object: Identifier[162,165] name="log"
          property: Identifier[166,170] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(a) {
  if (a) {
    do {
      for (var i = 0; i < 1; i++) {}
      break;
    } while (a);
  }
  log.push(i);
}
run(true);
run(false);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(a){if(a){do{for(var i=0;i<1;i++){}break}while(a)}log.push(i)}run(true);run(false);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(a){if(a){for(var i=0;i<1;i++);}log.push(i)}run(!0),run(!1),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function run(o){if(o){for(var i=0;i<1;i++);}log.push(i)}run(!0),run(!1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(a) {
	if (a) {
		do {
			for (var i = 0; i < 1; i++) {}
			break;
		} while (a);
	}
	log.push(i);
}
run(true);
run(false);
console.log(log.join());

```
