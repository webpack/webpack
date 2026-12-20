## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] string[10,16|11,15]="call" ;[16,17] switch[18,24] ([25,26] num[26,27] )[27,28] {[29,30] case[32,36] function[37,45] ([46,47] )[47,48] {[49,50] return[53,59] num[60,61] ;[61,62] }[64,65] [[65,66] name[66,69] ][69,70] ([70,71] )[71,72] :[72,73] name[76,83] .[83,84] name[84,87] ([87,88] string[88,97|89,96]="matched" )[97,98] ;[98,99] break[102,107] ;[107,108] default[110,117] :[117,118] name[121,128] .[128,129] name[129,132] ([132,133] string[133,141|134,140]="missed" )[141,142] ;[142,143] }[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,7] name="key"
      init: Literal[10,16] value="call" raw="\"call\""
  body[1]: SwitchStatement[18,145]
    discriminant: Literal[26,27] value=1 raw="1"
    cases[0]: SwitchCase[32,108]
      test: CallExpression[37,72]
        callee: MemberExpression[37,70] computed
          object: FunctionExpression[37,65]
            body: BlockStatement[49,65]
              body: ReturnStatement[53,62]
                argument: Literal[60,61] value=1 raw="1"
          property: Identifier[66,69] name="key"
      consequent[0]: ExpressionStatement[76,99]
        expression: CallExpression[76,98]
          callee: MemberExpression[76,87]
            object: Identifier[76,83] name="console"
            property: Identifier[84,87] name="log"
          arguments: Literal[88,97] value="matched" raw="\"matched\""
      consequent[1]: BreakStatement[102,108]
    cases[1]: SwitchCase[110,143]
      consequent: ExpressionStatement[121,143]
        expression: CallExpression[121,142]
          callee: MemberExpression[121,132]
            object: Identifier[121,128] name="console"
            property: Identifier[129,132] name="log"
          arguments: Literal[133,141] value="missed" raw="\"missed\""
```

## prints {"mode":"beautify"}: code

```
var key = "call";
switch (1) {
  case function () {
    return 1;
  }[key]():
  console.log("matched");
  break;
  default:
  console.log("missed");
}
```

## prints {"mode":"minify"}: code

```
var key="call";switch(1){case function(){return 1}[key]():console.log("matched");break;default:console.log("missed")}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var key=`call`;if(function(){return 1}[key]()===1)console.log(`matched`);else console.log(`missed`);
```

## prints {"mode":"copy"}: code

```
var key = "call";
switch (1) {
	case function () {
		return 1;
	}[key]():
		console.log("matched");
		break;
	default:
		console.log("missed");
}

```
