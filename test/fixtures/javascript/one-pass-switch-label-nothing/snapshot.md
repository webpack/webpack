## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] )[14,15] {[16,17] name[19,20] :[20,21] switch[22,28] ([29,30] num[30,31] )[31,32] {[33,34] default[37,44] :[44,45] case[48,52] name[53,54] :[54,55] break[59,64] name[65,66] ;[66,67] }[69,70] name[72,73] :[73,74] {[75,76] name[79,80] :[80,81] switch[82,88] ([89,90] num[90,91] )[91,92] {[93,94] case[98,102] name[103,104] :[104,105] break[110,115] name[116,117] ;[117,118] }[121,122] break[125,130] name[131,132] ;[132,133] }[135,136] name[138,145] .[145,146] name[146,149] ([149,150] string[150,155|151,154]="run" ,[155,156] name[157,158] )[158,159] ;[159,160] return[162,168] name[169,170] +/-[171,172] num[173,174] ;[174,175] }[176,177] name[178,185] .[185,186] name[186,189] ([189,190] name[190,193] ([193,194] num[194,195] )[195,196] ,[196,197] name[198,201] ([201,202] num[202,203] )[203,204] )[204,205] ;[205,206] end=207
```

## parses: tree

```
Program[0,207] sourceType="module"
  body[0]: FunctionDeclaration[0,177]
    id: Identifier[9,12] name="run"
    params: Identifier[13,14] name="y"
    body: BlockStatement[16,177]
      body[0]: LabeledStatement[19,70]
        label: Identifier[19,20] name="L"
        body: SwitchStatement[22,70]
          discriminant: Literal[30,31] value=0 raw="0"
          cases[0]: SwitchCase[37,45]
          cases[1]: SwitchCase[48,67]
            test: Identifier[53,54] name="y"
            consequent: BreakStatement[59,67]
              label: Identifier[65,66] name="L"
      body[1]: LabeledStatement[72,136]
        label: Identifier[72,73] name="M"
        body: BlockStatement[75,136]
          body[0]: LabeledStatement[79,122]
            label: Identifier[79,80] name="N"
            body: SwitchStatement[82,122]
              discriminant: Literal[90,91] value=1 raw="1"
              cases: SwitchCase[98,118]
                test: Identifier[103,104] name="y"
                consequent: BreakStatement[110,118]
                  label: Identifier[116,117] name="N"
          body[1]: BreakStatement[125,133]
            label: Identifier[131,132] name="M"
      body[2]: ExpressionStatement[138,160]
        expression: CallExpression[138,159]
          callee: MemberExpression[138,149]
            object: Identifier[138,145] name="console"
            property: Identifier[146,149] name="log"
          arguments[0]: Literal[150,155] value="run" raw="\"run\""
          arguments[1]: Identifier[157,158] name="y"
      body[3]: ReturnStatement[162,175]
        argument: BinaryExpression[169,174] operator="+"
          left: Identifier[169,170] name="y"
          right: Literal[173,174] value=1 raw="1"
  body[1]: ExpressionStatement[178,206]
    expression: CallExpression[178,205]
      callee: MemberExpression[178,189]
        object: Identifier[178,185] name="console"
        property: Identifier[186,189] name="log"
      arguments[0]: CallExpression[190,196]
        callee: Identifier[190,193] name="run"
        arguments: Literal[194,195] value=0 raw="0"
      arguments[1]: CallExpression[198,204]
        callee: Identifier[198,201] name="run"
        arguments: Literal[202,203] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function run(y) {
  L: switch (0) {
    default:
    case y:
      break L;
  }
  M: {
    N: switch (1) {
      case y:
        break N;
    }
    break M;
  }
  console.log("run", y);
  return y + 1;
}
console.log(run(0), run(1));
```

## prints {"mode":"minify"}: code

```
function run(y){L:switch(0){default:case y:break L}M:{N:switch(1){case y:break N}break M}console.log("run",y);return y+1}console.log(run(0),run(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(y){return console.log("run",y),y+1}console.log(run(0),run(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(y){return console.log("run",y),y+1}console.log(run(0),run(1));
```

## prints {"mode":"copy"}: code

```
function run(y) {
	L: switch (0) {
		default:
		case y:
			break L;
	}
	M: {
		N: switch (1) {
			case y:
				break N;
		}
		break M;
	}
	console.log("run", y);
	return y + 1;
}
console.log(run(0), run(1));

```
