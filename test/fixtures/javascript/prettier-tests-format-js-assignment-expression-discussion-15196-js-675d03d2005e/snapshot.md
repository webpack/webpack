## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] const[23,28] {[29,30] name[31,38] ,[38,39] name[40,46] ,[46,47] name[48,55] ,[55,56] name[57,61] }[62,63] =[64,65] name[66,71] name[72,77] .[77,78] name[78,94] ([94,95] name[95,103] )[103,104] ;[104,105] const[109,114] name[115,145] =[146,147] name[148,153] name[154,172] .[172,173] name[173,191] .[191,192] name[192,201] ;[201,202] const[205,210] name[211,241] =[242,243] name[244,249] name[250,268] .[268,269] name[269,287] .[287,288] name[288,297] ([297,298] )[298,299] ;[299,300] const[303,308] name[309,339] =[340,341] name[342,347] name[348,395] ([395,396] )[396,397] ;[397,398] const[401,406] name[407,437] =[438,439] !/~[440,441] name[441,446] name[447,465] .[465,466] name[466,484] .[484,485] name[485,494] ;[494,495] const[498,503] name[504,534] =[535,536] void[537,541] !/~[542,543] !/~[543,544] name[544,549] name[550,568] .[568,569] name[569,587] .[587,588] name[588,597] ;[597,598] const[602,607] name[608,637] =[638,639] name[640,645] new[646,649] name[650,657] ([657,658] ([658,659] name[659,666] ,[666,667] name[668,674] )[674,675] =>[676,678] {[679,680] name[681,691] ([691,692] ([692,693] )[693,694] =>[695,697] {[698,699] name[700,707] ([707,708] string[708,713|709,712]="foo" )[713,714] ;[714,715] }[716,717] ,[717,718] num[719,722] )[722,723] ;[723,724] }[725,726] )[726,727] const[730,735] name[736,765] =[766,767] name[768,773] {[774,775] name[776,780] ([780,781] name[781,792] ,[792,793] name[794,804] )[804,805] {[806,807] name[808,819] ([819,820] num[820,830] )[830,831] }[832,833] }[834,835] ;[835,836] }[837,838] function[840,848] *[848,849] name[850,851] ([851,852] )[852,853] {[854,855] const[858,863] {[864,865] name[866,873] ,[873,874] name[875,881] ,[881,882] name[883,890] ,[890,891] name[892,896] }[897,898] =[899,900] name[901,906] name[907,912] .[912,913] name[913,929] ([929,930] name[930,938] )[938,939] ;[939,940] const[944,949] name[950,980] =[981,982] name[983,988] name[989,1007] .[1007,1008] name[1008,1026] .[1026,1027] name[1027,1036] ;[1036,1037] const[1040,1045] name[1046,1076] =[1077,1078] name[1079,1084] name[1085,1103] .[1103,1104] name[1104,1122] .[1122,1123] name[1123,1132] ([1132,1133] )[1133,1134] ;[1134,1135] const[1138,1143] name[1144,1174] =[1175,1176] name[1177,1182] name[1183,1230] ([1230,1231] )[1231,1232] ;[1232,1233] const[1236,1241] name[1242,1272] =[1273,1274] !/~[1275,1276] ([1276,1277] name[1277,1282] name[1283,1301] .[1301,1302] name[1302,1320] .[1320,1321] name[1321,1330] )[1330,1331] ;[1331,1332] const[1335,1340] name[1341,1371] =[1372,1373] void[1374,1378] !/~[1379,1380] !/~[1380,1381] ([1381,1382] name[1382,1387] name[1388,1406] .[1406,1407] name[1407,1425] .[1425,1426] name[1426,1435] )[1435,1436] ;[1436,1437] const[1440,1445] name[1446,1476] =[1477,1478] name[1479,1484] *[1484,1485] name[1486,1504] .[1504,1505] name[1505,1523] .[1523,1524] name[1524,1533] ;[1533,1534] const[1538,1543] name[1544,1573] =[1574,1575] name[1576,1581] name[1582,1592] ([1592,1593] name[1593,1602] ,[1602,1603] name[1604,1611] ,[1611,1612] name[1613,1623] ,[1623,1624] name[1625,1634] )[1634,1635] ;[1635,1636] const[1639,1644] name[1645,1674] =[1675,1676] name[1677,1682] {[1683,1684] name[1685,1695] :[1695,1696] num[1697,1707] ,[1707,1708] name[1709,1718] :[1718,1719] num[1720,1730] ,[1730,1731] name[1732,1739] :[1739,1740] num[1741,1750] }[1751,1752] ;[1752,1753] const[1757,1762] name[1763,1764] =[1765,1766] name[1767,1772] ;[1772,1773] }[1774,1775] end=1776
```

## parses: tree

```
Program[0,1776] sourceType="module"
  body[0]: FunctionDeclaration[0,838] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,838]
      body[0]: VariableDeclaration[23,105] kind="const"
        declarations: VariableDeclarator[29,104]
          id: ObjectPattern[29,63]
            properties[0]: Property[31,38] shorthand kind="init"
              key: Identifier[31,38] name="section"
              value: Identifier[31,38] name="section"
            properties[1]: Property[40,46] shorthand kind="init"
              key: Identifier[40,46] name="rubric"
              value: Identifier[40,46] name="rubric"
            properties[2]: Property[48,55] shorthand kind="init"
              key: Identifier[48,55] name="authors"
              value: Identifier[48,55] name="authors"
            properties[3]: Property[57,61] shorthand kind="init"
              key: Identifier[57,61] name="tags"
              value: Identifier[57,61] name="tags"
          init: AwaitExpression[66,104]
            argument: CallExpression[72,104]
              callee: MemberExpression[72,94]
                object: Identifier[72,77] name="utils"
                property: Identifier[78,94] name="upsertCommonData"
              arguments: Identifier[95,103] name="mainData"
      body[1]: VariableDeclaration[109,202] kind="const"
        declarations: VariableDeclarator[115,201]
          id: Identifier[115,145] name="loooooooooooooooooooooooooong1"
          init: AwaitExpression[148,201]
            argument: MemberExpression[154,201]
              object: MemberExpression[154,191]
                object: Identifier[154,172] name="looooooooooooooong"
                property: Identifier[173,191] name="looooooooooooooong"
              property: Identifier[192,201] name="loooooong"
      body[2]: VariableDeclaration[205,300] kind="const"
        declarations: VariableDeclarator[211,299]
          id: Identifier[211,241] name="loooooooooooooooooooooooooong2"
          init: AwaitExpression[244,299]
            argument: CallExpression[250,299]
              callee: MemberExpression[250,297]
                object: MemberExpression[250,287]
                  object: Identifier[250,268] name="looooooooooooooong"
                  property: Identifier[269,287] name="looooooooooooooong"
                property: Identifier[288,297] name="loooooong"
      body[3]: VariableDeclaration[303,398] kind="const"
        declarations: VariableDeclarator[309,397]
          id: Identifier[309,339] name="loooooooooooooooooooooooooong3"
          init: AwaitExpression[342,397]
            argument: CallExpression[348,397]
              callee: Identifier[348,395] name="looooooooooooooooooooooooooooooooooooooooooooog"
      body[4]: VariableDeclaration[401,495] kind="const"
        declarations: VariableDeclarator[407,494]
          id: Identifier[407,437] name="loooooooooooooooooooooooooong4"
          init: UnaryExpression[440,494] prefix operator="!"
            argument: AwaitExpression[441,494]
              argument: MemberExpression[447,494]
                object: MemberExpression[447,484]
                  object: Identifier[447,465] name="looooooooooooooong"
                  property: Identifier[466,484] name="looooooooooooooong"
                property: Identifier[485,494] name="loooooong"
      body[5]: VariableDeclaration[498,598] kind="const"
        declarations: VariableDeclarator[504,597]
          id: Identifier[504,534] name="loooooooooooooooooooooooooong5"
          init: UnaryExpression[537,597] prefix operator="void"
            argument: UnaryExpression[542,597] prefix operator="!"
              argument: UnaryExpression[543,597] prefix operator="!"
                argument: AwaitExpression[544,597]
                  argument: MemberExpression[550,597]
                    object: MemberExpression[550,587]
                      object: Identifier[550,568] name="looooooooooooooong"
                      property: Identifier[569,587] name="looooooooooooooong"
                    property: Identifier[588,597] name="loooooong"
      body[6]: VariableDeclaration[602,727] kind="const"
        declarations: VariableDeclarator[608,727]
          id: Identifier[608,637] name="longlonglonglonglonglonglong1"
          init: AwaitExpression[640,727]
            argument: NewExpression[646,727]
              callee: Identifier[650,657] name="Promise"
              arguments: ArrowFunctionExpression[658,726]
                params[0]: Identifier[659,666] name="resolve"
                params[1]: Identifier[668,674] name="reject"
                body: BlockStatement[679,726]
                  body: ExpressionStatement[681,724]
                    expression: CallExpression[681,723]
                      callee: Identifier[681,691] name="setTimeout"
                      arguments[0]: ArrowFunctionExpression[692,717]
                        body: BlockStatement[698,717]
                          body: ExpressionStatement[700,715]
                            expression: CallExpression[700,714]
                              callee: Identifier[700,707] name="resolve"
                              arguments: Literal[708,713] value="foo" raw="'foo'"
                      arguments[1]: Literal[719,722] value=300 raw="300"
      body[7]: VariableDeclaration[730,836] kind="const"
        declarations: VariableDeclarator[736,835]
          id: Identifier[736,765] name="longlonglonglonglonglonglong2"
          init: AwaitExpression[768,835]
            argument: ObjectExpression[774,835]
              properties: Property[776,833] method kind="init"
                key: Identifier[776,780] name="then"
                value: FunctionExpression[780,833]
                  params[0]: Identifier[781,792] name="onFulfilled"
                  params[1]: Identifier[794,804] name="onRejected"
                  body: BlockStatement[806,833]
                    body: ExpressionStatement[808,831]
                      expression: CallExpression[808,831]
                        callee: Identifier[808,819] name="onFulfilled"
                        arguments: Literal[820,830] value=1234567890 raw="1234567890"
  body[1]: FunctionDeclaration[840,1775] generator
    id: Identifier[850,851] name="g"
    body: BlockStatement[854,1775]
      body[0]: VariableDeclaration[858,940] kind="const"
        declarations: VariableDeclarator[864,939]
          id: ObjectPattern[864,898]
            properties[0]: Property[866,873] shorthand kind="init"
              key: Identifier[866,873] name="section"
              value: Identifier[866,873] name="section"
            properties[1]: Property[875,881] shorthand kind="init"
              key: Identifier[875,881] name="rubric"
              value: Identifier[875,881] name="rubric"
            properties[2]: Property[883,890] shorthand kind="init"
              key: Identifier[883,890] name="authors"
              value: Identifier[883,890] name="authors"
            properties[3]: Property[892,896] shorthand kind="init"
              key: Identifier[892,896] name="tags"
              value: Identifier[892,896] name="tags"
          init: YieldExpression[901,939]
            argument: CallExpression[907,939]
              callee: MemberExpression[907,929]
                object: Identifier[907,912] name="utils"
                property: Identifier[913,929] name="upsertCommonData"
              arguments: Identifier[930,938] name="mainData"
      body[1]: VariableDeclaration[944,1037] kind="const"
        declarations: VariableDeclarator[950,1036]
          id: Identifier[950,980] name="loooooooooooooooooooooooooong1"
          init: YieldExpression[983,1036]
            argument: MemberExpression[989,1036]
              object: MemberExpression[989,1026]
                object: Identifier[989,1007] name="looooooooooooooong"
                property: Identifier[1008,1026] name="looooooooooooooong"
              property: Identifier[1027,1036] name="loooooong"
      body[2]: VariableDeclaration[1040,1135] kind="const"
        declarations: VariableDeclarator[1046,1134]
          id: Identifier[1046,1076] name="loooooooooooooooooooooooooong2"
          init: YieldExpression[1079,1134]
            argument: CallExpression[1085,1134]
              callee: MemberExpression[1085,1132]
                object: MemberExpression[1085,1122]
                  object: Identifier[1085,1103] name="looooooooooooooong"
                  property: Identifier[1104,1122] name="looooooooooooooong"
                property: Identifier[1123,1132] name="loooooong"
      body[3]: VariableDeclaration[1138,1233] kind="const"
        declarations: VariableDeclarator[1144,1232]
          id: Identifier[1144,1174] name="loooooooooooooooooooooooooong3"
          init: YieldExpression[1177,1232]
            argument: CallExpression[1183,1232]
              callee: Identifier[1183,1230] name="looooooooooooooooooooooooooooooooooooooooooooog"
      body[4]: VariableDeclaration[1236,1332] kind="const"
        declarations: VariableDeclarator[1242,1331]
          id: Identifier[1242,1272] name="loooooooooooooooooooooooooong4"
          init: UnaryExpression[1275,1331] prefix operator="!"
            argument: YieldExpression[1277,1330]
              argument: MemberExpression[1283,1330]
                object: MemberExpression[1283,1320]
                  object: Identifier[1283,1301] name="looooooooooooooong"
                  property: Identifier[1302,1320] name="looooooooooooooong"
                property: Identifier[1321,1330] name="loooooong"
      body[5]: VariableDeclaration[1335,1437] kind="const"
        declarations: VariableDeclarator[1341,1436]
          id: Identifier[1341,1371] name="loooooooooooooooooooooooooong5"
          init: UnaryExpression[1374,1436] prefix operator="void"
            argument: UnaryExpression[1379,1436] prefix operator="!"
              argument: UnaryExpression[1380,1436] prefix operator="!"
                argument: YieldExpression[1382,1435]
                  argument: MemberExpression[1388,1435]
                    object: MemberExpression[1388,1425]
                      object: Identifier[1388,1406] name="looooooooooooooong"
                      property: Identifier[1407,1425] name="looooooooooooooong"
                    property: Identifier[1426,1435] name="loooooong"
      body[6]: VariableDeclaration[1440,1534] kind="const"
        declarations: VariableDeclarator[1446,1533]
          id: Identifier[1446,1476] name="loooooooooooooooooooooooooong6"
          init: YieldExpression[1479,1533] delegate
            argument: MemberExpression[1486,1533]
              object: MemberExpression[1486,1523]
                object: Identifier[1486,1504] name="looooooooooooooong"
                property: Identifier[1505,1523] name="looooooooooooooong"
              property: Identifier[1524,1533] name="loooooong"
      body[7]: VariableDeclaration[1538,1636] kind="const"
        declarations: VariableDeclarator[1544,1635]
          id: Identifier[1544,1573] name="longlonglonglonglonglonglong1"
          init: YieldExpression[1576,1635]
            argument: CallExpression[1582,1635]
              callee: Identifier[1582,1592] name="qwertyuiop"
              arguments[0]: Identifier[1593,1602] name="asdfghjkl"
              arguments[1]: Identifier[1604,1611] name="zxcvbnm"
              arguments[2]: Identifier[1613,1623] name="qwertyuiop"
              arguments[3]: Identifier[1625,1634] name="asdfghjkl"
      body[8]: VariableDeclaration[1639,1753] kind="const"
        declarations: VariableDeclarator[1645,1752]
          id: Identifier[1645,1674] name="longlonglonglonglonglonglong2"
          init: YieldExpression[1677,1752]
            argument: ObjectExpression[1683,1752]
              properties[0]: Property[1685,1707] kind="init"
                key: Identifier[1685,1695] name="qwertyuiop"
                value: Literal[1697,1707] value=1234567890 raw="1234567890"
              properties[1]: Property[1709,1730] kind="init"
                key: Identifier[1709,1718] name="asdfghjkl"
                value: Literal[1720,1730] value=1234567890 raw="1234567890"
              properties[2]: Property[1732,1750] kind="init"
                key: Identifier[1732,1739] name="zxcvbnm"
                value: Literal[1741,1750] value=123456789 raw="123456789"
      body[9]: VariableDeclaration[1757,1773] kind="const"
        declarations: VariableDeclarator[1763,1772]
          id: Identifier[1763,1764] name="x"
          init: YieldExpression[1767,1772]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  const { section, rubric, authors, tags } =
    await utils.upsertCommonData(mainData);

  const loooooooooooooooooooooooooong1 =
    await looooooooooooooong.looooooooooooooong.loooooong;
  const loooooooooooooooooooooooooong2 =
    await looooooooooooooong.looooooooooooooong.loooooong();
  const loooooooooooooooooooooooooong3 =
    await looooooooooooooooooooooooooooooooooooooooooooog();
  const loooooooooooooooooooooooooong4 =
    !await looooooooooooooong.looooooooooooooong.loooooong;
  const loooooooooooooooooooooooooong5 =
    void !!await looooooooooooooong.looooooooooooooong.loooooong;

  const longlonglonglonglonglonglong1 =
    await new Promise(
      (resolve, reject) => {
        setTimeout(
          () => {
            resolve("foo");
          },
          300
        );
      }
    );
  const longlonglonglonglonglonglong2 =
    await {
      then(onFulfilled, onRejected) {
        onFulfilled(1234567890);
      },
    };
}

