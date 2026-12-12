## tokenizes: tokens

```
const[0,5] name[6,38] =[39,40] name[41,44] .[44,45] name[45,59] [[59,60] name[60,63] .[63,64] name[64,78] .[78,79] name[79,85] +/-[86,87] num[88,89] ][89,90] ;[90,91] const[92,97] name[98,103] =[104,105] name[106,109] .[109,110] name[110,124] [[124,125] name[125,128] .[128,129] name[129,143] .[143,144] name[144,150] +/-[151,152] num[153,154] ][154,155] ;[155,156] const[158,163] name[164,172] =[173,174] [[175,176] name[179,186] .[186,187] name[187,194] ([194,195] )[195,196] .[196,197] name[197,201] ([201,202] name[202,209] .[209,210] name[210,213] )[213,214] .[214,215] catch[215,220] ([220,221] name[221,224] =>[225,227] {[228,229] name[234,241] .[241,242] name[242,245] ([245,246] name[246,249] )[249,250] return[255,261] null[262,266] }[269,270] )[270,271] ,[271,272] name[275,280] .[280,281] name[281,286] ([286,287] )[287,288] ,[288,289] name[292,297] .[297,298] name[298,303] ([303,304] )[304,305] ,[305,306] ][307,308] ;[308,309] const[311,316] name[317,326] =[327,328] [[329,330] name[333,340] .[340,341] name[341,348] ([348,349] )[349,350] .[350,351] name[351,371] ([371,372] )[372,373] .[373,374] name[374,394] ([394,395] )[395,396] .[396,397] name[397,401] ([401,402] name[402,409] .[409,410] name[410,413] )[413,414] .[414,415] catch[415,420] ([420,421] name[421,424] =>[425,427] {[428,429] name[434,441] .[441,442] name[442,445] ([445,446] name[446,449] )[449,450] return[455,461] null[462,466] }[469,470] )[470,471] ,[471,472] name[475,480] .[480,481] name[481,486] ([486,487] )[487,488] ,[488,489] name[492,497] .[497,498] name[498,503] ([503,504] )[504,505] ,[505,506] ][507,508] ;[508,509] name[511,517] .[517,518] name[518,527] .[527,528] name[528,535] ([535,536] {[536,537] name[540,546] :[546,547] name[548,560] ([560,561] {[561,562] name[563,567] }[568,569] )[569,570] ,[570,571] name[574,592] :[592,593] name[594,598] .[598,599] name[599,604] }[605,606] )[606,607] .[607,608] name[608,618] ([618,619] string[619,634|620,633]="foo_container" )[634,635] ;[635,636] name[638,644] .[644,645] name[645,654] .[654,655] name[655,664] .[664,665] name[665,672] ([672,673] {[673,674] name[677,683] :[683,684] name[685,697] ([697,698] {[698,699] name[700,704] }[705,706] )[706,707] ,[707,708] name[711,729] :[729,730] name[731,735] .[735,736] name[736,741] }[742,743] )[743,744] .[744,745] name[745,755] ([755,756] string[756,771|757,770]="foo_container" )[771,772] ;[772,773] name[775,781] .[781,782] name[782,791] .[791,792] name[792,801] .[801,802] name[802,809] ([809,810] {[810,811] name[814,820] :[820,821] name[822,834] ([834,835] {[835,836] name[837,841] }[842,843] )[843,844] ,[844,845] name[848,866] :[866,867] name[868,872] .[872,873] name[873,878] }[879,880] )[880,881] .[881,882] name[882,892] ([892,893] string[893,908|894,907]="foo_container" )[908,909] ;[909,910] end=911
```

## parses: tree

