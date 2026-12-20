## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] name[19,22] name[23,24] =[25,26] {[27,28] name[29,36] :[36,37] false[38,43] ,[43,44] name[45,51] :[51,52] string[53,55|54,54]="" }[56,57] ;[57,58] return[59,65] name[66,67] ([67,68] name[68,69] ,[69,70] name[71,72] )[72,73] }[74,75] function[76,84] name[85,86] ([86,87] name[87,88] )[88,89] {[90,91] name[92,95] name[96,97] =[98,99] [[100,101] num[101,102] ,[102,103] [[104,105] string[105,108|106,107]="a" ][108,109] ][109,110] ;[110,111] return[112,118] name[119,120] .[120,121] name[121,124] ([124,125] ([125,126] )[126,127] =>[128,130] name[131,132] )[132,133] }[134,135] function[136,144] name[145,146] ([146,147] )[147,148] {[149,150] name[151,154] name[155,156] =[157,158] {[159,160] }[160,161] ;[161,162] return[163,169] delete[170,176] name[177,178] }[179,180] end=180
```

## parses: tree

```
Program[0,180] sourceType="script"
  body[0]: FunctionDeclaration[0,75]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="n"
    params[1]: Identifier[14,15] name="e"
    body: BlockStatement[17,75]
      body[0]: VariableDeclaration[19,58] kind="let"
        declarations: VariableDeclarator[23,57]
          id: Identifier[23,24] name="A"
          init: ObjectExpression[27,57]
            properties[0]: Property[29,43] kind="init"
              key: Identifier[29,36] name="negated"
              value: Literal[38,43] value=false raw="false"
            properties[1]: Property[45,55] kind="init"
              key: Identifier[45,51] name="prefix"
              value: Literal[53,55] raw="\"\""
      body[1]: ReturnStatement[59,73]
        argument: CallExpression[66,73]
          callee: Identifier[66,67] name="n"
          arguments[0]: Identifier[68,69] name="e"
          arguments[1]: Identifier[71,72] name="A"
  body[1]: FunctionDeclaration[76,135]
    id: Identifier[85,86] name="k"
    params: Identifier[87,88] name="n"
    body: BlockStatement[90,135]
      body[0]: VariableDeclaration[92,111] kind="let"
        declarations: VariableDeclarator[96,110]
          id: Identifier[96,97] name="C"
          init: ArrayExpression[100,110]
            elements[0]: Literal[101,102] value=1 raw="1"
            elements[1]: ArrayExpression[104,109]
              elements: Literal[105,108] value="a" raw="\"a\""
      body[1]: ReturnStatement[112,133]
        argument: CallExpression[119,133]
          callee: MemberExpression[119,124]
            object: Identifier[119,120] name="n"
            property: Identifier[121,124] name="map"
          arguments: ArrowFunctionExpression[125,132] expression
            body: Identifier[131,132] name="C"
  body[2]: FunctionDeclaration[136,180]
    id: Identifier[145,146] name="m"
    body: BlockStatement[149,180]
      body[0]: VariableDeclaration[151,162] kind="let"
        declarations: VariableDeclarator[155,161]
          id: Identifier[155,156] name="D"
          init: ObjectExpression[159,161]
      body[1]: ReturnStatement[163,178]
        argument: UnaryExpression[170,178] prefix operator="delete"
          argument: Identifier[177,178] name="D"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:170)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e,n){return e(n,{negated:!1,prefix:""})}function k(e){let n=[1,["a"]];return e.map(()=>n)}function m(){return!1}
```
