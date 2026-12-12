## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] name[31,35] .[35,36] name[36,40] ([40,41] num[41,42] )[42,43] ;[43,44] }[45,46] function[47,55] name[56,57] ([57,58] name[58,59] )[59,60] {[61,62] if[64,66] ([67,68] name[68,69] )[69,70] switch[73,79] ([80,81] string[81,86|82,85]="bar" )[86,87] {[88,89] default[93,100] :[100,101] case[105,109] num[110,111] :[111,112] break[117,122] ;[122,123] case[127,131] num[132,133] :[133,134] break[139,144] ;[144,145] {[150,151] var[157,160] name[161,162] =[163,164] name[165,166] ([166,167] )[167,168] ;[168,169] }[174,175] }[178,179] return[181,187] ([188,189] name[189,190] =[191,192] num[193,194] )[194,195] ;[195,196] }[197,198] function[199,207] name[208,209] ([209,210] name[210,211] )[211,212] {[213,214] switch[216,222] ([223,224] name[224,225] )[225,226] {[227,228] case[231,235] num[236,237] :[237,238] name[242,246] .[246,247] name[247,251] ([251,252] num[252,253] )[253,254] ;[254,255] break[259,264] ;[264,265] case[268,272] num[273,274] :[274,275] break[279,284] ;[284,285] var[289,292] name[293,294] ;[294,295] name[299,300] ([300,301] )[301,302] ;[302,303] }[305,306] return[308,314] name[315,316] ;[316,317] }[318,319] name[320,327] .[327,328] name[328,331] ([331,332] name[332,333] ([333,334] num[334,335] )[335,336] ,[336,337] name[338,339] ([339,340] num[340,341] )[341,342] ,[342,343] name[344,345] ([345,346] num[346,347] )[347,348] ,[348,349] name[350,354] )[354,355] ;[355,356] end=357
```

## parses: tree

```
Program[0,357] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,46]
    id: Identifier[24,25] name="f"
    body: BlockStatement[28,46]
      body: ExpressionStatement[31,44]
        expression: CallExpression[31,43]
          callee: MemberExpression[31,40]
            object: Identifier[31,35] name="seen"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,42] value=1 raw="1"
  body[2]: FunctionDeclaration[47,198]
    id: Identifier[56,57] name="g"
    params: Identifier[58,59] name="x"
    body: BlockStatement[61,198]
      body[0]: IfStatement[64,179]
        test: Identifier[68,69] name="x"
        consequent: SwitchStatement[73,179]
          discriminant: Literal[81,86] value="bar" raw="\"bar\""
          cases[0]: SwitchCase[93,101]
          cases[1]: SwitchCase[105,123]
            test: Literal[110,111] value=0 raw="0"
            consequent: BreakStatement[117,123]
          cases[2]: SwitchCase[127,175]
            test: Literal[132,133] value=1 raw="1"
            consequent[0]: BreakStatement[139,145]
            consequent[1]: BlockStatement[150,175]
              body: VariableDeclaration[157,169] kind="var"
                declarations: VariableDeclarator[161,168]
                  id: Identifier[161,162] name="q"
                  init: CallExpression[165,168]
                    callee: Identifier[165,166] name="f"
      body[1]: ReturnStatement[181,196]
        argument: AssignmentExpression[189,194] operator="="
          left: Identifier[189,190] name="q"
          right: Literal[193,194] value=0 raw="0"
  body[3]: FunctionDeclaration[199,319]
    id: Identifier[208,209] name="h"
    params: Identifier[210,211] name="x"
    body: BlockStatement[213,319]
      body[0]: SwitchStatement[216,306]
        discriminant: Identifier[224,225] name="x"
        cases[0]: SwitchCase[231,265]
          test: Literal[236,237] value=0 raw="0"
          consequent[0]: ExpressionStatement[242,255]
            expression: CallExpression[242,254]
              callee: MemberExpression[242,251]
                object: Identifier[242,246] name="seen"
                property: Identifier[247,251] name="push"
              arguments: Literal[252,253] value=2 raw="2"
          consequent[1]: BreakStatement[259,265]
        cases[1]: SwitchCase[268,303]
          test: Literal[273,274] value=1 raw="1"
          consequent[0]: BreakStatement[279,285]
          consequent[1]: VariableDeclaration[289,295] kind="var"
            declarations: VariableDeclarator[293,294]
              id: Identifier[293,294] name="r"
          consequent[2]: ExpressionStatement[299,303]
            expression: CallExpression[299,302]
              callee: Identifier[299,300] name="f"
      body[1]: ReturnStatement[308,317]
        argument: Identifier[315,316] name="r"
  body[4]: ExpressionStatement[320,356]
    expression: CallExpression[320,355]
      callee: MemberExpression[320,331]
        object: Identifier[320,327] name="console"
        property: Identifier[328,331] name="log"
      arguments[0]: CallExpression[332,336]
        callee: Identifier[332,333] name="g"
        arguments: Literal[334,335] value=1 raw="1"
      arguments[1]: CallExpression[338,342]
        callee: Identifier[338,339] name="h"
        arguments: Literal[340,341] value=0 raw="0"
      arguments[2]: CallExpression[344,348]
        callee: Identifier[344,345] name="h"
        arguments: Literal[346,347] value=1 raw="1"
      arguments[3]: Identifier[350,354] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function f() {
  seen.push(1);
}
function g(x) {
  if (x) switch ("bar") {
    default:
    case 0:
    break;
    case 1:
    break;
    {
      var q = f();
    }
  }
  return q = 0;
}
function h(x) {
  switch (x) {
    case 0:
    seen.push(2);
    break;
    case 1:
    break;
    var r;
    f();
  }
  return r;
}
console.log(g(1), h(0), h(1), seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];function f(){seen.push(1)}function g(x){if(x)switch("bar"){default:case 0:break;case 1:break;{var q=f()}}return q=0}function h(x){switch(x){case 0:seen.push(2);break;case 1:break;var r;f()}return r}console.log(g(1),h(0),h(1),seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function f(){seen.push(1)}function g(x){if(x)switch("bar"){default:break;f()}return 0}function h(x){switch(x){case 0:seen.push(2);case 1:break;var r}}console.log(g(1),h(0),h(1),seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];function f(){seen.push(1)}function g(e){if(e)switch("bar"){default:break;f()}return 0}function h(e){switch(e){case 0:seen.push(2);case 1:break;var r}}console.log(g(1),h(0),h(1),seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
function f() {
	seen.push(1);
}
function g(x) {
	if (x)
		switch ("bar") {
			default:
			case 0:
				break;
			case 1:
				break;
				{
					var q = f();
				}
		}
	return (q = 0);
}
function h(x) {
	switch (x) {
		case 0:
			seen.push(2);
			break;
		case 1:
			break;
			var r;
			f();
	}
	return r;
}
console.log(g(1), h(0), h(1), seen);

```