```
Program[0,911] sourceType="module"
  body[0]: VariableDeclaration[0,91] kind="const"
    declarations: VariableDeclarator[6,90]
      id: Identifier[6,38] name="veryVeryVeryVeryVeryVeryVeryLong"
      init: MemberExpression[41,90] computed
        object: MemberExpression[41,59]
          object: Identifier[41,44] name="doc"
          property: Identifier[45,59] name="expandedStates"
        property: BinaryExpression[60,89] operator="-"
          left: MemberExpression[60,85]
            object: MemberExpression[60,78]
              object: Identifier[60,63] name="doc"
              property: Identifier[64,78] name="expandedStates"
            property: Identifier[79,85] name="length"
          right: Literal[88,89] value=1 raw="1"
  body[1]: VariableDeclaration[92,156] kind="const"
    declarations: VariableDeclarator[98,155]
      id: Identifier[98,103] name="small"
      init: MemberExpression[106,155] computed
        object: MemberExpression[106,124]
          object: Identifier[106,109] name="doc"
          property: Identifier[110,124] name="expandedStates"
        property: BinaryExpression[125,154] operator="-"
          left: MemberExpression[125,150]
            object: MemberExpression[125,143]
              object: Identifier[125,128] name="doc"
              property: Identifier[129,143] name="expandedStates"
            property: Identifier[144,150] name="length"
          right: Literal[153,154] value=1 raw="1"
  body[2]: VariableDeclaration[158,309] kind="const"
    declarations: VariableDeclarator[164,308]
      id: Identifier[164,172] name="promises"
      init: ArrayExpression[175,308]
        elements[0]: CallExpression[179,271]
          callee: MemberExpression[179,220]
            object: CallExpression[179,214]
              callee: MemberExpression[179,201]
                object: CallExpression[179,196]
                  callee: MemberExpression[179,194]
                    object: Identifier[179,186] name="promise"
                    property: Identifier[187,194] name="resolve"
                property: Identifier[197,201] name="then"
              arguments: MemberExpression[202,213]
                object: Identifier[202,209] name="console"
                property: Identifier[210,213] name="log"
            property: Identifier[215,220] name="catch"
          arguments: ArrowFunctionExpression[221,270]
            params: Identifier[221,224] name="err"
            body: BlockStatement[228,270]
              body[0]: ExpressionStatement[234,250]
                expression: CallExpression[234,250]
                  callee: MemberExpression[234,245]
                    object: Identifier[234,241] name="console"
                    property: Identifier[242,245] name="log"
                  arguments: Identifier[246,249] name="err"
              body[1]: ReturnStatement[255,266]
                argument: Literal[262,266] raw="null"
        elements[1]: CallExpression[275,288]
          callee: MemberExpression[275,286]
            object: Identifier[275,280] name="redis"
            property: Identifier[281,286] name="fetch"
        elements[2]: CallExpression[292,305]
          callee: MemberExpression[292,303]
            object: Identifier[292,297] name="other"
            property: Identifier[298,303] name="fetch"
  body[3]: VariableDeclaration[311,509] kind="const"
    declarations: VariableDeclarator[317,508]
      id: Identifier[317,326] name="promises2"
      init: ArrayExpression[329,508]
        elements[0]: CallExpression[333,471]
          callee: MemberExpression[333,420]
            object: CallExpression[333,414]
              callee: MemberExpression[333,401]
                object: CallExpression[333,396]
                  callee: MemberExpression[333,394]
                    object: CallExpression[333,373]
                      callee: MemberExpression[333,371]
                        object: CallExpression[333,350]
                          callee: MemberExpression[333,348]
                            object: Identifier[333,340] name="promise"
                            property: Identifier[341,348] name="resolve"
                        property: Identifier[351,371] name="veryLongFunctionCall"
                    property: Identifier[374,394] name="veryLongFunctionCall"
                property: Identifier[397,401] name="then"
              arguments: MemberExpression[402,413]
                object: Identifier[402,409] name="console"
                property: Identifier[410,413] name="log"
            property: Identifier[415,420] name="catch"
          arguments: ArrowFunctionExpression[421,470]
            params: Identifier[421,424] name="err"
            body: BlockStatement[428,470]
              body[0]: ExpressionStatement[434,450]
                expression: CallExpression[434,450]
                  callee: MemberExpression[434,445]
                    object: Identifier[434,441] name="console"
                    property: Identifier[442,445] name="log"
                  arguments: Identifier[446,449] name="err"
              body[1]: ReturnStatement[455,466]
                argument: Literal[462,466] raw="null"
        elements[1]: CallExpression[475,488]
          callee: MemberExpression[475,486]
            object: Identifier[475,480] name="redis"
            property: Identifier[481,486] name="fetch"
        elements[2]: CallExpression[492,505]
          callee: MemberExpression[492,503]
            object: Identifier[492,497] name="other"
            property: Identifier[498,503] name="fetch"
  body[4]: ExpressionStatement[511,636]
    expression: CallExpression[511,635]
      callee: MemberExpression[511,618]
        object: CallExpression[511,607]
          callee: MemberExpression[511,535]
            object: MemberExpression[511,527]
              object: Identifier[511,517] name="window"
              property: Identifier[518,527] name="FooClient"
            property: Identifier[528,535] name="setVars"
          arguments: ObjectExpression[536,606]
            properties[0]: Property[540,570] kind="init"
              key: Identifier[540,546] name="locale"
              value: CallExpression[548,570]
                callee: Identifier[548,560] name="getFooLocale"
                arguments: ObjectExpression[561,569]
                  properties: Property[563,567] shorthand kind="init"
                    key: Identifier[563,567] name="page"
                    value: Identifier[563,567] name="page"
            properties[1]: Property[574,604] kind="init"
              key: Identifier[574,592] name="authorizationToken"
              value: MemberExpression[594,604]
                object: Identifier[594,598] name="data"
                property: Identifier[599,604] name="token"
        property: Identifier[608,618] name="initVerify"
      arguments: Literal[619,634] value="foo_container" raw="\"foo_container\""
  body[5]: ExpressionStatement[638,773]
    expression: CallExpression[638,772]
      callee: MemberExpression[638,755]
        object: CallExpression[638,744]
          callee: MemberExpression[638,672]
            object: MemberExpression[638,664]
              object: MemberExpression[638,654]
                object: Identifier[638,644] name="window"
                property: Identifier[645,654] name="something"
              property: Identifier[655,664] name="FooClient"
            property: Identifier[665,672] name="setVars"
          arguments: ObjectExpression[673,743]
            properties[0]: Property[677,707] kind="init"
              key: Identifier[677,683] name="locale"
              value: CallExpression[685,707]
                callee: Identifier[685,697] name="getFooLocale"
                arguments: ObjectExpression[698,706]
                  properties: Property[700,704] shorthand kind="init"
                    key: Identifier[700,704] name="page"
                    value: Identifier[700,704] name="page"
            properties[1]: Property[711,741] kind="init"
              key: Identifier[711,729] name="authorizationToken"
              value: MemberExpression[731,741]
                object: Identifier[731,735] name="data"
                property: Identifier[736,741] name="token"
        property: Identifier[745,755] name="initVerify"
      arguments: Literal[756,771] value="foo_container" raw="\"foo_container\""
  body[6]: ExpressionStatement[775,910]
    expression: CallExpression[775,909]
      callee: MemberExpression[775,892]
        object: CallExpression[775,881]
          callee: MemberExpression[775,809]
            object: MemberExpression[775,801]
              object: MemberExpression[775,791]
                object: Identifier[775,781] name="window"
                property: Identifier[782,791] name="FooClient"
              property: Identifier[792,801] name="something"
            property: Identifier[802,809] name="setVars"
          arguments: ObjectExpression[810,880]
            properties[0]: Property[814,844] kind="init"
              key: Identifier[814,820] name="locale"
              value: CallExpression[822,844]
                callee: Identifier[822,834] name="getFooLocale"
                arguments: ObjectExpression[835,843]
                  properties: Property[837,841] shorthand kind="init"
                    key: Identifier[837,841] name="page"
                    value: Identifier[837,841] name="page"
            properties[1]: Property[848,878] kind="init"
              key: Identifier[848,866] name="authorizationToken"
              value: MemberExpression[868,878]
                object: Identifier[868,872] name="data"
                property: Identifier[873,878] name="token"
        property: Identifier[882,892] name="initVerify"
      arguments: Literal[893,908] value="foo_container" raw="\"foo_container\""
```

