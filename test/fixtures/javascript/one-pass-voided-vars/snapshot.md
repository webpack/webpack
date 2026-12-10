## tokenizes: tokens

```
comment[0,76|2,76|0,2]// !/~[77,78] ([78,79] function[79,87] ([88,89] )[89,90] {[91,92] name[94,101] .[101,102] name[102,105] ([105,106] name[106,111] ==/!=/===/!==[112,115] void[116,120] num[121,122] ?[123,124] string[125,131|126,130]="PASS" :[132,133] string[134,140|135,139]="FAIL" )[140,141] ;[141,142] var[144,147] name[148,153] ;[153,154] }[155,156] )[156,157] ([157,158] )[158,159] ;[159,160] function[161,169] name[170,174] ([174,175] )[175,176] {[177,178] var[180,183] name[184,188] ;[188,189] return[191,197] [[198,199] typeof[199,205] name[206,210] ,[210,211] {[212,213] name[214,218] }[219,220] ][220,221] ;[221,222] }[223,224] name[225,232] .[232,233] name[233,236] ([236,237] name[237,241] .[241,242] name[242,251] ([251,252] name[252,256] ([256,257] )[257,258] )[258,259] )[259,260] ;[260,261] function[262,270] name[271,280] ([280,281] )[281,282] {[283,284] var[286,289] name[290,294] ;[294,295] return[297,303] {[304,305] name[306,310] }[311,312] ;[312,313] }[314,315] name[316,323] .[323,324] name[324,327] ([327,328] string[328,334|329,333]="none" in[335,337] name[338,347] ([347,348] )[348,349] )[349,350] ;[350,351] function[352,360] name[361,373] ([373,374] )[374,375] {[376,377] var[379,382] name[383,388] ;[388,389] return[391,397] delete[398,404] ([405,406] name[406,411] )[411,412] ;[412,413] }[414,415] name[416,423] .[423,424] name[424,427] ([427,428] name[428,440] ([440,441] )[441,442] )[442,443] ;[443,444] comment[445,511|447,511|445,447]// var[512,515] name[516,521] =[522,523] string[524,531|525,530]="outer" ;[531,532] function[533,541] name[542,548] ([548,549] )[549,550] {[551,552] function[554,562] name[563,567] ([567,568] )[568,569] {[570,571] return[574,580] name[581,586] ;[586,587] }[589,590] return[592,598] name[599,603] ([603,604] )[604,605] ;[605,606] var[608,611] name[612,617] ;[617,618] }[619,620] name[621,628] .[628,629] name[629,632] ([632,633] name[633,639] ([639,640] )[640,641] )[641,642] ;[642,643] comment[644,715|646,715|644,646]// comment[716,736|718,736|716,718]// function[737,745] name[746,750] ([750,751] )[751,752] {[753,754] var[756,759] name[760,767] ,[767,768] name[769,776] ,[776,777] name[778,783] ;[783,784] [[786,787] name[787,794] ][794,795] =[796,797] [[798,799] num[799,800] ][800,801] ;[801,802] for[804,807] ([808,809] var[809,812] name[813,817] ;[817,818] ;[819,820] )[821,822] break[823,828] ;[828,829] return[831,837] [[838,839] delete[839,845] name[846,853] ,[853,854] name[855,862] ,[862,863] name[864,868] ,[868,869] name[870,875] ,[875,876] name[877,882] ,[882,883] name[884,889] ][889,890] ;[890,891] }[892,893] name[894,901] .[901,902] name[902,905] ([905,906] name[906,910] ([910,911] )[911,912] .[912,913] name[913,917] ([917,918] )[918,919] )[919,920] ;[920,921] try[922,925] {[926,927] ([929,930] function[930,938] ([939,940] )[940,941] {[942,943] var[946,949] name[950,956] ;[956,957] name[960,966] .[966,967] name[967,968] ;[968,969] }[971,972] )[972,973] ([973,974] )[974,975] ;[975,976] }[977,978] catch[979,984] ([985,986] name[986,991] )[991,992] {[993,994] name[996,1003] .[1003,1004] name[1004,1007] ([1007,1008] name[1008,1013] instanceof[1014,1024] name[1025,1034] )[1034,1035] ;[1035,1036] }[1037,1038] end=1039
```

## parses: tree

