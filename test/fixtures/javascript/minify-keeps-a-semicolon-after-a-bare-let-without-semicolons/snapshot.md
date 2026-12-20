## tokenizes: tokens

```
name[0,10] .[10,11] name[11,14] =[15,16] num[17,18] ;[18,19] var[20,23] name[24,27] =[28,29] [[30,31] ][31,32] ;[32,33] if[34,36] ([37,38] name[38,41] )[41,42] ;[42,43] {[44,45] name[47,50] name[51,52] =[53,54] name[55,58] .[58,59] name[59,65] ;[65,66] name[68,71] .[71,72] name[72,76] ([76,77] ([77,78] )[78,79] =>[80,82] name[83,84] )[84,85] ;[85,86] }[87,88] ([89,90] name[90,93] )[93,94] ;[94,95] name[96,99] .[99,100] name[100,104] ([104,105] name[105,108] .[108,109] name[109,115] )[115,116] ;[116,117] var[118,121] name[122,123] =[124,125] num[126,127] ;[127,128] name[129,132] .[132,133] name[133,137] ([137,138] name[138,139] )[139,140] ;[140,141] end=142
```

## parses: tree

```
Program[0,142] sourceType="script"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,14] name="let"
      right: Literal[17,18] value=0 raw="0"
  body[1]: VariableDeclaration[20,33] kind="var"
    declarations: VariableDeclarator[24,32]
      id: Identifier[24,27] name="log"
      init: ArrayExpression[30,32]
  body[2]: IfStatement[34,43]
    test: Identifier[38,41] name="let"
    consequent: EmptyStatement[42,43]
  body[3]: BlockStatement[44,88]
    body[0]: VariableDeclaration[47,66] kind="let"
      declarations: VariableDeclarator[51,65]
        id: Identifier[51,52] name="x"
        init: MemberExpression[55,65]
          object: Identifier[55,58] name="log"
          property: Identifier[59,65] name="length"
    body[1]: ExpressionStatement[68,86]
      expression: CallExpression[68,85]
        callee: MemberExpression[68,76]
          object: Identifier[68,71] name="log"
          property: Identifier[72,76] name="push"
        arguments: ArrowFunctionExpression[77,84] expression
          body: Identifier[83,84] name="x"
  body[4]: ExpressionStatement[89,95]
    expression: Identifier[90,93] name="let"
  body[5]: ExpressionStatement[96,117]
    expression: CallExpression[96,116]
      callee: MemberExpression[96,104]
        object: Identifier[96,99] name="log"
        property: Identifier[100,104] name="push"
      arguments: MemberExpression[105,115]
        object: Identifier[105,108] name="log"
        property: Identifier[109,115] name="length"
  body[6]: VariableDeclaration[118,128] kind="var"
    declarations: VariableDeclarator[122,127]
      id: Identifier[122,123] name="x"
      init: Literal[126,127] value=1 raw="1"
  body[7]: ExpressionStatement[129,141]
    expression: CallExpression[129,140]
      callee: MemberExpression[129,137]
        object: Identifier[129,132] name="log"
        property: Identifier[133,137] name="push"
      arguments: Identifier[138,139] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (3:4)
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"semicolons":false},"sourceType":"script"}: code

```
globalThis.let=0
var log=[]
let;{let l=log.length
log.push(()=>l)}let,log.push(log.length)
var x=1
log.push(x)

```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"semicolons":false},"sourceType":"script"}: code

```
globalThis.let=0
var log=[]
if(let);{let x=log.length
log.push(()=>x)}let;log.push(log.length)
var x=1
log.push(x)

```
