## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] name[20,27] .[27,28] name[28,39] .[39,40] name[40,43] ([43,44] name[44,54] =>[55,57] name[60,72] ([72,73] name[73,83] ,[83,84] name[85,94] ,[94,95] name[96,104] )[104,105] )[106,107] ;[107,108] name[110,112] ([112,113] string[113,137|114,136]="mocks regexp instances" ,[137,138] ([139,140] )[140,141] =>[142,144] {[145,146] name[149,155] ([155,156] ([161,162] )[162,163] =>[164,166] name[167,179] .[179,180] name[180,200] ([200,201] name[201,213] .[213,214] name[214,225] ([225,226] regexp[226,229|227,228]=/a/ )[229,230] )[230,231] ,[231,232] )[235,236] .[236,237] name[237,240] .[240,241] name[241,248] ([248,249] )[249,250] ;[250,251] }[252,253] )[253,254] ;[254,255] name[257,263] ([263,264] ([264,265] )[265,266] =>[267,269] name[270,282] ([282,283] {[283,284] name[285,288] :[288,289] string[290,306|291,305]="/test-endpoint" }[307,308] )[308,309] )[309,310] .[313,314] name[314,326] ([326,327] regexp[327,347|328,346]=/Required parameter/ )[347,348] ;[348,349] name[351,357] ([357,358] ([358,359] )[359,360] =>[361,363] name[364,376] ([376,377] {[377,378] name[379,382] :[382,383] string[384,420|385,419]="/test-endpoint-but-with-a-long-url" }[421,422] )[422,423] )[423,424] .[427,428] name[428,440] ([440,441] regexp[441,461|442,460]=/Required parameter/ )[461,462] ;[462,463] name[465,471] ([471,472] ([472,473] )[473,474] =>[475,477] name[478,490] ([490,491] {[491,492] name[493,496] :[496,497] string[498,547|499,546]="/test-endpoint-but-with-a-suuuuuuuuper-long-url" }[548,549] )[549,550] )[550,551] .[554,555] name[555,567] ([567,568] regexp[568,588|569,587]=/Required parameter/ )[588,589] ;[589,590] name[592,598] ([598,599] ([599,600] )[600,601] =>[602,604] name[605,617] ([617,618] {[618,619] name[620,624] :[624,625] string[626,631|627,630]="foo" ,[631,632] name[633,636] :[636,637] string[638,654|639,653]="/test-endpoint" }[655,656] )[656,657] )[657,658] .[661,662] name[662,665] .[665,666] name[666,678] ([678,679] )[679,680] ;[680,681] name[683,689] ([689,690] ([690,691] )[691,692] =>[693,695] name[696,708] ([708,709] {[709,710] name[711,715] :[715,716] string[717,722|718,721]="foo" ,[722,723] name[724,727] :[727,728] string[729,765|730,764]="/test-endpoint-but-with-a-long-url" }[766,767] )[767,768] )[768,769] .[772,773] name[773,776] .[776,777] name[777,789] ([789,790] )[790,791] ;[791,792] const[794,799] name[800,801] =[802,803] name[804,814] .[817,818] name[818,829] ([829,830] name[830,843] .[843,844] name[844,848] ([848,849] string[849,862|850,861]="/carts/mine" )[862,863] )[863,864] .[867,868] name[868,871] ([871,872] ([872,873] name[873,881] )[881,882] =>[883,885] name[886,894] .[894,895] name[895,899] )[899,900] const[902,907] name[908,909] =[910,911] name[912,922] .[922,923] name[923,934] ([934,935] name[935,948] .[948,949] name[949,952] ([952,953] name[953,956] )[956,957] )[957,958] .[961,962] name[962,965] ([965,966] ([966,967] name[967,975] )[975,976] =>[977,979] name[980,988] .[988,989] name[989,993] )[993,994] name[996,1000] ([1000,1001] name[1004,1039] ,[1039,1040] name[1043,1079] =>[1080,1082] name[1087,1114] .[1114,1115] name[1115,1124] ([1124,1125] )[1125,1126] )[1127,1128] ;[1128,1129] name[1131,1138] .[1138,1139] name[1139,1143] ([1143,1144] name[1144,1150] =>[1151,1153] name[1154,1160] .[1160,1161] name[1161,1177] .[1177,1178] name[1178,1198] </>/<=/>=[1199,1200] name[1201,1218] ?[1219,1220] string[1221,1225|1222,1224]="ok" :[1226,1227] string[1228,1234|1229,1233]="fail" )[1234,1235] ;[1235,1236] end=1237
```

## parses: tree

```
Program[0,1237] sourceType="module"
  body[0]: VariableDeclaration[0,108] kind="const"
    declarations: VariableDeclarator[6,107]
      id: Identifier[6,17] name="testResults"
      init: CallExpression[20,107]
        callee: MemberExpression[20,43]
          object: MemberExpression[20,39]
            object: Identifier[20,27] name="results"
            property: Identifier[28,39] name="testResults"
          property: Identifier[40,43] name="map"
        arguments: ArrowFunctionExpression[44,105] expression
          params: Identifier[44,54] name="testResult"
          body: CallExpression[60,105]
            callee: Identifier[60,72] name="formatResult"
            arguments[0]: Identifier[73,83] name="testResult"
            arguments[1]: Identifier[85,94] name="formatter"
            arguments[2]: Identifier[96,104] name="reporter"
  body[1]: ExpressionStatement[110,255]
    expression: CallExpression[110,254]
      callee: Identifier[110,112] name="it"
      arguments[0]: Literal[113,137] value="mocks regexp instances" raw="'mocks regexp instances'"
      arguments[1]: ArrowFunctionExpression[139,253]
        body: BlockStatement[145,253]
          body: ExpressionStatement[149,251]
            expression: CallExpression[149,250]
              callee: MemberExpression[149,248]
                object: MemberExpression[149,240]
                  object: CallExpression[149,236]
                    callee: Identifier[149,155] name="expect"
                    arguments: ArrowFunctionExpression[161,231] expression
                      body: CallExpression[167,231]
                        callee: MemberExpression[167,200]
                          object: Identifier[167,179] name="moduleMocker"
                          property: Identifier[180,200] name="generateFromMetadata"
                        arguments: CallExpression[201,230]
                          callee: MemberExpression[201,225]
                            object: Identifier[201,213] name="moduleMocker"
                            property: Identifier[214,225] name="getMetadata"
                          arguments: Literal[226,229] raw="/a/"
                  property: Identifier[237,240] name="not"
                property: Identifier[241,248] name="toThrow"
  body[2]: ExpressionStatement[257,349]
    expression: CallExpression[257,348]
      callee: MemberExpression[257,326]
        object: CallExpression[257,310]
          callee: Identifier[257,263] name="expect"
          arguments: ArrowFunctionExpression[264,309] expression
            body: CallExpression[270,309]
              callee: Identifier[270,282] name="asyncRequest"
              arguments: ObjectExpression[283,308]
                properties: Property[285,306] kind="init"
                  key: Identifier[285,288] name="url"
                  value: Literal[290,306] value="/test-endpoint" raw="\"/test-endpoint\""
        property: Identifier[314,326] name="toThrowError"
      arguments: Literal[327,347] raw="/Required parameter/"
  body[3]: ExpressionStatement[351,463]
    expression: CallExpression[351,462]
      callee: MemberExpression[351,440]
        object: CallExpression[351,424]
          callee: Identifier[351,357] name="expect"
          arguments: ArrowFunctionExpression[358,423] expression
            body: CallExpression[364,423]
              callee: Identifier[364,376] name="asyncRequest"
              arguments: ObjectExpression[377,422]
                properties: Property[379,420] kind="init"
                  key: Identifier[379,382] name="url"
                  value: Literal[384,420] value="/test-endpoint-but-with-a-long-url" raw="\"/test-endpoint-but-with-a-long-url\""
        property: Identifier[428,440] name="toThrowError"
      arguments: Literal[441,461] raw="/Required parameter/"
  body[4]: ExpressionStatement[465,590]
    expression: CallExpression[465,589]
      callee: MemberExpression[465,567]
        object: CallExpression[465,551]
          callee: Identifier[465,471] name="expect"
          arguments: ArrowFunctionExpression[472,550] expression
            body: CallExpression[478,550]
              callee: Identifier[478,490] name="asyncRequest"
              arguments: ObjectExpression[491,549]
                properties: Property[493,547] kind="init"
                  key: Identifier[493,496] name="url"
                  value: Literal[498,547] value="/test-endpoint-but-with-a-suuuuuuuuper-long-url" raw="\"/test-endpoint-but-with-a-suuuuuuuuper-long-url\""
        property: Identifier[555,567] name="toThrowError"
      arguments: Literal[568,588] raw="/Required parameter/"
  body[5]: ExpressionStatement[592,681]
    expression: CallExpression[592,680]
      callee: MemberExpression[592,678]
        object: MemberExpression[592,665]
          object: CallExpression[592,658]
            callee: Identifier[592,598] name="expect"
            arguments: ArrowFunctionExpression[599,657] expression
              body: CallExpression[605,657]
                callee: Identifier[605,617] name="asyncRequest"
                arguments: ObjectExpression[618,656]
                  properties[0]: Property[620,631] kind="init"
                    key: Identifier[620,624] name="type"
                    value: Literal[626,631] value="foo" raw="\"foo\""
                  properties[1]: Property[633,654] kind="init"
                    key: Identifier[633,636] name="url"
                    value: Literal[638,654] value="/test-endpoint" raw="\"/test-endpoint\""
          property: Identifier[662,665] name="not"
        property: Identifier[666,678] name="toThrowError"
  body[6]: ExpressionStatement[683,792]
    expression: CallExpression[683,791]
      callee: MemberExpression[683,789]
        object: MemberExpression[683,776]
          object: CallExpression[683,769]
            callee: Identifier[683,689] name="expect"
            arguments: ArrowFunctionExpression[690,768] expression
              body: CallExpression[696,768]
                callee: Identifier[696,708] name="asyncRequest"
                arguments: ObjectExpression[709,767]
                  properties[0]: Property[711,722] kind="init"
                    key: Identifier[711,715] name="type"
                    value: Literal[717,722] value="foo" raw="\"foo\""
                  properties[1]: Property[724,765] kind="init"
                    key: Identifier[724,727] name="url"
                    value: Literal[729,765] value="/test-endpoint-but-with-a-long-url" raw="\"/test-endpoint-but-with-a-long-url\""
          property: Identifier[773,776] name="not"
        property: Identifier[777,789] name="toThrowError"
  body[7]: VariableDeclaration[794,900] kind="const"
    declarations: VariableDeclarator[800,900]
      id: Identifier[800,801] name="a"
      init: CallExpression[804,900]
        callee: MemberExpression[804,871]
          object: CallExpression[804,864]
            callee: MemberExpression[804,829]
              object: Identifier[804,814] name="Observable"
              property: Identifier[818,829] name="fromPromise"
            arguments: CallExpression[830,863]
              callee: MemberExpression[830,848]
                object: Identifier[830,843] name="axiosInstance"
                property: Identifier[844,848] name="post"
              arguments: Literal[849,862] value="/carts/mine" raw="'/carts/mine'"
          property: Identifier[868,871] name="map"
        arguments: ArrowFunctionExpression[872,899] expression
          params: Identifier[873,881] name="response"
          body: MemberExpression[886,899]
            object: Identifier[886,894] name="response"
            property: Identifier[895,899] name="data"
  body[8]: VariableDeclaration[902,994] kind="const"
    declarations: VariableDeclarator[908,994]
      id: Identifier[908,909] name="b"
      init: CallExpression[912,994]
        callee: MemberExpression[912,965]
          object: CallExpression[912,958]
            callee: MemberExpression[912,934]
              object: Identifier[912,922] name="Observable"
              property: Identifier[923,934] name="fromPromise"
            arguments: CallExpression[935,957]
              callee: MemberExpression[935,952]
                object: Identifier[935,948] name="axiosInstance"
                property: Identifier[949,952] name="get"
              arguments: Identifier[953,956] name="url"
          property: Identifier[962,965] name="map"
        arguments: ArrowFunctionExpression[966,993] expression
          params: Identifier[967,975] name="response"
          body: MemberExpression[980,993]
            object: Identifier[980,988] name="response"
            property: Identifier[989,993] name="data"
  body[9]: ExpressionStatement[996,1129]
    expression: CallExpression[996,1128]
      callee: Identifier[996,1000] name="func"
      arguments[0]: Identifier[1004,1039] name="veryLoooooooooooooooooooooooongName"
      arguments[1]: ArrowFunctionExpression[1043,1126] expression
        params: Identifier[1043,1079] name="veryLooooooooooooooooooooooooongName"
        body: CallExpression[1087,1126]
          callee: MemberExpression[1087,1124]
            object: Identifier[1087,1114] name="veryLoooooooooooooooongName"
            property: Identifier[1115,1124] name="something"
  body[10]: ExpressionStatement[1131,1236]
    expression: CallExpression[1131,1235]
      callee: MemberExpression[1131,1143]
        object: Identifier[1131,1138] name="promise"
        property: Identifier[1139,1143] name="then"
      arguments: ArrowFunctionExpression[1144,1234] expression
        params: Identifier[1144,1150] name="result"
        body: ConditionalExpression[1154,1234]
          test: BinaryExpression[1154,1218] operator=">"
            left: MemberExpression[1154,1198]
              object: MemberExpression[1154,1177]
                object: Identifier[1154,1160] name="result"
                property: Identifier[1161,1177] name="veryLongVariable"
              property: Identifier[1178,1198] name="veryLongPropertyName"
            right: Identifier[1201,1218] name="someOtherVariable"
          consequent: Literal[1221,1225] value="ok" raw="\"ok\""
          alternate: Literal[1228,1234] value="fail" raw="\"fail\""
