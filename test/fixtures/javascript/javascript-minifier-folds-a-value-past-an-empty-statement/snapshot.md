## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[15,27] :[27,28] function[29,37] ([38,39] )[39,40] {[41,42] const[45,50] name[51,57] =[58,59] [[60,61] name[61,68] .[68,69] name[69,72] ([72,73] string[73,81|74,80]="schema" )[81,82] ][82,83] ;[83,84] ;[87,88] comment[88,100|90,100|88,90]// const[103,108] name[109,116] =[117,118] name[119,125] .[125,126] name[126,132] ([132,133] name[133,140] .[140,141] name[141,144] ([144,145] string[145,154|146,153]="records" )[154,155] )[155,156] ;[156,157] return[160,166] name[167,174] .[174,175] name[175,181] ;[181,182] }[184,185] ,[185,186] name[188,195] :[195,196] function[197,205] ([206,207] )[207,208] {[209,210] const[213,218] name[219,224] =[225,226] name[227,234] .[234,235] name[235,238] ([238,239] string[239,246|240,245]="first" )[246,247] ;[247,248] ;[251,252] comment[252,266|254,266|252,254]// const[269,274] name[275,281] =[282,283] name[284,291] .[291,292] name[292,295] ([295,296] string[296,304|297,303]="second" )[304,305] ;[305,306] comment[309,322|311,322|309,311]// ;[325,326] ;[329,330] return[333,339] [[340,341] name[341,346] ,[346,347] name[348,354] ][354,355] ;[355,356] }[358,359] ,[359,360] name[362,369] :[369,370] function[371,379] ([380,381] )[381,382] {[383,384] const[387,392] name[393,398] =[399,400] [[401,402] name[402,409] .[409,410] name[410,413] ([413,414] string[414,421|415,420]="value" )[421,422] ][422,423] ;[423,424] comment[427,482|429,482|427,429]// name[485,492] .[492,493] name[493,496] ([496,497] string[497,506|498,505]="between" )[506,507] ;[507,508] return[511,517] name[518,523] .[523,524] name[524,530] ;[530,531] }[533,534] }[535,536] ;[536,537] for[538,541] ([542,543] var[543,546] name[547,551] in[552,554] name[555,560] )[560,561] name[562,569] .[569,570] name[570,573] ([573,574] name[574,578] ,[578,579] name[580,585] [[585,586] name[586,590] ][590,591] ([591,592] )[592,593] )[593,594] ;[594,595] name[596,603] .[603,604] name[604,607] ([607,608] delete[608,614] name[615,619] )[619,620] ;[620,621] end=622
```

## parses: tree

```
Program[0,622] sourceType="script"
  body[0]: VariableDeclaration[0,537] kind="var"
    declarations: VariableDeclarator[4,536]
      id: Identifier[4,9] name="cases"
      init: ObjectExpression[12,536]
        properties[0]: Property[15,185] kind="init"
          key: Identifier[15,27] name="concatenated"
          value: FunctionExpression[29,185]
            body: BlockStatement[41,185]
              body[0]: VariableDeclaration[45,84] kind="const"
                declarations: VariableDeclarator[51,83]
                  id: Identifier[51,57] name="schema"
                  init: ArrayExpression[60,83]
                    elements: CallExpression[61,82]
                      callee: MemberExpression[61,72]
                        object: Identifier[61,68] name="console"
                        property: Identifier[69,72] name="log"
                      arguments: Literal[73,81] value="schema" raw="\"schema\""
              body[1]: EmptyStatement[87,88]
              body[2]: VariableDeclaration[103,157] kind="const"
                declarations: VariableDeclarator[109,156]
                  id: Identifier[109,116] name="records"
                  init: CallExpression[119,156]
                    callee: MemberExpression[119,132]
                      object: Identifier[119,125] name="schema"
                      property: Identifier[126,132] name="concat"
                    arguments: CallExpression[133,155]
                      callee: MemberExpression[133,144]
                        object: Identifier[133,140] name="console"
                        property: Identifier[141,144] name="log"
                      arguments: Literal[145,154] value="records" raw="\"records\""
              body[3]: ReturnStatement[160,182]
                argument: MemberExpression[167,181]
                  object: Identifier[167,174] name="records"
                  property: Identifier[175,181] name="length"
        properties[1]: Property[188,359] kind="init"
          key: Identifier[188,195] name="chained"
          value: FunctionExpression[197,359]
            body: BlockStatement[209,359]
              body[0]: VariableDeclaration[213,248] kind="const"
                declarations: VariableDeclarator[219,247]
                  id: Identifier[219,224] name="first"
                  init: CallExpression[227,247]
                    callee: MemberExpression[227,238]
                      object: Identifier[227,234] name="console"
                      property: Identifier[235,238] name="log"
                    arguments: Literal[239,246] value="first" raw="\"first\""
              body[1]: EmptyStatement[251,252]
              body[2]: VariableDeclaration[269,306] kind="const"
                declarations: VariableDeclarator[275,305]
                  id: Identifier[275,281] name="second"
                  init: CallExpression[284,305]
                    callee: MemberExpression[284,295]
                      object: Identifier[284,291] name="console"
                      property: Identifier[292,295] name="log"
                    arguments: Literal[296,304] value="second" raw="\"second\""
              body[3]: EmptyStatement[325,326]
              body[4]: EmptyStatement[329,330]
              body[5]: ReturnStatement[333,356]
                argument: ArrayExpression[340,355]
                  elements[0]: Identifier[341,346] name="first"
                  elements[1]: Identifier[348,354] name="second"
        properties[2]: Property[362,534] kind="init"
          key: Identifier[362,369] name="guarded"
          value: FunctionExpression[371,534]
            body: BlockStatement[383,534]
              body[0]: VariableDeclaration[387,424] kind="const"
                declarations: VariableDeclarator[393,423]
                  id: Identifier[393,398] name="value"
                  init: ArrayExpression[401,423]
                    elements: CallExpression[402,422]
                      callee: MemberExpression[402,413]
                        object: Identifier[402,409] name="console"
                        property: Identifier[410,413] name="log"
                      arguments: Literal[414,421] value="value" raw="\"value\""
              body[1]: ExpressionStatement[485,508]
                expression: CallExpression[485,507]
                  callee: MemberExpression[485,496]
                    object: Identifier[485,492] name="console"
                    property: Identifier[493,496] name="log"
                  arguments: Literal[497,506] value="between" raw="\"between\""
              body[2]: ReturnStatement[511,531]
                argument: MemberExpression[518,530]
                  object: Identifier[518,523] name="value"
                  property: Identifier[524,530] name="length"
  body[1]: ForInStatement[538,595]
    left: VariableDeclaration[543,551] kind="var"
      declarations: VariableDeclarator[547,551]
        id: Identifier[547,551] name="name"
    right: Identifier[555,560] name="cases"
    body: ExpressionStatement[562,595]
      expression: CallExpression[562,594]
        callee: MemberExpression[562,573]
          object: Identifier[562,569] name="console"
          property: Identifier[570,573] name="log"
        arguments[0]: Identifier[574,578] name="name"
        arguments[1]: CallExpression[580,593]
          callee: MemberExpression[580,591] computed
            object: Identifier[580,585] name="cases"
            property: Identifier[586,590] name="name"
  body[2]: ExpressionStatement[596,621]
    expression: CallExpression[596,620]
      callee: MemberExpression[596,607]
        object: Identifier[596,603] name="console"
        property: Identifier[604,607] name="log"
      arguments: UnaryExpression[608,619] prefix operator="delete"
        argument: Identifier[615,619] name="name"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (25:12)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var cases={concatenated:function(){return[console.log("schema")].concat(console.log("records")).length},chained:function(){return[console.log("first"),console.log("second")]},guarded:function(){let value=[console.log("value")];return console.log("between"),value.length}};for(var name in cases)console.log(name,cases[name]());console.log(delete name);
```
