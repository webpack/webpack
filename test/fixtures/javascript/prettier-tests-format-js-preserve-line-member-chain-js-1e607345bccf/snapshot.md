## tokenizes: tokens

```
name[0,6] .[6,7] name[7,18] ([18,19] string[19,32|20,31]="Hello World" )[32,33] .[33,34] name[34,48] ([48,49] string[49,54|50,53]="Foo" ,[54,55] {[56,57] name[58,61] :[61,62] name[63,66] }[67,68] )[68,69] comment[73,94|75,94|73,75]// .[97,98] name[98,112] ([112,113] name[113,119] )[119,120] .[124,125] name[125,128] ([128,129] ([129,130] )[130,131] =>[132,134] name[135,142] .[142,143] name[143,146] ([146,147] string[147,152|148,151]="Bar" )[152,153] )[153,154] ;[154,155] name[157,164] .[168,169] name[169,180] ([180,181] string[181,194|182,193]="Hello World" )[194,195] comment[199,213|201,213|199,201]// .[216,217] name[217,231] ([231,232] string[232,237|233,236]="Foo" ,[237,238] {[239,240] name[241,244] :[244,245] name[246,249] }[250,251] )[251,252] comment[256,277|258,277|256,258]// .[280,281] name[281,295] ([295,296] name[296,302] )[302,303] .[307,308] name[308,311] ([311,312] ([312,313] )[313,314] =>[315,317] name[318,325] .[325,326] name[326,329] ([329,330] string[330,335|331,334]="Bar" )[335,336] )[336,337] ;[337,338] name[341,344] .[344,345] name[345,348] .[348,349] name[349,352] .[356,357] name[357,368] ([368,369] string[369,382|370,381]="Hello World" )[382,383] comment[387,401|389,401|387,389]// .[404,405] name[405,408] .[408,409] name[409,412] .[412,413] name[413,427] ([427,428] string[428,433|429,432]="Foo" ,[433,434] {[435,436] name[437,440] :[440,441] name[442,445] }[446,447] )[447,448] .[452,453] name[453,467] ([467,468] name[468,474] )[474,475] .[478,479] name[479,482] .[482,483] name[483,486] ([486,487] ([487,488] )[488,489] =>[490,492] name[493,500] .[500,501] name[501,504] ([504,505] string[505,510|506,509]="Bar" )[510,511] )[511,512] ;[512,513] ([515,516] name[519,532] ?[533,534] name[535,543] :[544,545] name[546,554] )[555,556] comment[560,574|562,574|560,562]// .[577,578] name[578,589] ([589,590] string[590,603|591,602]="Hello World" )[603,604] .[608,609] name[609,623] ([623,624] string[624,629|625,628]="Foo" ,[629,630] {[631,632] name[633,636] :[636,637] name[638,641] }[642,643] )[643,644] comment[645,656|647,656|645,647]// .[659,660] name[660,663] ([663,664] ([664,665] )[665,666] =>[667,669] name[670,677] .[677,678] name[678,681] ([681,682] string[682,687|683,686]="Bar" )[687,688] )[688,689] ;[689,690] comment[691,701|693,701|691,693]// name[703,713] .[717,718] name[718,722] ([722,723] )[723,724] .[728,729] name[729,733] ([733,734] name[734,735] =>[736,738] name[739,740] )[740,741] ;[741,742] ([744,745] name[745,769] ||[770,772] name[774,805] ||[806,808] name[810,831] )[832,833] .[837,838] name[838,841] ([841,842] name[842,849] =>[850,852] name[853,865] .[865,866] name[866,890] ([890,891] )[891,892] )[892,893] .[897,898] name[898,904] ([904,905] name[905,908] =>[909,911] !/~[912,913] !/~[913,914] name[914,917] )[917,918] ;[918,919] const[921,926] name[927,930] =[931,932] this[933,937] .[937,938] name[938,949] .[953,954] name[954,960] ([960,961] this[961,965] .[965,966] name[966,976] .[976,977] name[977,983] ([983,984] this[984,988] .[988,989] name[989,998] )[998,999] )[999,1000] .[1003,1004] name[1004,1010] ([1010,1011] name[1011,1012] =>[1013,1015] name[1016,1017] .[1017,1018] name[1018,1026] )[1026,1027] ;[1027,1028] name[1030,1036] .[1036,1037] name[1037,1044] ([1044,1045] name[1045,1048] )[1048,1049] .[1051,1052] name[1052,1059] ([1059,1060] ([1060,1061] name[1061,1062] )[1062,1063] =>[1064,1066] name[1067,1074] .[1074,1075] name[1075,1078] ([1078,1079] name[1079,1080] )[1080,1081] )[1081,1082] ;[1082,1083] this[1085,1089] .[1089,1090] name[1090,1095] ([1095,1096] string[1096,1102|1097,1101]="/foo" )[1102,1103] .[1106,1107] name[1107,1111] ([1111,1112] name[1112,1120] =>[1121,1123] name[1124,1132] .[1132,1133] name[1133,1137] ([1137,1138] )[1138,1139] )[1139,1140] ;[1140,1141] end=1142
```

