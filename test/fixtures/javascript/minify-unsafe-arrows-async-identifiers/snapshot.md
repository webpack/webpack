## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] function[12,20] ([20,21] name[21,22] )[22,23] {[23,24] name[25,32] .[32,33] name[33,36] ([36,37] string[37,44|38,43]="async" ,[44,45] name[46,47] )[47,48] ;[48,49] }[50,51] ;[51,52] var[61,64] name[65,70] =[71,72] function[73,81] ([81,82] name[82,83] )[83,84] {[84,85] name[86,93] .[93,94] name[94,97] ([97,98] string[98,105|99,104]="await" ,[105,106] name[107,108] )[108,109] ;[109,110] }[111,112] ;[112,113] name[122,127] ([127,128] num[128,129] )[129,130] ;[130,131] name[140,145] ([145,146] num[146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="script"
  body[0]: VariableDeclaration[0,52] kind="var"
    declarations: VariableDeclarator[4,51]
      id: Identifier[4,9] name="async"
      init: FunctionExpression[12,51]
        params: Identifier[21,22] name="x"
        body: BlockStatement[23,51]
          body: ExpressionStatement[25,49]
            expression: CallExpression[25,48]
              callee: MemberExpression[25,36]
                object: Identifier[25,32] name="console"
                property: Identifier[33,36] name="log"
              arguments[0]: Literal[37,44] value="async" raw="\"async\""
              arguments[1]: Identifier[46,47] name="x"
  body[1]: VariableDeclaration[61,113] kind="var"
    declarations: VariableDeclarator[65,112]
      id: Identifier[65,70] name="await"
      init: FunctionExpression[73,112]
        params: Identifier[82,83] name="x"
        body: BlockStatement[84,112]
          body: ExpressionStatement[86,110]
            expression: CallExpression[86,109]
              callee: MemberExpression[86,97]
                object: Identifier[86,93] name="console"
                property: Identifier[94,97] name="log"
              arguments[0]: Literal[98,105] value="await" raw="\"await\""
              arguments[1]: Identifier[107,108] name="x"
  body[2]: ExpressionStatement[122,131]
    expression: CallExpression[122,130]
      callee: Identifier[122,127] name="async"
      arguments: Literal[128,129] value=1 raw="1"
  body[3]: ExpressionStatement[140,149]
    expression: CallExpression[140,148]
      callee: Identifier[140,145] name="await"
      arguments: Literal[146,147] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:12)
```

## prints {"mode":"minify","compress":{"defaults":false,"unsafe_arrows":true,"ecma":2015},"mangle":false}: code

```
var async=x=>{console.log("async",x)},await=x=>{console.log("await",x)};async(1);await(2);
```
