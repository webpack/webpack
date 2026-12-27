## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] return[27,33] name[34,40] .[40,41] name[41,47] ([47,48] num[48,49] )[49,50] ;[50,51] }[52,53] function[54,62] name[63,70] ([70,71] )[71,72] {[73,74] var[76,79] name[80,86] =[87,88] [[89,90] ][90,91] ;[91,92] for[94,97] ([98,99] var[99,102] name[103,108] =[109,110] num[111,112] ;[112,113] name[114,119] </>/<=/>=[120,121] name[122,131] .[131,132] name[132,138] ;[138,139] name[140,145] ++/--[145,147] )[147,148] {[149,150] name[153,159] [[159,160] name[160,165] ][165,166] =[167,168] name[169,178] [[178,179] name[179,184] ][184,185] ;[185,186] }[188,189] return[191,197] name[198,204] ([204,205] name[205,211] )[211,212] ;[212,213] }[214,215] name[216,223] .[223,224] name[224,227] ([227,228] name[228,235] ([235,236] num[236,237] ,[237,238] [[239,240] num[240,241] ][241,242] )[242,243] ,[243,244] name[245,252] ([252,253] )[253,254] )[254,255] ;[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,15] name="append"
    params: Identifier[16,22] name="values"
    body: BlockStatement[24,53]
      body: ReturnStatement[27,51]
        argument: CallExpression[34,50]
          callee: MemberExpression[34,47]
            object: Identifier[34,40] name="values"
            property: Identifier[41,47] name="concat"
          arguments: Literal[48,49] value=0 raw="0"
  body[1]: FunctionDeclaration[54,215]
    id: Identifier[63,70] name="collect"
    body: BlockStatement[73,215]
      body[0]: VariableDeclaration[76,92] kind="var"
        declarations: VariableDeclarator[80,91]
          id: Identifier[80,86] name="values"
          init: ArrayExpression[89,91]
      body[1]: ForStatement[94,189]
        init: VariableDeclaration[99,112] kind="var"
          declarations: VariableDeclarator[103,112]
            id: Identifier[103,108] name="index"
            init: Literal[111,112] value=0 raw="0"
        test: BinaryExpression[114,138] operator="<"
          left: Identifier[114,119] name="index"
          right: MemberExpression[122,138]
            object: Identifier[122,131] name="arguments"
            property: Identifier[132,138] name="length"
        update: UpdateExpression[140,147] operator="++"
          argument: Identifier[140,145] name="index"
        body: BlockStatement[149,189]
          body: ExpressionStatement[153,186]
            expression: AssignmentExpression[153,185] operator="="
              left: MemberExpression[153,166] computed
                object: Identifier[153,159] name="values"
                property: Identifier[160,165] name="index"
              right: MemberExpression[169,185] computed
                object: Identifier[169,178] name="arguments"
                property: Identifier[179,184] name="index"
      body[2]: ReturnStatement[191,213]
        argument: CallExpression[198,212]
          callee: Identifier[198,204] name="append"
          arguments: Identifier[205,211] name="values"
  body[2]: ExpressionStatement[216,256]
    expression: CallExpression[216,255]
      callee: MemberExpression[216,227]
        object: Identifier[216,223] name="console"
        property: Identifier[224,227] name="log"
      arguments[0]: CallExpression[228,243]
        callee: Identifier[228,235] name="collect"
        arguments[0]: Literal[236,237] value=1 raw="1"
        arguments[1]: ArrayExpression[239,242]
          elements: Literal[240,241] value=2 raw="2"
      arguments[1]: CallExpression[245,254]
        callee: Identifier[245,252] name="collect"
```

## prints {"mode":"beautify"}: code

```
function append(values) {
  return values.concat(0);
}
function collect() {
  var values = [];
  for (var index = 0; index < arguments.length; index++) {
    values[index] = arguments[index];
  }
  return append(values);
}
console.log(collect(1, [2]), collect());
```

## prints {"mode":"minify"}: code

```
function append(values){return values.concat(0)}function collect(){var values=[];for(var index=0;index<arguments.length;index++){values[index]=arguments[index]}return append(values)}console.log(collect(1,[2]),collect());
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":true,"module":true}: code

```
function n(){return[...arguments,0]}console.log(n(1,[2]),n());
```

## prints {"mode":"copy"}: code

```
function append(values) {
	return values.concat(0);
}
function collect() {
	var values = [];
	for (var index = 0; index < arguments.length; index++) {
		values[index] = arguments[index];
	}
	return append(values);
}
console.log(collect(1, [2]), collect());

```