```

## prints {"mode":"beautify"}: code

```
const testResults =
  results.testResults.map(
    (testResult) => formatResult(testResult, formatter, reporter)
  );

it("mocks regexp instances", () => {
  expect(() => moduleMocker.generateFromMetadata(moduleMocker.getMetadata(/a/)))
    .not
    .toThrow();
});

expect(() => asyncRequest({ url: "/test-endpoint" })).toThrowError(
  /Required parameter/
);

expect(() => asyncRequest({ url: "/test-endpoint-but-with-a-long-url" }))
  .toThrowError(/Required parameter/);

expect(
  () => asyncRequest({ url: "/test-endpoint-but-with-a-suuuuuuuuper-long-url" })
)
  .toThrowError(/Required parameter/);

expect(() => asyncRequest({ type: "foo", url: "/test-endpoint" })).not
  .toThrowError();

expect(
  () => asyncRequest({ type: "foo", url: "/test-endpoint-but-with-a-long-url" })
)
  .not
  .toThrowError();

const a =
  Observable.fromPromise(axiosInstance.post("/carts/mine")).map(
    (response) => response.data
  );

const b =
  Observable.fromPromise(axiosInstance.get(url)).map(
    (response) => response.data
  );

func(
  veryLoooooooooooooooooooooooongName,
  (
    veryLooooooooooooooooooooooooongName
  ) => veryLoooooooooooooooongName.something()
);