```
Program[0,1039] sourceType="script"
  body[0]: ExpressionStatement[77,160]
    expression: UnaryExpression[77,159] prefix operator="!"
      argument: CallExpression[78,159]
        callee: FunctionExpression[79,156]
          body: BlockStatement[91,156]
            body[0]: ExpressionStatement[94,142]
              expression: CallExpression[94,141]
                callee: MemberExpression[94,105]
                  object: Identifier[94,101] name="console"
                  property: Identifier[102,105] name="log"
                arguments: ConditionalExpression[106,140]
                  test: BinaryExpression[106,122] operator="==="
                    left: Identifier[106,111] name="unset"
                    right: UnaryExpression[116,122] prefix operator="void"
                      argument: Literal[121,122] value=0 raw="0"
                  consequent: Literal[125,131] value="PASS" raw="\"PASS\""
                  alternate: Literal[134,140] value="FAIL" raw="\"FAIL\""
            body[1]: VariableDeclaration[144,154] kind="var"
              declarations: VariableDeclarator[148,153]
                id: Identifier[148,153] name="unset"
  body[1]: FunctionDeclaration[161,224]
    id: Identifier[170,174] name="read"
    body: BlockStatement[177,224]
      body[0]: VariableDeclaration[180,189] kind="var"
        declarations: VariableDeclarator[184,188]
          id: Identifier[184,188] name="none"
      body[1]: ReturnStatement[191,222]
        argument: ArrayExpression[198,221]
          elements[0]: UnaryExpression[199,210] prefix operator="typeof"
            argument: Identifier[206,210] name="none"
          elements[1]: ObjectExpression[212,220]
            properties: Property[214,218] shorthand kind="init"
              key: Identifier[214,218] name="none"
              value: Identifier[214,218] name="none"
  body[2]: ExpressionStatement[225,261]
    expression: CallExpression[225,260]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments: CallExpression[237,259]
        callee: MemberExpression[237,251]
          object: Identifier[237,241] name="JSON"
          property: Identifier[242,251] name="stringify"
        arguments: CallExpression[252,258]
          callee: Identifier[252,256] name="read"
  body[3]: FunctionDeclaration[262,315]
    id: Identifier[271,280] name="shorthand"
    body: BlockStatement[283,315]
      body[0]: VariableDeclaration[286,295] kind="var"
        declarations: VariableDeclarator[290,294]
          id: Identifier[290,294] name="none"
      body[1]: ReturnStatement[297,313]
        argument: ObjectExpression[304,312]
          properties: Property[306,310] shorthand kind="init"
            key: Identifier[306,310] name="none"
            value: Identifier[306,310] name="none"
  body[4]: ExpressionStatement[316,351]
    expression: CallExpression[316,350]
      callee: MemberExpression[316,327]
        object: Identifier[316,323] name="console"
        property: Identifier[324,327] name="log"
      arguments: BinaryExpression[328,349] operator="in"
        left: Literal[328,334] value="none" raw="\"none\""
        right: CallExpression[338,349]
          callee: Identifier[338,347] name="shorthand"
  body[5]: FunctionDeclaration[352,415]
    id: Identifier[361,373] name="deletesNamed"
    body: BlockStatement[376,415]
      body[0]: VariableDeclaration[379,389] kind="var"
        declarations: VariableDeclarator[383,388]
          id: Identifier[383,388] name="named"
      body[1]: ReturnStatement[391,413]
        argument: UnaryExpression[398,412] prefix operator="delete"
          argument: Identifier[406,411] name="named"
  body[6]: ExpressionStatement[416,444]
    expression: CallExpression[416,443]
      callee: MemberExpression[416,427]
        object: Identifier[416,423] name="console"
        property: Identifier[424,427] name="log"
      arguments: CallExpression[428,442]
        callee: Identifier[428,440] name="deletesNamed"
  body[7]: VariableDeclaration[512,532] kind="var"
    declarations: VariableDeclarator[516,531]
      id: Identifier[516,521] name="outer"
      init: Literal[524,531] value="outer" raw="\"outer\""
  body[8]: FunctionDeclaration[533,620]
    id: Identifier[542,548] name="nested"
    body: BlockStatement[551,620]
      body[0]: FunctionDeclaration[554,590]
        id: Identifier[563,567] name="read"
        body: BlockStatement[570,590]
          body: ReturnStatement[574,587]
            argument: Identifier[581,586] name="outer"
      body[1]: ReturnStatement[592,606]
        argument: CallExpression[599,605]
          callee: Identifier[599,603] name="read"
      body[2]: VariableDeclaration[608,618] kind="var"
        declarations: VariableDeclarator[612,617]
          id: Identifier[612,617] name="outer"
  body[9]: ExpressionStatement[621,643]
    expression: CallExpression[621,642]
      callee: MemberExpression[621,632]
        object: Identifier[621,628] name="console"
        property: Identifier[629,632] name="log"
      arguments: CallExpression[633,641]
        callee: Identifier[633,639] name="nested"
  body[10]: FunctionDeclaration[737,893]
    id: Identifier[746,750] name="kept"
    body: BlockStatement[753,893]
      body[0]: VariableDeclaration[756,784] kind="var"
        declarations[0]: VariableDeclarator[760,767]
          id: Identifier[760,767] name="deleted"
        declarations[1]: VariableDeclarator[769,776]
          id: Identifier[769,776] name="pattern"
        declarations[2]: VariableDeclarator[778,783]
          id: Identifier[778,783] name="often"
      body[1]: ExpressionStatement[786,802]
        expression: AssignmentExpression[786,801] operator="="
          left: ArrayPattern[786,795]
            elements: Identifier[787,794] name="pattern"
          right: ArrayExpression[798,801]
            elements: Literal[799,800] value=1 raw="1"
      body[2]: ForStatement[804,829]
        init: VariableDeclaration[809,817] kind="var"
          declarations: VariableDeclarator[813,817]
            id: Identifier[813,817] name="head"
        body: BreakStatement[823,829]
      body[3]: ReturnStatement[831,891]
        argument: ArrayExpression[838,890]
          elements[0]: UnaryExpression[839,853] prefix operator="delete"
            argument: Identifier[846,853] name="deleted"
          elements[1]: Identifier[855,862] name="pattern"
          elements[2]: Identifier[864,868] name="head"
          elements[3]: Identifier[870,875] name="often"
          elements[4]: Identifier[877,882] name="often"
          elements[5]: Identifier[884,889] name="often"
  body[11]: ExpressionStatement[894,921]
    expression: CallExpression[894,920]
      callee: MemberExpression[894,905]
        object: Identifier[894,901] name="console"
        property: Identifier[902,905] name="log"
      arguments: CallExpression[906,919]
        callee: MemberExpression[906,917]
          object: CallExpression[906,912]
            callee: Identifier[906,910] name="kept"
          property: Identifier[913,917] name="join"
  body[12]: TryStatement[922,1038]
    block: BlockStatement[926,978]
      body: ExpressionStatement[929,976]
        expression: CallExpression[929,975]
          callee: FunctionExpression[930,972]
            body: BlockStatement[942,972]
              body[0]: VariableDeclaration[946,957] kind="var"
                declarations: VariableDeclarator[950,956]
                  id: Identifier[950,956] name="thrown"
              body[1]: ExpressionStatement[960,969]
                expression: MemberExpression[960,968]
                  object: Identifier[960,966] name="thrown"
                  property: Identifier[967,968] name="x"
    handler: CatchClause[979,1038]
      param: Identifier[986,991] name="error"
      body: BlockStatement[993,1038]
        body: ExpressionStatement[996,1036]
          expression: CallExpression[996,1035]
            callee: MemberExpression[996,1007]
              object: Identifier[996,1003] name="console"
              property: Identifier[1004,1007] name="log"
            arguments: BinaryExpression[1008,1034] operator="instanceof"
              left: Identifier[1008,1013] name="error"
              right: Identifier[1025,1034] name="TypeError"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (18:8)
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log("PASS"),console.log(JSON.stringify(function(){var e;return[typeof e,{none:e}]}())),console.log("none"in function(){var e;return{none:e}}()),console.log(!1),console.log(function(){function e(){}return e()}()),console.log(function(){var e,n;[e]=[1];var o;return[!1,e,o,n,n,n]}().join());try{!function(){(void 0).x}()}catch(e){console.log(e instanceof TypeError)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("PASS");function read(){var none;return["undefined",{none:none}]}console.log(JSON.stringify(read()));function shorthand(){var none;return{none:none}}console.log("none"in shorthand());function deletesNamed(){return!1}console.log(deletesNamed());var outer="outer";function nested(){return}console.log(nested());function kept(){var pattern,often;[pattern]=[1];var head;return[!1,pattern,head,often,often,often]}console.log(kept().join());try{!function(){(void 0).x}()}catch(error){console.log(error instanceof TypeError)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log("PASS");function read(){var none;return["undefined",{none:none}]}console.log(JSON.stringify(read()));function shorthand(){var none;return{none:none}}console.log("none"in shorthand());function deletesNamed(){return!1}console.log(deletesNamed());function nested(){function read(){}return read()}console.log(nested());function kept(){var pattern,often;[pattern]=[1];var head;return[!1,pattern,head,often,often,often]}console.log(kept().join());try{!function(){(void 0).x}()}catch(error){console.log(error instanceof TypeError)}
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":false}: code

```
console.log(`PASS`);function read(){var none;return[`undefined`,{none}]}console.log(JSON.stringify(read()));function shorthand(){var none;return{none}}console.log(`none`in shorthand());function deletesNamed(){return!1}console.log(deletesNamed());var outer=`outer`;function nested(){return}console.log(nested());function kept(){var pattern,often;[pattern]=[1];var head;return[!1,pattern,head,often,often,often]}console.log(kept().join());try{!function(){(void 0).x}()}catch(error){console.log(error instanceof TypeError)}
```

## prints {"mode":"minify","compress":{"ie8":true},"mangle":false}: code

```
console.log("PASS");function read(){var none;return["undefined",{none:none}]}console.log(JSON.stringify(read()));function shorthand(){var none;return{none:none}}console.log("none"in shorthand());function deletesNamed(){return!1}console.log(deletesNamed());var outer="outer";function nested(){return outer;var outer}console.log(nested());function kept(){var pattern,often;[pattern]=[1];var head;return[!1,pattern,head,often,often,often]}console.log(kept().join());try{!function(){var thrown;thrown.x}()}catch(error){console.log(error instanceof TypeError)}
```
