## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] ,[13,14] name[15,16] )[16,17] {[18,19] var[32,35] name[36,37] =[38,39] name[40,41] [[41,42] name[42,43] ][43,44] ;[44,45] return[58,64] delete[65,71] name[72,73] ;[73,74] }[83,84] function[93,101] name[102,104] ([104,105] name[105,106] )[106,107] {[108,109] var[122,125] name[126,127] =[128,129] !/~[130,131] !/~[131,132] name[132,133] ;[133,134] return[147,153] name[154,155] </>/<=/>=[156,157] +/-[158,159] name[159,160] ;[160,161] }[170,171] function[180,188] name[189,191] ([191,192] name[192,193] )[193,194] {[195,196] comment[209,236|211,236|209,211]// var[249,252] name[253,254] =[255,256] num[257,258] ;[258,259] return[272,278] name[279,280] ++/--[280,282] ;[282,283] }[292,293] function[302,310] name[311,313] ([313,314] name[314,315] )[315,316] {[317,318] comment[331,358|333,358|331,333]// var[371,374] name[375,376] =[377,378] num[379,380] ;[380,381] return[394,400] ++/--[401,403] name[403,404] ;[404,405] }[414,415] function[424,432] name[433,435] ([435,436] name[436,437] )[437,438] {[439,440] comment[453,484|455,484|453,455]// var[497,500] name[501,502] =[503,504] num[505,506] +/-[507,508] name[509,510] ;[510,511] return[524,530] name[531,532] ++/--[532,534] ;[534,535] }[544,545] function[554,562] name[563,565] ([565,566] name[566,567] )[567,568] {[569,570] comment[583,614|585,614|583,585]// var[627,630] name[631,632] =[633,634] num[635,636] +/-[637,638] name[639,640] ;[640,641] return[654,660] ++/--[661,663] name[663,664] ;[664,665] }[674,675] end=676
```

## parses: tree

```
Program[0,676] sourceType="script"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,11] name="f0"
    params[0]: Identifier[12,13] name="o"
    params[1]: Identifier[15,16] name="p"
    body: BlockStatement[18,84]
      body[0]: VariableDeclaration[32,45] kind="var"
        declarations: VariableDeclarator[36,44]
          id: Identifier[36,37] name="x"
          init: MemberExpression[40,44] computed
            object: Identifier[40,41] name="o"
            property: Identifier[42,43] name="p"
      body[1]: ReturnStatement[58,74]
        argument: UnaryExpression[65,73] prefix operator="delete"
          argument: Identifier[72,73] name="x"
  body[1]: FunctionDeclaration[93,171]
    id: Identifier[102,104] name="f1"
    params: Identifier[105,106] name="n"
    body: BlockStatement[108,171]
      body[0]: VariableDeclaration[122,134] kind="var"
        declarations: VariableDeclarator[126,133]
          id: Identifier[126,127] name="k"
          init: UnaryExpression[130,133] prefix operator="!"
            argument: UnaryExpression[131,133] prefix operator="!"
              argument: Identifier[132,133] name="n"
      body[1]: ReturnStatement[147,161]
        argument: BinaryExpression[154,160] operator=">"
          left: Identifier[154,155] name="n"
          right: UnaryExpression[158,160] prefix operator="+"
            argument: Identifier[159,160] name="k"
  body[2]: FunctionDeclaration[180,293]
    id: Identifier[189,191] name="f2"
    params: Identifier[192,193] name="n"
    body: BlockStatement[195,293]
      body[0]: VariableDeclaration[249,259] kind="var"
        declarations: VariableDeclarator[253,258]
          id: Identifier[253,254] name="k"
          init: Literal[257,258] value=7 raw="7"
      body[1]: ReturnStatement[272,283]
        argument: UpdateExpression[279,282] operator="--"
          argument: Identifier[279,280] name="k"
  body[3]: FunctionDeclaration[302,415]
    id: Identifier[311,313] name="f3"
    params: Identifier[314,315] name="n"
    body: BlockStatement[317,415]
      body[0]: VariableDeclaration[371,381] kind="var"
        declarations: VariableDeclarator[375,380]
          id: Identifier[375,376] name="k"
          init: Literal[379,380] value=7 raw="7"
      body[1]: ReturnStatement[394,405]
        argument: UpdateExpression[401,404] prefix operator="++"
          argument: Identifier[403,404] name="k"
  body[4]: FunctionDeclaration[424,545]
    id: Identifier[433,435] name="f4"
    params: Identifier[436,437] name="n"
    body: BlockStatement[439,545]
      body[0]: VariableDeclaration[497,511] kind="var"
        declarations: VariableDeclarator[501,510]
          id: Identifier[501,502] name="k"
          init: BinaryExpression[505,510] operator="-"
            left: Literal[505,506] value=8 raw="8"
            right: Identifier[509,510] name="n"
      body[1]: ReturnStatement[524,535]
        argument: UpdateExpression[531,534] operator="--"
          argument: Identifier[531,532] name="k"
  body[5]: FunctionDeclaration[554,675]
    id: Identifier[563,565] name="f5"
    params: Identifier[566,567] name="n"
    body: BlockStatement[569,675]
      body[0]: VariableDeclaration[627,641] kind="var"
        declarations: VariableDeclarator[631,640]
          id: Identifier[631,632] name="k"
          init: BinaryExpression[635,640] operator="-"
            left: Literal[635,636] value=9 raw="9"
            right: Identifier[639,640] name="n"
      body[1]: ReturnStatement[654,665]
        argument: UpdateExpression[661,664] prefix operator="++"
          argument: Identifier[663,664] name="k"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (3:19)
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"collapse_vars":true,"comparisons":true,"conditionals":true,"dead_code":true,"evaluate":true,"hoist_funs":true,"if_return":true,"join_vars":true,"keep_fargs":true,"loops":true,"properties":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false}: code

```
function f0(o,p){return o[p],!1}function f1(n){return n>+!!n}function f2(n){var k=7;return k--}function f3(n){var k=7;return++k}function f4(n){var k=8-n;return k--}function f5(n){var k=9-n;return++k}
```
