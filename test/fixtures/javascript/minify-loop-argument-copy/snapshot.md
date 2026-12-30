## tokenizes: tokens

```
name[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] for[17,20] ([21,22] var[22,25] name[26,31] =[32,33] num[34,35] ;[35,36] name[37,42] </>/<=/>=[43,44] num[45,46] ;[46,47] name[48,53] ++/--[53,55] )[55,56] {[57,58] var[60,63] name[64,69] =[70,71] name[72,77] ,[77,78] name[79,85] =[86,87] {[88,89] name[90,91] :[91,92] name[93,98] }[99,100] ,[100,101] name[102,106] =[107,108] name[109,115] .[115,116] name[116,117] ;[117,118] name[120,126] .[126,127] name[127,131] ([131,132] name[132,137] ,[137,138] name[139,143] )[143,144] ;[144,145] }[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,166] .[166,167] name[167,171] ([171,172] )[172,173] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="output"
      init: ArrayExpression[13,15]
  body[1]: ForStatement[17,147]
    init: VariableDeclaration[22,35] kind="var"
      declarations: VariableDeclarator[26,35]
        id: Identifier[26,31] name="index"
        init: Literal[34,35] value=0 raw="0"
    test: BinaryExpression[37,46] operator="<"
      left: Identifier[37,42] name="index"
      right: Literal[45,46] value=3 raw="3"
    update: UpdateExpression[48,55] operator="++"
      argument: Identifier[48,53] name="index"
    body: BlockStatement[57,147]
      body[0]: VariableDeclaration[60,118] kind="var"
        declarations[0]: VariableDeclarator[64,77]
          id: Identifier[64,69] name="value"
          init: Identifier[72,77] name="index"
        declarations[1]: VariableDeclarator[79,100]
          id: Identifier[79,85] name="record"
          init: ObjectExpression[88,100]
            properties: Property[90,98] kind="init"
              key: Identifier[90,91] name="a"
              value: Identifier[93,98] name="value"
        declarations[2]: VariableDeclarator[102,117]
          id: Identifier[102,106] name="copy"
          init: MemberExpression[109,117]
            object: Identifier[109,115] name="record"
            property: Identifier[116,117] name="a"
      body[1]: ExpressionStatement[120,145]
        expression: CallExpression[120,144]
          callee: MemberExpression[120,131]
            object: Identifier[120,126] name="output"
            property: Identifier[127,131] name="push"
          arguments[0]: Identifier[132,137] name="value"
          arguments[1]: Identifier[139,143] name="copy"
  body[2]: ExpressionStatement[148,175]
    expression: CallExpression[148,174]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments: CallExpression[160,173]
        callee: MemberExpression[160,171]
          object: Identifier[160,166] name="output"
          property: Identifier[167,171] name="join"
```

## prints {"mode":"beautify"}: code

```
let output = [];
for (var index = 0; index < 3; index++) {
  var value = index, record = { a: value }, copy = record.a;
  output.push(value, copy);
}
console.log(output.join());
```

## prints {"mode":"minify"}: code

```
let output=[];for(var index=0;index<3;index++){var value=index,record={a:value},copy=record.a;output.push(value,copy)}console.log(output.join());
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
let output=[];for(var index=0;index<3;index++){var value=index,copy=value;output.push(value,copy)}console.log(output.join());
```

## prints {"mode":"copy"}: code

```
let output = [];
for (var index = 0; index < 3; index++) {
	var value = index, record = { a: value }, copy = record.a;
	output.push(value, copy);
}
console.log(output.join());

```