promise.then(
  (result) => result.veryLongVariable.veryLongPropertyName >
    someOtherVariable ? "ok" : "fail"
);
```

## prints {"mode":"minify"}: code

```
const testResults=results.testResults.map(testResult=>formatResult(testResult,formatter,reporter));it("mocks regexp instances",()=>{expect(()=>moduleMocker.generateFromMetadata(moduleMocker.getMetadata(/a/))).not.toThrow()});expect(()=>asyncRequest({url:"/test-endpoint"})).toThrowError(/Required parameter/);expect(()=>asyncRequest({url:"/test-endpoint-but-with-a-long-url"})).toThrowError(/Required parameter/);expect(()=>asyncRequest({url:"/test-endpoint-but-with-a-suuuuuuuuper-long-url"})).toThrowError(/Required parameter/);expect(()=>asyncRequest({type:"foo",url:"/test-endpoint"})).not.toThrowError();expect(()=>asyncRequest({type:"foo",url:"/test-endpoint-but-with-a-long-url"})).not.toThrowError();const a=Observable.fromPromise(axiosInstance.post("/carts/mine")).map(response=>response.data);const b=Observable.fromPromise(axiosInstance.get(url)).map(response=>response.data);func(veryLoooooooooooooooooooooooongName,veryLooooooooooooooooooooooooongName=>veryLoooooooooooooooongName.something());promise.then(result=>result.veryLongVariable.veryLongPropertyName>someOtherVariable?"ok":"fail");
```

## prints {"mode":"copy"}: code

```
const testResults = results.testResults.map(testResult =>
  formatResult(testResult, formatter, reporter)
);