## parses: tree

```
Program[0,1142] sourceType="module"
  body[0]: ExpressionStatement[0,155]
    expression: CallExpression[0,154]
      callee: MemberExpression[0,128]
        object: CallExpression[0,120]
          callee: MemberExpression[0,112]
            object: CallExpression[0,69]
              callee: MemberExpression[0,48]
                object: CallExpression[0,33]
                  callee: MemberExpression[0,18]
                    object: Identifier[0,6] name="fooBar"
                    property: Identifier[7,18] name="doSomething"
                  arguments: Literal[19,32] value="Hello World" raw="'Hello World'"
                property: Identifier[34,48] name="doAnotherThing"
              arguments[0]: Literal[49,54] value="Foo" raw="'Foo'"
              arguments[1]: ObjectExpression[56,68]
                properties: Property[58,66] kind="init"
                  key: Identifier[58,61] name="foo"
                  value: Identifier[63,66] name="bar"
            property: Identifier[98,112] name="doOneMoreThing"
          arguments: Identifier[113,119] name="config"
        property: Identifier[125,128] name="run"
      arguments: ArrowFunctionExpression[129,153] expression
        body: CallExpression[135,153]
          callee: MemberExpression[135,146]
            object: Identifier[135,142] name="console"
            property: Identifier[143,146] name="log"
          arguments: Literal[147,152] value="Bar" raw="'Bar'"
  body[1]: ExpressionStatement[157,338]
    expression: CallExpression[157,337]
      callee: MemberExpression[157,311]
        object: CallExpression[157,303]
          callee: MemberExpression[157,295]
            object: CallExpression[157,252]
              callee: MemberExpression[157,231]
                object: CallExpression[157,195]
                  callee: MemberExpression[157,180]
                    object: Identifier[157,164] name="bigDeal"
                    property: Identifier[169,180] name="doSomething"
                  arguments: Literal[181,194] value="Hello World" raw="'Hello World'"
                property: Identifier[217,231] name="doAnotherThing"
              arguments[0]: Literal[232,237] value="Foo" raw="'Foo'"
              arguments[1]: ObjectExpression[239,251]
                properties: Property[241,249] kind="init"
                  key: Identifier[241,244] name="foo"
                  value: Identifier[246,249] name="bar"
            property: Identifier[281,295] name="doOneMoreThing"
          arguments: Identifier[296,302] name="config"
        property: Identifier[308,311] name="run"
      arguments: ArrowFunctionExpression[312,336] expression
        body: CallExpression[318,336]
          callee: MemberExpression[318,329]
            object: Identifier[318,325] name="console"
            property: Identifier[326,329] name="log"
          arguments: Literal[330,335] value="Bar" raw="'Bar'"
  body[2]: ExpressionStatement[341,513]
    expression: CallExpression[341,512]
      callee: MemberExpression[341,486]
        object: MemberExpression[341,482]
          object: CallExpression[341,475]
            callee: MemberExpression[341,467]
              object: CallExpression[341,448]
                callee: MemberExpression[341,427]
                  object: MemberExpression[341,412]
                    object: MemberExpression[341,408]
                      object: CallExpression[341,383]
                        callee: MemberExpression[341,368]
                          object: MemberExpression[341,352]
                            object: MemberExpression[341,348]
                              object: Identifier[341,344] name="foo"
                              property: Identifier[345,348] name="bar"
                            property: Identifier[349,352] name="baz"
                          property: Identifier[357,368] name="doSomething"
                        arguments: Literal[369,382] value="Hello World" raw="'Hello World'"
                      property: Identifier[405,408] name="foo"
                    property: Identifier[409,412] name="bar"
                  property: Identifier[413,427] name="doAnotherThing"
                arguments[0]: Literal[428,433] value="Foo" raw="'Foo'"
                arguments[1]: ObjectExpression[435,447]
                  properties: Property[437,445] kind="init"
                    key: Identifier[437,440] name="foo"
                    value: Identifier[442,445] name="bar"
              property: Identifier[453,467] name="doOneMoreThing"
            arguments: Identifier[468,474] name="config"
          property: Identifier[479,482] name="bar"
        property: Identifier[483,486] name="run"
      arguments: ArrowFunctionExpression[487,511] expression
        body: CallExpression[493,511]
          callee: MemberExpression[493,504]
            object: Identifier[493,500] name="console"
            property: Identifier[501,504] name="log"
          arguments: Literal[505,510] value="Bar" raw="'Bar'"
  body[3]: ExpressionStatement[515,690]
    expression: CallExpression[515,689]
      callee: MemberExpression[515,663]
        object: CallExpression[515,644]
          callee: MemberExpression[515,623]
            object: CallExpression[515,604]
              callee: MemberExpression[515,589]
                object: ConditionalExpression[519,554]
                  test: Identifier[519,532] name="somethingGood"
                  consequent: Identifier[535,543] name="thisIsIt"
                  alternate: Identifier[546,554] name="maybeNot"
                property: Identifier[578,589] name="doSomething"
              arguments: Literal[590,603] value="Hello World" raw="'Hello World'"
            property: Identifier[609,623] name="doAnotherThing"
          arguments[0]: Literal[624,629] value="Foo" raw="'Foo'"
          arguments[1]: ObjectExpression[631,643]
            properties: Property[633,641] kind="init"
              key: Identifier[633,636] name="foo"
              value: Identifier[638,641] name="bar"
        property: Identifier[660,663] name="run"
      arguments: ArrowFunctionExpression[664,688] expression
        body: CallExpression[670,688]
          callee: MemberExpression[670,681]
            object: Identifier[670,677] name="console"
            property: Identifier[678,681] name="log"
          arguments: Literal[682,687] value="Bar" raw="'Bar'"
  body[4]: ExpressionStatement[703,742]
    expression: CallExpression[703,741]
      callee: MemberExpression[703,733]
        object: CallExpression[703,724]
          callee: MemberExpression[703,722]
            object: Identifier[703,713] name="helloWorld"
            property: Identifier[718,722] name="text"
        property: Identifier[729,733] name="then"
      arguments: ArrowFunctionExpression[734,740] expression
        params: Identifier[734,735] name="t"
        body: Identifier[739,740] name="t"
  body[5]: ExpressionStatement[744,919]
    expression: CallExpression[744,918]
      callee: MemberExpression[744,904]
        object: CallExpression[744,893]
          callee: MemberExpression[744,841]
            object: LogicalExpression[745,831] operator="||"
              left: LogicalExpression[745,805] operator="||"
                left: Identifier[745,769] name="veryLongVeryLongVeryLong"
                right: Identifier[774,805] name="anotherVeryLongVeryLongVeryLong"
              right: Identifier[810,831] name="veryVeryVeryLongError"
            property: Identifier[838,841] name="map"
          arguments: ArrowFunctionExpression[842,892] expression
            params: Identifier[842,849] name="tickets"
            body: CallExpression[853,892]
              callee: MemberExpression[853,890]
                object: Identifier[853,865] name="TicketRecord"
                property: Identifier[866,890] name="createFromSomeLongString"
        property: Identifier[898,904] name="filter"
      arguments: ArrowFunctionExpression[905,917] expression
        params: Identifier[905,908] name="obj"
        body: UnaryExpression[912,917] prefix operator="!"
          argument: UnaryExpression[913,917] prefix operator="!"
            argument: Identifier[914,917] name="obj"
  body[6]: VariableDeclaration[921,1028] kind="const"
    declarations: VariableDeclarator[927,1027]
      id: Identifier[927,930] name="sel"
      init: CallExpression[933,1027]
        callee: MemberExpression[933,1010]
          object: CallExpression[933,1000]
            callee: MemberExpression[933,960]
              object: MemberExpression[933,949]
                object: ThisExpression[933,937]
                property: Identifier[938,949] name="connections"
              property: Identifier[954,960] name="concat"
            arguments: CallExpression[961,999]
              callee: MemberExpression[961,983]
                object: MemberExpression[961,976]
                  object: ThisExpression[961,965]
                  property: Identifier[966,976] name="activities"
                property: Identifier[977,983] name="concat"
              arguments: MemberExpression[984,998]
                object: ThisExpression[984,988]
                property: Identifier[989,998] name="operators"
          property: Identifier[1004,1010] name="filter"
        arguments: ArrowFunctionExpression[1011,1026] expression
          params: Identifier[1011,1012] name="x"
          body: MemberExpression[1016,1026]
            object: Identifier[1016,1017] name="x"
            property: Identifier[1018,1026] name="selected"
  body[7]: ExpressionStatement[1030,1083]
    expression: CallExpression[1030,1082]
      callee: MemberExpression[1030,1059]
        object: CallExpression[1030,1049]
          callee: MemberExpression[1030,1044]
            object: Identifier[1030,1036] name="Object"
            property: Identifier[1037,1044] name="entries"
          arguments: Identifier[1045,1048] name="obj"
        property: Identifier[1052,1059] name="forEach"
      arguments: ArrowFunctionExpression[1060,1081] expression
        params: Identifier[1061,1062] name="e"
        body: CallExpression[1067,1081]
          callee: MemberExpression[1067,1078]
            object: Identifier[1067,1074] name="console"
            property: Identifier[1075,1078] name="log"
          arguments: Identifier[1079,1080] name="e"
  body[8]: ExpressionStatement[1085,1141]
    expression: CallExpression[1085,1140]
      callee: MemberExpression[1085,1111]
        object: CallExpression[1085,1103]
          callee: MemberExpression[1085,1095]
            object: ThisExpression[1085,1089]
            property: Identifier[1090,1095] name="fetch"
          arguments: Literal[1096,1102] value="/foo" raw="\"/foo\""
        property: Identifier[1107,1111] name="then"
      arguments: ArrowFunctionExpression[1112,1139] expression
        params: Identifier[1112,1120] name="response"
        body: CallExpression[1124,1139]
          callee: MemberExpression[1124,1137]
            object: Identifier[1124,1132] name="response"
            property: Identifier[1133,1137] name="json"
```

