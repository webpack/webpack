## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,28] )[28,29] {[30,31] if[33,35] ([36,37] name[37,41] )[41,42] if[45,47] ([48,49] ([49,50] ([50,51] name[51,52] =[53,54] num[55,56] )[56,57] ||[58,60] string[61,66|62,65]="set" )[66,67] &&[68,70] num[71,72] )[72,73] var[74,77] name[78,82] ;[82,83] return[85,91] [[92,93] name[93,94] ,[94,95] name[96,100] ][100,101] ;[101,102] }[103,104] name[105,112] .[112,113] name[113,116] ([116,117] name[117,120] ([120,121] true[121,125] )[125,126] ,[126,127] name[128,131] ([131,132] false[132,137] )[137,138] )[138,139] ;[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,104]
    id: Identifier[20,23] name="run"
    params: Identifier[24,28] name="flag"
    body: BlockStatement[30,104]
      body[0]: IfStatement[33,83]
        test: Identifier[37,41] name="flag"
        consequent: IfStatement[45,83]
          test: LogicalExpression[49,72] operator="&&"
            left: LogicalExpression[50,66] operator="||"
              left: AssignmentExpression[51,56] operator="="
                left: Identifier[51,52] name="a"
                right: Literal[55,56] value=0 raw="0"
              right: Literal[61,66] value="set" raw="\"set\""
            right: Literal[71,72] value=0 raw="0"
          consequent: VariableDeclaration[74,83] kind="var"
            declarations: VariableDeclarator[78,82]
              id: Identifier[78,82] name="kept"
      body[1]: ReturnStatement[85,102]
        argument: ArrayExpression[92,101]
          elements[0]: Identifier[93,94] name="a"
          elements[1]: Identifier[96,100] name="kept"
  body[2]: ExpressionStatement[105,140]
    expression: CallExpression[105,139]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments[0]: CallExpression[117,126]
        callee: Identifier[117,120] name="run"
        arguments: Literal[121,125] value=true raw="true"
      arguments[1]: CallExpression[128,138]
        callee: Identifier[128,131] name="run"
        arguments: Literal[132,137] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
function run(flag) {
  if (flag) if (((a = 0) || "set") && 0) var kept;
  return [a, kept];
}
console.log(run(true), run(false));
```

## prints {"mode":"minify"}: code

```
var a=1;function run(flag){if(flag)if(((a=0)||"set")&&0)var kept;return[a,kept]}console.log(run(true),run(false));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a=1;function run(r){if(r&&(a=0,"set")&&0)var e;return[a,e]}console.log(run(!0),run(!1));
```

## prints {"mode":"copy"}: code

```
var a = 1;
function run(flag) {
	if (flag)
		if (((a = 0) || "set") && 0) var kept;
	return [a, kept];
}
console.log(run(true), run(false));

```
