## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] true[11,15] ;[15,16] function[17,25] name[26,31] ([31,32] )[32,33] {[34,35] name[37,44] .[44,45] name[45,48] ([48,49] name[49,53] )[53,54] ;[54,55] return[57,63] name[64,68] ;[68,69] }[70,71] function[72,80] name[81,85] ([85,86] )[86,87] {[88,89] throw[91,96] name[97,102] ([102,103] string[103,109|104,108]="loop" )[109,110] ;[110,111] }[112,113] try[114,117] {[118,119] ([121,122] function[122,130] ([131,132] )[132,133] {[134,135] if[138,140] ([141,142] name[142,147] ([147,148] )[148,149] )[149,150] return[151,157] num[158,159] ;[159,160] for[163,166] ([167,168] ;[168,169] ;[169,170] )[170,171] name[172,176] ([176,177] )[177,178] ;[178,179] }[181,182] )[182,183] ([183,184] )[184,185] ;[185,186] name[188,192] =[193,194] false[195,200] ;[200,201] ([203,204] function[204,212] ([213,214] )[214,215] {[216,217] if[220,222] ([223,224] name[224,229] ([229,230] )[230,231] )[231,232] return[233,239] num[240,241] ;[241,242] for[245,248] ([249,250] ;[250,251] ;[251,252] )[252,253] name[254,258] ([258,259] )[259,260] ;[260,261] }[263,264] )[264,265] ([265,266] )[266,267] ;[267,268] }[269,270] catch[271,276] ([277,278] name[278,283] )[283,284] {[285,286] name[288,295] .[295,296] name[296,299] ([299,300] name[300,305] .[305,306] name[306,313] )[313,314] ;[314,315] }[316,317] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,8] name="stop"
      init: Literal[11,15] value=true raw="true"
  body[1]: FunctionDeclaration[17,71]
    id: Identifier[26,31] name="check"
    body: BlockStatement[34,71]
      body[0]: ExpressionStatement[37,55]
        expression: CallExpression[37,54]
          callee: MemberExpression[37,48]
            object: Identifier[37,44] name="console"
            property: Identifier[45,48] name="log"
          arguments: Identifier[49,53] name="stop"
      body[1]: ReturnStatement[57,69]
        argument: Identifier[64,68] name="stop"
  body[2]: FunctionDeclaration[72,113]
    id: Identifier[81,85] name="fail"
    body: BlockStatement[88,113]
      body: ThrowStatement[91,111]
        argument: CallExpression[97,110]
          callee: Identifier[97,102] name="Error"
          arguments: Literal[103,109] value="loop" raw="\"loop\""
  body[3]: TryStatement[114,317]
    block: BlockStatement[118,270]
      body[0]: ExpressionStatement[121,186]
        expression: CallExpression[121,185]
          callee: FunctionExpression[122,182]
            body: BlockStatement[134,182]
              body[0]: IfStatement[138,160]
                test: CallExpression[142,149]
                  callee: Identifier[142,147] name="check"
                consequent: ReturnStatement[151,160]
                  argument: Literal[158,159] value=1 raw="1"
              body[1]: ForStatement[163,179]
                body: ExpressionStatement[172,179]
                  expression: CallExpression[172,178]
                    callee: Identifier[172,176] name="fail"
      body[1]: ExpressionStatement[188,201]
        expression: AssignmentExpression[188,200] operator="="
          left: Identifier[188,192] name="stop"
          right: Literal[195,200] value=false raw="false"
      body[2]: ExpressionStatement[203,268]
        expression: CallExpression[203,267]
          callee: FunctionExpression[204,264]
            body: BlockStatement[216,264]
              body[0]: IfStatement[220,242]
                test: CallExpression[224,231]
                  callee: Identifier[224,229] name="check"
                consequent: ReturnStatement[233,242]
                  argument: Literal[240,241] value=1 raw="1"
              body[1]: ForStatement[245,261]
                body: ExpressionStatement[254,261]
                  expression: CallExpression[254,260]
                    callee: Identifier[254,258] name="fail"
    handler: CatchClause[271,317]
      param: Identifier[278,283] name="error"
      body: BlockStatement[285,317]
        body: ExpressionStatement[288,315]
          expression: CallExpression[288,314]
            callee: MemberExpression[288,299]
              object: Identifier[288,295] name="console"
              property: Identifier[296,299] name="log"
            arguments: MemberExpression[300,313]
              object: Identifier[300,305] name="error"
              property: Identifier[306,313] name="message"
```

## prints {"mode":"beautify"}: code

```
let stop = true;
function check() {
  console.log(stop);
  return stop;
}
function fail() {
  throw Error("loop");
}
try {
  (
    function () {
      if (check()) return 1;
      for (;;) fail();
    }
  )();
  stop = false;
  (
    function () {
      if (check()) return 1;
      for (;;) fail();
    }
  )();
} catch (error) {
  console.log(error.message);
}
```

## prints {"mode":"minify"}: code

```
let stop=true;function check(){console.log(stop);return stop}function fail(){throw Error("loop")}try{(function(){if(check())return 1;for(;;)fail()})();stop=false;(function(){if(check())return 1;for(;;)fail()})()}catch(error){console.log(error.message)}
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
let stop=!0;function check(){return console.log(stop),stop}function fail(){throw Error("loop")}try{!function(){if(!check())for(;;)fail()}(),stop=!1,function(){if(!check())for(;;)fail()}()}catch(o){console.log(o.message)}
```

## prints {"mode":"copy"}: code

```
let stop = true;
function check() {
	console.log(stop);
	return stop;
}
function fail() {
	throw Error("loop");
}
try {
	(function () {
		if (check()) return 1;
		for (;;) fail();
	})();
	stop = false;
	(function () {
		if (check()) return 1;
		for (;;) fail();
	})();
} catch (error) {
	console.log(error.message);
}

```