## prints {"mode":"beautify"}: code

```
fooBar.doSomething("Hello World").doAnotherThing("Foo", { foo: bar })
  .doOneMoreThing(config)
  .run(() => console.log("Bar"));

bigDeal.doSomething("Hello World").doAnotherThing("Foo", { foo: bar })
  .doOneMoreThing(config)
  .run(() => console.log("Bar"));

foo.bar.baz.doSomething("Hello World").foo.bar.doAnotherThing("Foo", {
  foo: bar,
})
  .doOneMoreThing(config)
  .bar
  .run(() => console.log("Bar"));

(somethingGood ? thisIsIt : maybeNot).doSomething("Hello World").doAnotherThing(
  "Foo",
  { foo: bar }
)
  .run(() => console.log("Bar"));
helloWorld.text().then((t) => t);

(
    veryLongVeryLongVeryLong ||
    anotherVeryLongVeryLongVeryLong || veryVeryVeryLongError
  ).map((tickets) => TicketRecord.createFromSomeLongString())
  .filter((obj) => !!obj);

const sel =
  this.connections.concat(this.activities.concat(this.operators)).filter(
    (x) => x.selected
  );

Object.entries(obj).forEach((e) => console.log(e));

this.fetch("/foo").then((response) => response.json());
```

## prints {"mode":"minify"}: code

