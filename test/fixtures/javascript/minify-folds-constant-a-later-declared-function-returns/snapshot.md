## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[15,21] :[21,22] function[23,31] ([32,33] )[33,34] {[35,36] const[39,44] name[45,46] =[47,48] name[49,50] ([50,51] )[51,52] ;[52,53] name[56,63] .[63,64] name[64,67] ([67,68] name[68,69] )[69,70] ;[70,71] return[74,80] name[81,82] ;[82,83] function[86,94] name[95,96] ([96,97] )[97,98] {[99,100] return[104,110] num[111,112] ;[112,113] }[116,117] }[119,120] ,[120,121] name[123,130] :[130,131] function[132,140] ([141,142] )[142,143] {[144,145] {[148,149] const[153,158] name[159,160] =[161,162] name[163,164] ([164,165] )[165,166] ;[166,167] name[171,178] .[178,179] name[179,182] ([182,183] name[183,184] )[184,185] ;[185,186] return[190,196] name[197,198] ;[198,199] }[202,203] function[206,214] name[215,216] ([216,217] )[217,218] {[219,220] return[224,230] num[231,232] ;[232,233] }[236,237] }[239,240] }[241,242] ;[242,243] for[244,247] ([248,249] var[249,252] name[253,257] in[258,260] name[261,266] )[266,267] name[268,275] .[275,276] name[276,279] ([279,280] name[280,284] ,[284,285] name[286,291] [[291,292] name[292,296] ][296,297] ([297,298] )[298,299] )[299,300] ;[300,301] name[302,309] .[309,310] name[310,313] ([313,314] delete[314,320] name[321,325] )[325,326] ;[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="script"
  body[0]: VariableDeclaration[0,243] kind="var"
    declarations: VariableDeclarator[4,242]
      id: Identifier[4,9] name="cases"
      init: ObjectExpression[12,242]
        properties[0]: Property[15,120] kind="init"
          key: Identifier[15,21] name="inBody"
          value: FunctionExpression[23,120]
            body: BlockStatement[35,120]
              body[0]: VariableDeclaration[39,53] kind="const"
                declarations: VariableDeclarator[45,52]
                  id: Identifier[45,46] name="a"
                  init: CallExpression[49,52]
                    callee: Identifier[49,50] name="g"
              body[1]: ExpressionStatement[56,71]
                expression: CallExpression[56,70]
                  callee: MemberExpression[56,67]
                    object: Identifier[56,63] name="console"
                    property: Identifier[64,67] name="log"
                  arguments: Identifier[68,69] name="a"
              body[2]: ReturnStatement[74,83]
                argument: Identifier[81,82] name="a"
              body[3]: FunctionDeclaration[86,117]
                id: Identifier[95,96] name="g"
                body: BlockStatement[99,117]
                  body: ReturnStatement[104,113]
                    argument: Literal[111,112] value=2 raw="2"
        properties[1]: Property[123,240] kind="init"
          key: Identifier[123,130] name="inBlock"
          value: FunctionExpression[132,240]
            body: BlockStatement[144,240]
              body[0]: BlockStatement[148,203]
                body[0]: VariableDeclaration[153,167] kind="const"
                  declarations: VariableDeclarator[159,166]
                    id: Identifier[159,160] name="a"
                    init: CallExpression[163,166]
                      callee: Identifier[163,164] name="g"
                body[1]: ExpressionStatement[171,186]
                  expression: CallExpression[171,185]
                    callee: MemberExpression[171,182]
                      object: Identifier[171,178] name="console"
                      property: Identifier[179,182] name="log"
                    arguments: Identifier[183,184] name="a"
                body[2]: ReturnStatement[190,199]
                  argument: Identifier[197,198] name="a"
              body[1]: FunctionDeclaration[206,237]
                id: Identifier[215,216] name="g"
                body: BlockStatement[219,237]
                  body: ReturnStatement[224,233]
                    argument: Literal[231,232] value=3 raw="3"
  body[1]: ForInStatement[244,301]
    left: VariableDeclaration[249,257] kind="var"
      declarations: VariableDeclarator[253,257]
        id: Identifier[253,257] name="name"
    right: Identifier[261,266] name="cases"
    body: ExpressionStatement[268,301]
      expression: CallExpression[268,300]
        callee: MemberExpression[268,279]
          object: Identifier[268,275] name="console"
          property: Identifier[276,279] name="log"
        arguments[0]: Identifier[280,284] name="name"
        arguments[1]: CallExpression[286,299]
          callee: MemberExpression[286,297] computed
            object: Identifier[286,291] name="cases"
            property: Identifier[292,296] name="name"
  body[2]: ExpressionStatement[302,327]
    expression: CallExpression[302,326]
      callee: MemberExpression[302,313]
        object: Identifier[302,309] name="console"
        property: Identifier[310,313] name="log"
      arguments: UnaryExpression[314,325] prefix operator="delete"
        argument: Identifier[321,325] name="name"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (22:12)
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var cases={inBody:function(){return console.log(2),2},inBlock:function(){return console.log(3),3}};for(var name in cases)console.log(name,cases[name]());console.log(delete name);
```
