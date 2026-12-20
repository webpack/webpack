## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,25] ([25,26] name[31,34] ,[34,35] name[41,44] ,[44,45] name[50,55] ,[55,56] name[61,65] ,[65,66] name[73,77] ,[77,78] name[83,86] ,[86,87] name[92,97] ,[97,98] name[103,108] ,[108,109] name[114,118] ,[118,119] name[124,127] ,[127,128] name[134,140] )[144,145] {[146,147] }[147,148] }[149,150] function[152,160] name[161,164] ([164,165] name[168,171] ,[171,172] name[176,179] ,[179,180] name[183,188] ,[188,189] name[192,196] ,[196,197] name[202,206] ,[206,207] name[210,213] ,[213,214] name[217,222] ,[222,223] name[226,231] ,[231,232] name[235,239] ,[239,240] name[243,246] ,[246,247] name[251,257] )[259,260] {[261,262] }[262,263] name[265,269] ([269,270] ([270,271] name[271,272] ,[272,273] name[274,275] )[275,276] =>[277,279] {[280,281] }[281,282] )[282,283] ;[283,284] name[286,290] ([290,291] ([291,292] name[295,298] ,[298,299] name[302,305] ,[305,306] name[309,314] ,[314,315] name[318,322] ,[322,323] name[326,330] ,[330,331] name[334,337] ,[337,338] name[341,346] ,[346,347] name[350,355] ,[355,356] name[359,363] ,[363,364] name[367,370] ,[370,371] name[374,380] )[381,382] =>[383,385] {[386,387] }[387,388] )[388,389] ;[389,390] name[392,396] ([396,397] ([397,398] name[401,404] ,[404,405] name[409,412] ,[412,413] name[416,421] ,[421,422] name[425,429] ,[429,430] name[435,439] ,[439,440] name[443,446] ,[446,447] name[450,455] ,[455,456] name[459,464] ,[464,465] name[468,472] ,[472,473] name[476,479] ,[479,480] name[484,490] )[492,493] =>[494,496] {[497,498] }[498,499] )[499,500] ;[500,501] function[503,511] name[512,516] ([516,517] {[517,518] name[521,524] ,[524,525] name[529,532] ,[532,533] name[536,541] ,[541,542] name[545,549] ,[549,550] name[555,559] ,[559,560] name[563,566] ,[566,567] name[570,575] ,[575,576] name[579,584] ,[584,585] name[588,592] ,[592,593] name[596,599] ,[599,600] name[604,610] }[612,613] )[613,614] {[615,616] }[616,617] function[619,627] name[628,632] ([632,633] {[633,634] name[637,640] ,[640,641] name[644,647] ,[647,648] name[651,656] ,[656,657] name[660,664] ,[664,665] }[666,667] )[667,668] {[669,670] }[670,671] function[673,681] name[682,686] ([686,687] {[687,688] name[691,694] ,[694,695] name[699,702] ,[702,703] name[706,711] ,[711,712] name[715,719] ,[719,720] }[722,723] )[723,724] {[725,726] }[726,727] function[729,737] name[738,742] ([742,743] {[743,744] name[745,748] ,[748,749] name[750,753] ,[753,754] name[755,760] ,[760,761] name[762,766] }[767,768] ,[768,769] name[770,772] )[772,773] {[774,775] }[775,776] function[779,787] name[788,792] ([792,793] {[796,797] name[798,801] ,[801,802] name[803,806] ,[806,807] name[808,813] ,[813,814] name[815,819] }[820,821] ,[821,822] name[826,828] )[829,830] {[831,832] }[832,833] function[835,843] name[844,847] ([847,848] ...[852,855] name[855,859] )[861,862] {[863,864] }[864,865] function[867,875] name[876,879] ([879,880] name[883,886] ,[886,887] ...[891,894] name[894,898] )[899,900] {[901,902] }[902,903] function[905,913] name[914,917] ([917,918] name[918,921] ,[921,922] ...[922,925] name[925,929] )[929,930] {[931,932] }[932,933] name[935,936] ([936,937] name[940,1014] ,[1014,1015] ...[1015,1018] name[1018,1022] )[1023,1024] ;[1024,1025] name[1027,1029] ([1029,1030] string[1034,1127|1035,1126]="does something really long and complicated so I have to write a very long name for the test" ,[1127,1128] function[1132,1140] ([1140,1141] name[1147,1151] ,[1151,1152] name[1158,1161] )[1164,1165] {[1166,1167] name[1173,1180] .[1180,1181] name[1181,1184] ([1184,1185] string[1185,1193|1186,1192]="hello!" )[1193,1194] ;[1194,1195] }[1198,1199] )[1200,1201] ;[1201,1202] end=1203
```

## parses: tree

```
Program[0,1203] sourceType="script"
  body[0]: ClassDeclaration[0,150]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,150]
      body: MethodDefinition[14,148] kind="constructor"
        key: Identifier[14,25] name="constructor"
        value: FunctionExpression[25,148]
          params[0]: Identifier[31,34] name="one"
          params[1]: Identifier[41,44] name="two"
          params[2]: Identifier[50,55] name="three"
          params[3]: Identifier[61,65] name="four"
          params[4]: Identifier[73,77] name="five"
          params[5]: Identifier[83,86] name="six"
          params[6]: Identifier[92,97] name="seven"
          params[7]: Identifier[103,108] name="eight"
          params[8]: Identifier[114,118] name="nine"
          params[9]: Identifier[124,127] name="ten"
          params[10]: Identifier[134,140] name="eleven"
          body: BlockStatement[146,148]
  body[1]: FunctionDeclaration[152,263]
    id: Identifier[161,164] name="foo"
    params[0]: Identifier[168,171] name="one"
    params[1]: Identifier[176,179] name="two"
    params[2]: Identifier[183,188] name="three"
    params[3]: Identifier[192,196] name="four"
    params[4]: Identifier[202,206] name="five"
    params[5]: Identifier[210,213] name="six"
    params[6]: Identifier[217,222] name="seven"
    params[7]: Identifier[226,231] name="eight"
    params[8]: Identifier[235,239] name="nine"
    params[9]: Identifier[243,246] name="ten"
    params[10]: Identifier[251,257] name="eleven"
    body: BlockStatement[261,263]
  body[2]: ExpressionStatement[265,284]
    expression: CallExpression[265,283]
      callee: Identifier[265,269] name="call"
      arguments: ArrowFunctionExpression[270,282]
        params[0]: Identifier[271,272] name="a"
        params[1]: Identifier[274,275] name="b"
        body: BlockStatement[280,282]
  body[3]: ExpressionStatement[286,390]
    expression: CallExpression[286,389]
      callee: Identifier[286,290] name="call"
      arguments: ArrowFunctionExpression[291,388]
        params[0]: Identifier[295,298] name="one"
        params[1]: Identifier[302,305] name="two"
        params[2]: Identifier[309,314] name="three"
        params[3]: Identifier[318,322] name="four"
        params[4]: Identifier[326,330] name="five"
        params[5]: Identifier[334,337] name="six"
        params[6]: Identifier[341,346] name="seven"
        params[7]: Identifier[350,355] name="eight"
        params[8]: Identifier[359,363] name="nine"
        params[9]: Identifier[367,370] name="ten"
        params[10]: Identifier[374,380] name="eleven"
        body: BlockStatement[386,388]
  body[4]: ExpressionStatement[392,501]
    expression: CallExpression[392,500]
      callee: Identifier[392,396] name="call"
      arguments: ArrowFunctionExpression[397,499]
        params[0]: Identifier[401,404] name="one"
        params[1]: Identifier[409,412] name="two"
        params[2]: Identifier[416,421] name="three"
        params[3]: Identifier[425,429] name="four"
        params[4]: Identifier[435,439] name="five"
        params[5]: Identifier[443,446] name="six"
        params[6]: Identifier[450,455] name="seven"
        params[7]: Identifier[459,464] name="eight"
        params[8]: Identifier[468,472] name="nine"
        params[9]: Identifier[476,479] name="ten"
        params[10]: Identifier[484,490] name="eleven"
        body: BlockStatement[497,499]
  body[5]: FunctionDeclaration[503,617]
    id: Identifier[512,516] name="test"
    params: ObjectPattern[517,613]
      properties[0]: Property[521,524] shorthand kind="init"
        key: Identifier[521,524] name="one"
        value: Identifier[521,524] name="one"
      properties[1]: Property[529,532] shorthand kind="init"
        key: Identifier[529,532] name="two"
        value: Identifier[529,532] name="two"
      properties[2]: Property[536,541] shorthand kind="init"
        key: Identifier[536,541] name="three"
        value: Identifier[536,541] name="three"
      properties[3]: Property[545,549] shorthand kind="init"
        key: Identifier[545,549] name="four"
        value: Identifier[545,549] name="four"
      properties[4]: Property[555,559] shorthand kind="init"
        key: Identifier[555,559] name="five"
        value: Identifier[555,559] name="five"
      properties[5]: Property[563,566] shorthand kind="init"
        key: Identifier[563,566] name="six"
        value: Identifier[563,566] name="six"
      properties[6]: Property[570,575] shorthand kind="init"
        key: Identifier[570,575] name="seven"
        value: Identifier[570,575] name="seven"
      properties[7]: Property[579,584] shorthand kind="init"
        key: Identifier[579,584] name="eight"
        value: Identifier[579,584] name="eight"
      properties[8]: Property[588,592] shorthand kind="init"
        key: Identifier[588,592] name="nine"
        value: Identifier[588,592] name="nine"
      properties[9]: Property[596,599] shorthand kind="init"
        key: Identifier[596,599] name="ten"
        value: Identifier[596,599] name="ten"
      properties[10]: Property[604,610] shorthand kind="init"
        key: Identifier[604,610] name="eleven"
        value: Identifier[604,610] name="eleven"
    body: BlockStatement[615,617]
  body[6]: FunctionDeclaration[619,671]
    id: Identifier[628,632] name="test"
    params: ObjectPattern[633,667]
      properties[0]: Property[637,640] shorthand kind="init"
        key: Identifier[637,640] name="one"
        value: Identifier[637,640] name="one"
      properties[1]: Property[644,647] shorthand kind="init"
        key: Identifier[644,647] name="two"
        value: Identifier[644,647] name="two"
      properties[2]: Property[651,656] shorthand kind="init"
        key: Identifier[651,656] name="three"
        value: Identifier[651,656] name="three"
      properties[3]: Property[660,664] shorthand kind="init"
        key: Identifier[660,664] name="four"
        value: Identifier[660,664] name="four"
    body: BlockStatement[669,671]
  body[7]: FunctionDeclaration[673,727]
    id: Identifier[682,686] name="test"
    params: ObjectPattern[687,723]
      properties[0]: Property[691,694] shorthand kind="init"
        key: Identifier[691,694] name="one"
        value: Identifier[691,694] name="one"
      properties[1]: Property[699,702] shorthand kind="init"
        key: Identifier[699,702] name="two"
        value: Identifier[699,702] name="two"
      properties[2]: Property[706,711] shorthand kind="init"
        key: Identifier[706,711] name="three"
        value: Identifier[706,711] name="three"
      properties[3]: Property[715,719] shorthand kind="init"
        key: Identifier[715,719] name="four"
        value: Identifier[715,719] name="four"
    body: BlockStatement[725,727]
  body[8]: FunctionDeclaration[729,776]
    id: Identifier[738,742] name="test"
    params[0]: ObjectPattern[743,768]
      properties[0]: Property[745,748] shorthand kind="init"
        key: Identifier[745,748] name="one"
        value: Identifier[745,748] name="one"
      properties[1]: Property[750,753] shorthand kind="init"
        key: Identifier[750,753] name="two"
        value: Identifier[750,753] name="two"
      properties[2]: Property[755,760] shorthand kind="init"
        key: Identifier[755,760] name="three"
        value: Identifier[755,760] name="three"
      properties[3]: Property[762,766] shorthand kind="init"
        key: Identifier[762,766] name="four"
        value: Identifier[762,766] name="four"
    params[1]: Identifier[770,772] name="$a"
    body: BlockStatement[774,776]
  body[9]: FunctionDeclaration[779,833]
    id: Identifier[788,792] name="test"
    params[0]: ObjectPattern[796,821]
      properties[0]: Property[798,801] shorthand kind="init"
        key: Identifier[798,801] name="one"
        value: Identifier[798,801] name="one"
      properties[1]: Property[803,806] shorthand kind="init"
        key: Identifier[803,806] name="two"
        value: Identifier[803,806] name="two"
      properties[2]: Property[808,813] shorthand kind="init"
        key: Identifier[808,813] name="three"
        value: Identifier[808,813] name="three"
      properties[3]: Property[815,819] shorthand kind="init"
        key: Identifier[815,819] name="four"
        value: Identifier[815,819] name="four"
    params[1]: Identifier[826,828] name="$a"
    body: BlockStatement[831,833]
  body[10]: FunctionDeclaration[835,865]
    id: Identifier[844,847] name="foo"
    params: RestElement[852,859]
      argument: Identifier[855,859] name="rest"
    body: BlockStatement[863,865]
  body[11]: FunctionDeclaration[867,903]
    id: Identifier[876,879] name="foo"
    params[0]: Identifier[883,886] name="one"
    params[1]: RestElement[891,898]
      argument: Identifier[894,898] name="rest"
    body: BlockStatement[901,903]
  body[12]: FunctionDeclaration[905,933]
    id: Identifier[914,917] name="foo"
    params[0]: Identifier[918,921] name="one"
    params[1]: RestElement[922,929]
      argument: Identifier[925,929] name="rest"
    body: BlockStatement[931,933]
  body[13]: ExpressionStatement[935,1025]
    expression: CallExpression[935,1024]
      callee: Identifier[935,936] name="f"
      arguments[0]: Identifier[940,1014] name="superSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperSuperLong"
      arguments[1]: SpreadElement[1015,1022]
        argument: Identifier[1018,1022] name="args"
  body[14]: ExpressionStatement[1027,1202]
    expression: CallExpression[1027,1201]
      callee: Identifier[1027,1029] name="it"
      arguments[0]: Literal[1034,1127] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: FunctionExpression[1132,1199]
        params[0]: Identifier[1147,1151] name="done"
        params[1]: Identifier[1158,1161] name="foo"
        body: BlockStatement[1166,1199]
          body: ExpressionStatement[1173,1195]
            expression: CallExpression[1173,1194]
              callee: MemberExpression[1173,1184]
                object: Identifier[1173,1180] name="console"
                property: Identifier[1181,1184] name="log"
              arguments: Literal[1185,1193] value="hello!" raw="\"hello!\""
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'test' has already been declared (95:9)
```
