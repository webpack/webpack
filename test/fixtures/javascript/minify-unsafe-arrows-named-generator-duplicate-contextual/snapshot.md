## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] function[6,14] name[15,20] ([20,21] )[21,22] {[22,23] return[23,29] name[30,35] ==/!=/===/!==[35,38] name[38,39] }[39,40] ,[40,41] name[41,42] =[42,43] function[43,51] *[51,52] ([52,53] )[53,54] {[54,55] name[55,60] num[61,62] }[62,63] ,[63,64] name[64,65] =[65,66] function[66,74] ([74,75] name[75,76] ,[76,77] name[77,78] )[78,79] {[79,80] return[80,86] name[87,88] }[88,89] ,[89,90] name[90,91] =[91,92] function[92,100] ([100,101] name[101,106] )[106,107] {[107,108] return[108,114] name[115,120] }[120,121] ,[121,122] name[122,123] =[123,124] function[124,132] ([132,133] name[133,138] )[138,139] {[139,140] return[140,146] name[147,152] }[152,153] ;[153,154] name[154,161] .[161,162] name[162,165] ([165,166] name[166,167] ([167,168] )[168,169] ,[169,170] name[170,171] ([171,172] )[172,173] .[173,174] name[174,178] ([178,179] )[179,180] .[180,181] name[181,186] ,[186,187] name[187,188] ([188,189] num[189,190] ,[190,191] num[191,192] )[192,193] ,[193,194] name[194,195] ([195,196] num[196,197] )[197,198] ,[198,199] name[199,200] ([200,201] num[201,202] )[202,203] )[203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="script"
  body[0]: VariableDeclaration[0,154] kind="var"
    declarations[0]: VariableDeclarator[4,40]
      id: Identifier[4,5] name="n"
      init: FunctionExpression[6,40]
        id: Identifier[15,20] name="named"
        body: BlockStatement[22,40]
          body: ReturnStatement[23,39]
            argument: BinaryExpression[30,39] operator="==="
              left: Identifier[30,35] name="named"
              right: Identifier[38,39] name="n"
    declarations[1]: VariableDeclarator[41,63]
      id: Identifier[41,42] name="g"
      init: FunctionExpression[43,63] generator
        body: BlockStatement[54,63]
          body: ExpressionStatement[55,62]
            expression: YieldExpression[55,62]
              argument: Literal[61,62] value=3 raw="3"
    declarations[2]: VariableDeclarator[64,89]
      id: Identifier[64,65] name="d"
      init: FunctionExpression[66,89]
        params[0]: Identifier[75,76] name="a"
        params[1]: Identifier[77,78] name="a"
        body: BlockStatement[79,89]
          body: ReturnStatement[80,88]
            argument: Identifier[87,88] name="a"
    declarations[3]: VariableDeclarator[90,121]
      id: Identifier[90,91] name="a"
      init: FunctionExpression[92,121]
        params: Identifier[101,106] name="await"
        body: BlockStatement[107,121]
          body: ReturnStatement[108,120]
            argument: Identifier[115,120] name="await"
    declarations[4]: VariableDeclarator[122,153]
      id: Identifier[122,123] name="b"
      init: FunctionExpression[124,153]
        params: Identifier[133,138] name="yield"
        body: BlockStatement[139,153]
          body: ReturnStatement[140,152]
            argument: Identifier[147,152] name="yield"
  body[1]: ExpressionStatement[154,204]
    expression: CallExpression[154,204]
      callee: MemberExpression[154,165]
        object: Identifier[154,161] name="console"
        property: Identifier[162,165] name="log"
      arguments[0]: CallExpression[166,169]
        callee: Identifier[166,167] name="n"
      arguments[1]: MemberExpression[170,186]
        object: CallExpression[170,180]
          callee: MemberExpression[170,178]
            object: CallExpression[170,173]
              callee: Identifier[170,171] name="g"
            property: Identifier[174,178] name="next"
        property: Identifier[181,186] name="value"
      arguments[2]: CallExpression[187,193]
        callee: Identifier[187,188] name="d"
        arguments[0]: Literal[189,190] value=1 raw="1"
        arguments[1]: Literal[191,192] value=2 raw="2"
      arguments[3]: CallExpression[194,198]
        callee: Identifier[194,195] name="a"
        arguments: Literal[196,197] value=3 raw="3"
      arguments[4]: CallExpression[199,203]
        callee: Identifier[199,200] name="b"
        arguments: Literal[201,202] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:77)
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true}}: code

```
var n=function named(){return named===n},g=function*(){yield 3},d=function(a,a){return a},a=function(await){return await},b=function(yield){return yield};console.log(n(),g().next().value,d(1,2),a(3),b(4));
```