it('mocks regexp instances', () => {
  expect(
    () => moduleMocker.generateFromMetadata(moduleMocker.getMetadata(/a/)),
  ).not.toThrow();
});

expect(() => asyncRequest({ url: "/test-endpoint" }))
  .toThrowError(/Required parameter/);

expect(() => asyncRequest({ url: "/test-endpoint-but-with-a-long-url" }))
  .toThrowError(/Required parameter/);

expect(() => asyncRequest({ url: "/test-endpoint-but-with-a-suuuuuuuuper-long-url" }))
  .toThrowError(/Required parameter/);

expect(() => asyncRequest({ type: "foo", url: "/test-endpoint" }))
  .not.toThrowError();

expect(() => asyncRequest({ type: "foo", url: "/test-endpoint-but-with-a-long-url" }))
  .not.toThrowError();

const a = Observable
  .fromPromise(axiosInstance.post('/carts/mine'))
  .map((response) => response.data)

const b = Observable.fromPromise(axiosInstance.get(url))
  .map((response) => response.data)

func(
  veryLoooooooooooooooooooooooongName,
  veryLooooooooooooooooooooooooongName =>
    veryLoooooooooooooooongName.something()
);

promise.then(result => result.veryLongVariable.veryLongPropertyName > someOtherVariable ? "ok" : "fail");

```
