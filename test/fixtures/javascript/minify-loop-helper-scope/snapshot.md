## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] for[19,22] ([23,24] var[24,27] name[28,35] =[36,37] function[38,46] ([47,48] name[48,53] )[53,54] {[55,56] return[58,64] {[65,66] name[67,71] :[71,72] ([73,74] )[74,75] =>[76,78] name[79,84] }[85,86] ;[86,87] }[88,89] ,[89,90] name[91,96] =[97,98] num[99,100] ;[100,101] name[102,107] </>/<=/>=[108,109] num[110,111] ;[111,112] name[113,118] ++/--[118,120] )[120,121] {[122,123] var[125,128] name[129,133] =[134,135] name[136,143] ([143,144] name[144,149] )[149,150] ;[150,151] name[153,159] .[159,160] name[160,164] ([164,165] name[165,169] .[169,170] name[170,174] )[174,175] ;[175,176] }[177,178] name[179,186] .[186,187] name[187,190] ([190,191] name[191,197] .[197,198] name[198,201] ([201,202] name[202,206] =>[207,209] name[210,214] ([214,215] )[215,216] )[216,217] .[217,218] name[218,222] ([222,223] )[223,224] )[224,225] ;[225,226] end=227
```

## parses: tree

```
Program[0,227] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="values"
      init: ArrayExpression[15,17]
  body[1]: ForStatement[19,178]
    init: VariableDeclaration[24,100] kind="var"
      declarations[0]: VariableDeclarator[28,89]
        id: Identifier[28,35] name="capture"
        init: FunctionExpression[38,89]
          params: Identifier[48,53] name="index"
          body: BlockStatement[55,89]
            body: ReturnStatement[58,87]
              argument: ObjectExpression[65,86]
                properties: Property[67,84] kind="init"
                  key: Identifier[67,71] name="read"
                  value: ArrowFunctionExpression[73,84] expression
                    body: Identifier[79,84] name="index"
      declarations[1]: VariableDeclarator[91,100]
        id: Identifier[91,96] name="index"
        init: Literal[99,100] value=0 raw="0"
    test: BinaryExpression[102,111] operator="<"
      left: Identifier[102,107] name="index"
      right: Literal[110,111] value=3 raw="3"
    update: UpdateExpression[113,120] operator="++"
      argument: Identifier[113,118] name="index"
    body: BlockStatement[122,178]
      body[0]: VariableDeclaration[125,151] kind="var"
        declarations: VariableDeclarator[129,150]
          id: Identifier[129,133] name="item"
          init: CallExpression[136,150]
            callee: Identifier[136,143] name="capture"
            arguments: Identifier[144,149] name="index"
      body[1]: ExpressionStatement[153,176]
        expression: CallExpression[153,175]
          callee: MemberExpression[153,164]
            object: Identifier[153,159] name="values"
            property: Identifier[160,164] name="push"
          arguments: MemberExpression[165,174]
            object: Identifier[165,169] name="item"
            property: Identifier[170,174] name="read"
  body[2]: ExpressionStatement[179,226]
    expression: CallExpression[179,225]
      callee: MemberExpression[179,190]
        object: Identifier[179,186] name="console"
        property: Identifier[187,190] name="log"
      arguments: CallExpression[191,224]
        callee: MemberExpression[191,222]
          object: CallExpression[191,217]
            callee: MemberExpression[191,201]
              object: Identifier[191,197] name="values"
              property: Identifier[198,201] name="map"
            arguments: ArrowFunctionExpression[202,216] expression
              params: Identifier[202,206] name="read"
              body: CallExpression[210,216]
                callee: Identifier[210,214] name="read"
          property: Identifier[218,222] name="join"
```

## prints {"mode":"beautify"}: code

```
const values = [];
for (
  var capture = function (index) {
    return { read: () => index };
  },
  index = 0; index < 3; index++
) {
  var item = capture(index);
  values.push(item.read);
}
console.log(values.map((read) => read()).join());
```

## prints {"mode":"minify"}: code

```
const values=[];for(var capture=function(index){return{read:()=>index}},index=0;index<3;index++){var item=capture(index);values.push(item.read)}console.log(values.map(read=>read()).join());
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
let values=[];for(var capture=function(e){return{read:()=>e}},index=0;index<3;index++){var item=capture(index);values.push(item.read)}console.log(values.map(e=>e()).join());
```

## prints {"mode":"copy"}: code

```
const values = [];
for (var capture = function (index) {
	return { read: () => index };
}, index = 0; index < 3; index++) {
	var item = capture(index);
	values.push(item.read);
}
console.log(values.map(read => read()).join());

```
