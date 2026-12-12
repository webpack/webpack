## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,27] ([27,28] name[28,29] )[29,30] {[31,32] var[34,37] name[38,39] =[40,41] num[42,43] ;[43,44] switch[46,52] ([53,54] name[54,55] )[55,56] {[57,58] case[61,65] name[66,70] .[70,71] name[71,75] ([75,76] string[76,79|77,78]="a" )[79,80] :[80,81] case[84,88] num[89,90] :[90,91] {[92,93] {[97,98] var[103,106] name[107,108] =[109,110] num[111,112] ;[112,113] while[118,123] ([124,125] ++/--[125,127] name[127,128] </>/<=/>=[129,130] num[131,132] )[132,133] ;[133,134] }[138,139] break[143,148] ;[148,149] }[152,153] }[155,156] switch[158,164] ([165,166] name[166,167] )[167,168] {[169,170] case[173,177] num[178,179] :[179,180] {[181,182] while[186,191] ([192,193] ++/--[193,195] name[195,196] </>/<=/>=[197,198] num[199,200] )[200,201] ;[201,202] break[206,211] ;[211,212] }[215,216] }[218,219] return[221,227] [[228,229] name[229,230] ,[230,231] name[232,233] ][233,234] ;[234,235] }[236,237] name[238,245] .[245,246] name[246,249] ([249,250] name[250,253] ([253,254] num[254,255] )[255,256] ,[256,257] name[258,261] ([261,262] num[262,263] )[263,264] ,[264,265] name[266,270] )[270,271] ;[271,272] end=273
```

## parses: tree

```
Program[0,273] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,237]
    id: Identifier[24,27] name="run"
    params: Identifier[28,29] name="x"
    body: BlockStatement[31,237]
      body[0]: VariableDeclaration[34,44] kind="var"
        declarations: VariableDeclarator[38,43]
          id: Identifier[38,39] name="n"
          init: Literal[42,43] value=3 raw="3"
      body[1]: SwitchStatement[46,156]
        discriminant: Identifier[54,55] name="x"
        cases[0]: SwitchCase[61,81]
          test: CallExpression[66,80]
            callee: MemberExpression[66,75]
              object: Identifier[66,70] name="seen"
              property: Identifier[71,75] name="push"
            arguments: Literal[76,79] value="a" raw="\"a\""
        cases[1]: SwitchCase[84,153]
          test: Literal[89,90] value=0 raw="0"
          consequent: BlockStatement[92,153]
            body[0]: BlockStatement[97,139]
              body[0]: VariableDeclaration[103,113] kind="var"
                declarations: VariableDeclarator[107,112]
                  id: Identifier[107,108] name="k"
                  init: Literal[111,112] value=3 raw="3"
              body[1]: WhileStatement[118,134]
                test: BinaryExpression[125,132] operator=">"
                  left: UpdateExpression[125,128] prefix operator="--"
                    argument: Identifier[127,128] name="k"
                  right: Literal[131,132] value=0 raw="0"
                body: EmptyStatement[133,134]
            body[1]: BreakStatement[143,149]
      body[2]: SwitchStatement[158,219]
        discriminant: Identifier[166,167] name="x"
        cases: SwitchCase[173,216]
          test: Literal[178,179] value=1 raw="1"
          consequent: BlockStatement[181,216]
            body[0]: WhileStatement[186,202]
              test: BinaryExpression[193,200] operator=">"
                left: UpdateExpression[193,196] prefix operator="--"
                  argument: Identifier[195,196] name="n"
                right: Literal[199,200] value=0 raw="0"
              body: EmptyStatement[201,202]
            body[1]: BreakStatement[206,212]
      body[3]: ReturnStatement[221,235]
        argument: ArrayExpression[228,234]
          elements[0]: Identifier[229,230] name="k"
          elements[1]: Identifier[232,233] name="n"
  body[2]: ExpressionStatement[238,272]
    expression: CallExpression[238,271]
      callee: MemberExpression[238,249]
        object: Identifier[238,245] name="console"
        property: Identifier[246,249] name="log"
      arguments[0]: CallExpression[250,256]
        callee: Identifier[250,253] name="run"
        arguments: Literal[254,255] value=0 raw="0"
      arguments[1]: CallExpression[258,264]
        callee: Identifier[258,261] name="run"
        arguments: Literal[262,263] value=1 raw="1"
      arguments[2]: Identifier[266,270] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function run(x) {
  var n = 3;
  switch (x) {
    case seen.push("a"):
    case 0:
    {
      {
        var k = 3;
        while (--k > 0) ;
      }
      break;
    }
  }
  switch (x) {
    case 1:
    {
      while (--n > 0) ;
      break;
    }
  }
  return [k, n];
}
console.log(run(0), run(1), seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];function run(x){var n=3;switch(x){case seen.push("a"):case 0:{{var k=3;while(--k>0);}break}}switch(x){case 1:{while(--n>0);break}}return[k,n]}console.log(run(0),run(1),seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function run(x){var n=3;switch(x){case seen.push("a"):case 0:for(var k=3;--k>0;);}if(x===1){for(;--n>0;);}return[k,n]}console.log(run(0),run(1),seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];function run(e){var n=3;switch(e){case seen.push("a"):case 0:for(var r=3;--r>0;);}if(e===1){for(;--n>0;);}return[r,n]}console.log(run(0),run(1),seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
function run(x) {
	var n = 3;
	switch (x) {
		case seen.push("a"):
		case 0: {
			{
				var k = 3;
				while (--k > 0);
			}
			break;
		}
	}
	switch (x) {
		case 1: {
			while (--n > 0);
			break;
		}
	}
	return [k, n];
}
console.log(run(0), run(1), seen);

```
