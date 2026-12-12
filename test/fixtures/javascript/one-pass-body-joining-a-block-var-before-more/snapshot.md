## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] for[15,18] ([19,20] var[20,23] name[24,25] in[26,28] {[29,30] name[31,32] :[32,33] num[34,35] ,[35,36] name[37,38] :[38,39] num[40,41] }[42,43] )[43,44] {[45,46] var[48,51] name[52,57] =[58,59] name[60,64] .[64,65] name[65,69] ([69,70] name[70,71] )[71,72] ;[72,73] {[75,76] var[79,82] name[83,89] =[90,91] num[92,93] ;[93,94] break[97,102] ;[102,103] }[105,106] }[107,108] name[109,116] .[116,117] name[117,120] ([120,121] name[121,125] ,[125,126] name[127,132] ,[132,133] name[134,140] )[140,141] ;[141,142] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: ForInStatement[15,108]
    left: VariableDeclaration[20,25] kind="var"
      declarations: VariableDeclarator[24,25]
        id: Identifier[24,25] name="k"
    right: ObjectExpression[29,43]
      properties[0]: Property[31,35] kind="init"
        key: Identifier[31,32] name="a"
        value: Literal[34,35] value=1 raw="1"
      properties[1]: Property[37,41] kind="init"
        key: Identifier[37,38] name="b"
        value: Literal[40,41] value=2 raw="2"
    body: BlockStatement[45,108]
      body[0]: VariableDeclaration[48,73] kind="var"
        declarations: VariableDeclarator[52,72]
          id: Identifier[52,57] name="first"
          init: CallExpression[60,72]
            callee: MemberExpression[60,69]
              object: Identifier[60,64] name="seen"
              property: Identifier[65,69] name="push"
            arguments: Identifier[70,71] name="k"
      body[1]: BlockStatement[75,106]
        body[0]: VariableDeclaration[79,94] kind="var"
          declarations: VariableDeclarator[83,93]
            id: Identifier[83,89] name="second"
            init: Literal[92,93] value=5 raw="5"
        body[1]: BreakStatement[97,103]
  body[2]: ExpressionStatement[109,142]
    expression: CallExpression[109,141]
      callee: MemberExpression[109,120]
        object: Identifier[109,116] name="console"
        property: Identifier[117,120] name="log"
      arguments[0]: Identifier[121,125] name="seen"
      arguments[1]: Identifier[127,132] name="first"
      arguments[2]: Identifier[134,140] name="second"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
for (var k in { a: 1, b: 2 }) {
  var first = seen.push(k);
  {
    var second = 5;
    break;
  }
}
console.log(seen, first, second);
```

## prints {"mode":"minify"}: code

```
var seen=[];for(var k in{a:1,b:2}){var first=seen.push(k);{var second=5;break}}console.log(seen,first,second);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];for(var k in{a:1,b:2}){var first=seen.push(k),second=5;break}console.log(seen,first,second);
```

## prints {"mode":"copy"}: code

```
var seen = [];
for (var k in { a: 1, b: 2 }) {
	var first = seen.push(k);
	{
		var second = 5;
		break;
	}
}
console.log(seen, first, second);

```
