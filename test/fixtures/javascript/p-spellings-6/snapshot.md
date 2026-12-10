## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[16,22] num[23,24] ;[24,25] }[26,27] var[28,31] name[32,35] ,[35,36] name[37,38] ,[38,39] name[40,41] ;[41,42] name[43,46] =[47,48] !/~[49,50] ([50,51] name[51,52] ([52,53] )[53,54] ,[54,55] name[56,57] )[57,58] ;[58,59] function[60,68] name[69,70] ([70,71] name[71,72] )[72,73] {[74,75] var[77,80] name[81,82] ,[82,83] name[84,85] ,[85,86] name[87,88] ;[88,89] name[91,92] =[93,94] name[95,96] ;[96,97] name[99,100] =[101,102] name[103,104] ([104,105] name[105,106] )[106,107] ;[107,108] return[110,116] [[117,118] name[118,119] ,[119,120] name[121,122] ,[122,123] name[124,125] ][125,126] ;[126,127] }[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,145] ,[145,146] name[147,148] ,[148,149] name[150,151] ([151,152] name[152,158] )[158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="script"
  body[0]: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="x"
    body: BlockStatement[13,27]
      body: ReturnStatement[16,25]
        argument: Literal[23,24] value=1 raw="1"
  body[1]: VariableDeclaration[28,42] kind="var"
    declarations[0]: VariableDeclarator[32,35]
      id: Identifier[32,35] name="foo"
    declarations[1]: VariableDeclarator[37,38]
      id: Identifier[37,38] name="x"
    declarations[2]: VariableDeclarator[40,41]
      id: Identifier[40,41] name="y"
  body[2]: ExpressionStatement[43,59]
    expression: AssignmentExpression[43,58] operator="="
      left: Identifier[43,46] name="foo"
      right: UnaryExpression[49,58] prefix operator="!"
        argument: SequenceExpression[51,57]
          expressions[0]: CallExpression[51,54]
            callee: Identifier[51,52] name="x"
          expressions[1]: Identifier[56,57] name="y"
  body[3]: FunctionDeclaration[60,129]
    id: Identifier[69,70] name="f"
    params: Identifier[71,72] name="g"
    body: BlockStatement[74,129]
      body[0]: VariableDeclaration[77,89] kind="var"
        declarations[0]: VariableDeclarator[81,82]
          id: Identifier[81,82] name="a"
        declarations[1]: VariableDeclarator[84,85]
          id: Identifier[84,85] name="b"
        declarations[2]: VariableDeclarator[87,88]
          id: Identifier[87,88] name="c"
      body[1]: ExpressionStatement[91,97]
        expression: AssignmentExpression[91,96] operator="="
          left: Identifier[91,92] name="b"
          right: Identifier[95,96] name="a"
      body[2]: ExpressionStatement[99,108]
        expression: AssignmentExpression[99,107] operator="="
          left: Identifier[99,100] name="a"
          right: CallExpression[103,107]
            callee: Identifier[103,104] name="g"
            arguments: Identifier[105,106] name="c"
      body[3]: ReturnStatement[110,127]
        argument: ArrayExpression[117,126]
          elements[0]: Identifier[118,119] name="a"
          elements[1]: Identifier[121,122] name="b"
          elements[2]: Identifier[124,125] name="c"
  body[4]: ExpressionStatement[130,161]
    expression: CallExpression[130,160]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments[0]: Identifier[142,145] name="foo"
      arguments[1]: Identifier[147,148] name="y"
      arguments[2]: CallExpression[150,159]
        callee: Identifier[150,151] name="f"
        arguments: Identifier[152,158] name="String"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'x' has already been declared (4:9)
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function x(){return 1}var foo=!(x(),y),y;function f(g){var a,b,c;b=a;return[a=g(c),b,c]}console.log(foo,y,f(String));
```