```
fooBar.doSomething("Hello World").doAnotherThing("Foo",{foo:bar}).doOneMoreThing(config).run(()=>console.log("Bar"));bigDeal.doSomething("Hello World").doAnotherThing("Foo",{foo:bar}).doOneMoreThing(config).run(()=>console.log("Bar"));foo.bar.baz.doSomething("Hello World").foo.bar.doAnotherThing("Foo",{foo:bar}).doOneMoreThing(config).bar.run(()=>console.log("Bar"));(somethingGood?thisIsIt:maybeNot).doSomething("Hello World").doAnotherThing("Foo",{foo:bar}).run(()=>console.log("Bar"));helloWorld.text().then(t=>t);(veryLongVeryLongVeryLong||anotherVeryLongVeryLongVeryLong||veryVeryVeryLongError).map(tickets=>TicketRecord.createFromSomeLongString()).filter(obj=>!!obj);const sel=this.connections.concat(this.activities.concat(this.operators)).filter(x=>x.selected);Object.entries(obj).forEach(e=>console.log(e));this.fetch("/foo").then(response=>response.json());
```

## prints {"mode":"copy"}: code

```
fooBar.doSomething('Hello World').doAnotherThing('Foo', { foo: bar })

  // App configuration.
  .doOneMoreThing(config)

  .run(() => console.log('Bar'));

bigDeal

  .doSomething('Hello World')

  // Hello world
  .doAnotherThing('Foo', { foo: bar })

  // App configuration.
  .doOneMoreThing(config)

  .run(() => console.log('Bar'));


foo.bar.baz

  .doSomething('Hello World')

  // Hello world
  .foo.bar.doAnotherThing('Foo', { foo: bar })

  .doOneMoreThing(config)
  .bar.run(() => console.log('Bar'));

(
  somethingGood ? thisIsIt : maybeNot
)

  // Hello world
  .doSomething('Hello World')

  .doAnotherThing('Foo', { foo: bar }) // Run this
  .run(() => console.log('Bar')); // Do this

helloWorld

  .text()

  .then(t => t);

(veryLongVeryLongVeryLong ||
 anotherVeryLongVeryLongVeryLong ||
 veryVeryVeryLongError
)

  .map(tickets => TicketRecord.createFromSomeLongString())

  .filter(obj => !!obj);

const sel = this.connections

  .concat(this.activities.concat(this.operators))
  .filter(x => x.selected);

Object.entries(obj)

.forEach((e) => console.log(e));

this.fetch("/foo")

	.then(response => response.json());

```