function* g() {
  const { section, rubric, authors, tags } =
    yield utils.upsertCommonData(mainData);

  const loooooooooooooooooooooooooong1 =
    yield looooooooooooooong.looooooooooooooong.loooooong;
  const loooooooooooooooooooooooooong2 =
    yield looooooooooooooong.looooooooooooooong.loooooong();
  const loooooooooooooooooooooooooong3 =
    yield looooooooooooooooooooooooooooooooooooooooooooog();
  const loooooooooooooooooooooooooong4 =
    !(yield looooooooooooooong.looooooooooooooong.loooooong);
  const loooooooooooooooooooooooooong5 =
    void !!(yield looooooooooooooong.looooooooooooooong.loooooong);
  const loooooooooooooooooooooooooong6 =
    yield* looooooooooooooong.looooooooooooooong.loooooong;

  const longlonglonglonglonglonglong1 =
    yield qwertyuiop(asdfghjkl, zxcvbnm, qwertyuiop, asdfghjkl);
  const longlonglonglonglonglonglong2 =
    yield { qwertyuiop: 1234567890, asdfghjkl: 1234567890, zxcvbnm: 123456789 };

  const x = yield;
}
```

## prints {"mode":"minify"}: code

```
async function f(){const{section,rubric,authors,tags}=await utils.upsertCommonData(mainData);const loooooooooooooooooooooooooong1=await looooooooooooooong.looooooooooooooong.loooooong;const loooooooooooooooooooooooooong2=await looooooooooooooong.looooooooooooooong.loooooong();const loooooooooooooooooooooooooong3=await looooooooooooooooooooooooooooooooooooooooooooog();const loooooooooooooooooooooooooong4=!await looooooooooooooong.looooooooooooooong.loooooong;const loooooooooooooooooooooooooong5=void!!await looooooooooooooong.looooooooooooooong.loooooong;const longlonglonglonglonglonglong1=await new Promise((resolve,reject)=>{setTimeout(()=>{resolve("foo")},300)});const longlonglonglonglonglonglong2=await{then(onFulfilled,onRejected){onFulfilled(0x499602d2)}}}function*g(){const{section,rubric,authors,tags}=yield utils.upsertCommonData(mainData);const loooooooooooooooooooooooooong1=yield looooooooooooooong.looooooooooooooong.loooooong;const loooooooooooooooooooooooooong2=yield looooooooooooooong.looooooooooooooong.loooooong();const loooooooooooooooooooooooooong3=yield looooooooooooooooooooooooooooooooooooooooooooog();const loooooooooooooooooooooooooong4=!(yield looooooooooooooong.looooooooooooooong.loooooong);const loooooooooooooooooooooooooong5=void!!(yield looooooooooooooong.looooooooooooooong.loooooong);const loooooooooooooooooooooooooong6=yield*looooooooooooooong.looooooooooooooong.loooooong;const longlonglonglonglonglonglong1=yield qwertyuiop(asdfghjkl,zxcvbnm,qwertyuiop,asdfghjkl);const longlonglonglonglonglonglong2=yield{qwertyuiop:0x499602d2,asdfghjkl:0x499602d2,zxcvbnm:0x75bcd15};const x=yield}
```

## prints {"mode":"copy"}: code

```
async function f() {
  const { section, rubric, authors, tags } = await utils.upsertCommonData(mainData);

  const loooooooooooooooooooooooooong1 = await looooooooooooooong.looooooooooooooong.loooooong;
  const loooooooooooooooooooooooooong2 = await looooooooooooooong.looooooooooooooong.loooooong();
  const loooooooooooooooooooooooooong3 = await looooooooooooooooooooooooooooooooooooooooooooog();
  const loooooooooooooooooooooooooong4 = !await looooooooooooooong.looooooooooooooong.loooooong;
  const loooooooooooooooooooooooooong5 = void !!await looooooooooooooong.looooooooooooooong.loooooong;

  const longlonglonglonglonglonglong1 = await new Promise((resolve, reject) => { setTimeout(() => { resolve('foo'); }, 300); })
  const longlonglonglonglonglonglong2 = await { then(onFulfilled, onRejected) { onFulfilled(1234567890) } };
}

function* g() {
  const { section, rubric, authors, tags } = yield utils.upsertCommonData(mainData);

  const loooooooooooooooooooooooooong1 = yield looooooooooooooong.looooooooooooooong.loooooong;
  const loooooooooooooooooooooooooong2 = yield looooooooooooooong.looooooooooooooong.loooooong();
  const loooooooooooooooooooooooooong3 = yield looooooooooooooooooooooooooooooooooooooooooooog();
  const loooooooooooooooooooooooooong4 = !(yield looooooooooooooong.looooooooooooooong.loooooong);
  const loooooooooooooooooooooooooong5 = void !!(yield looooooooooooooong.looooooooooooooong.loooooong);
  const loooooooooooooooooooooooooong6 = yield* looooooooooooooong.looooooooooooooong.loooooong;

  const longlonglonglonglonglonglong1 = yield qwertyuiop(asdfghjkl, zxcvbnm, qwertyuiop, asdfghjkl);
  const longlonglonglonglonglonglong2 = yield { qwertyuiop: 1234567890, asdfghjkl: 1234567890, zxcvbnm: 123456789 };

  const x = yield;
}

```