## prints {"mode":"beautify"}: code

```
const veryVeryVeryVeryVeryVeryVeryLong =
  doc.expandedStates[doc.expandedStates.length - 1];
const small = doc.expandedStates[doc.expandedStates.length - 1];
const promises =
  [
    promise.resolve().then(console.log).catch(
      err => {
        console.log(err);
        return null;
      }
    ),
    redis.fetch(),
    other.fetch()
  ];
const promises2 =
  [
    promise.resolve().veryLongFunctionCall().veryLongFunctionCall().then(
      console.log
    )
      .catch(
      err => {
        console.log(err);
        return null;
      }
    ),
    redis.fetch(),
    other.fetch()
  ];
window.FooClient.setVars(
  { locale: getFooLocale({ page: page }), authorizationToken: data.token }
)
  .initVerify("foo_container");
window.something.FooClient.setVars(
  { locale: getFooLocale({ page: page }), authorizationToken: data.token }
)
  .initVerify("foo_container");
window.FooClient.something.setVars(
  { locale: getFooLocale({ page: page }), authorizationToken: data.token }
)
  .initVerify("foo_container");
```

## prints {"mode":"minify"}: code

```
const veryVeryVeryVeryVeryVeryVeryLong=doc.expandedStates[doc.expandedStates.length-1];const small=doc.expandedStates[doc.expandedStates.length-1];const promises=[promise.resolve().then(console.log).catch(err=>{console.log(err);return null}),redis.fetch(),other.fetch()];const promises2=[promise.resolve().veryLongFunctionCall().veryLongFunctionCall().then(console.log).catch(err=>{console.log(err);return null}),redis.fetch(),other.fetch()];window.FooClient.setVars({locale:getFooLocale({page:page}),authorizationToken:data.token}).initVerify("foo_container");window.something.FooClient.setVars({locale:getFooLocale({page:page}),authorizationToken:data.token}).initVerify("foo_container");window.FooClient.something.setVars({locale:getFooLocale({page:page}),authorizationToken:data.token}).initVerify("foo_container");
```

## prints {"mode":"copy"}: code

```
const veryVeryVeryVeryVeryVeryVeryLong = doc.expandedStates[doc.expandedStates.length - 1];
const small = doc.expandedStates[doc.expandedStates.length - 1];

const promises = [
  promise.resolve().then(console.log).catch(err => {
    console.log(err)
    return null
  }),
  redis.fetch(),
  other.fetch(),
];

const promises2 = [
  promise.resolve().veryLongFunctionCall().veryLongFunctionCall().then(console.log).catch(err => {
    console.log(err)
    return null
  }),
  redis.fetch(),
  other.fetch(),
];

window.FooClient.setVars({
  locale: getFooLocale({ page }),
  authorizationToken: data.token
}).initVerify("foo_container");

window.something.FooClient.setVars({
  locale: getFooLocale({ page }),
  authorizationToken: data.token
}).initVerify("foo_container");

window.FooClient.something.setVars({
  locale: getFooLocale({ page }),
  authorizationToken: data.token
}).initVerify("foo_container");

```
