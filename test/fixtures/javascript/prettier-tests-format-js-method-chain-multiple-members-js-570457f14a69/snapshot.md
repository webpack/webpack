## tokenizes: tokens

```
if[0,2] ([3,4] name[4,14] .[14,15] name[15,34] ==/!=/===/!==[35,38] string[39,45|40,44]="true" )[45,46] {[47,48] name[51,59] ([59,60] string[60,80|61,79]="POST /users/me/pet" ,[80,81] function[82,90] ([90,91] )[91,92] {[93,94] name[99,101] ([101,102] string[102,113|103,112]="saves pet" ,[113,114] function[115,123] ([123,124] )[124,125] {[126,127] function[134,142] name[143,149] ([149,150] name[150,153] )[153,154] {[155,156] name[165,171] ([171,172] name[172,175] )[175,176] .[176,177] name[177,179] .[179,180] name[180,184] .[184,185] name[185,193] ([193,194] string[194,208|195,207]="OwnerAddress" )[208,209] .[209,210] name[210,214] .[214,215] name[215,219] .[219,220] name[220,226] ([226,227] {[227,228] name[239,251] :[251,252] string[253,271|254,270]="Alexanderstrasse" ,[271,272] name[283,295] :[295,296] string[297,299|298,298]="" ,[299,300] name[311,321] :[321,322] string[323,330|324,329]="10999" ,[330,331] name[342,348] :[348,349] string[350,358|351,357]="Berlin" ,[358,359] name[370,374] :[374,375] string[376,384|377,383]="Berlin" ,[384,385] name[396,403] :[403,404] string[405,409|406,408]="DE" }[418,419] )[419,420] ;[420,421] }[428,429] }[434,435] )[435,436] ;[436,437] }[440,441] )[441,442] ;[442,443] }[444,445] name[447,454] .[454,455] name[455,459] ([459,460] string[460,482|461,481]="SomewhatLongNodeName" )[482,483] .[483,484] name[484,488] ([488,489] string[489,511|490,510]="longPropFunctionName" )[511,512] ([512,513] )[513,514] .[514,515] name[515,519] ([519,520] function[520,528] ([528,529] )[529,530] {[531,532] name[535,546] ([546,547] )[547,548] ;[548,549] }[550,551] )[551,552] ;[552,553] name[555,562] .[562,563] name[563,567] ([567,568] string[568,590|569,589]="SomewhatLongNodeName" )[590,591] .[591,592] name[592,596] ([596,597] string[597,619|598,618]="longPropFunctionName" )[619,620] ([620,621] string[621,631|622,630]="argument" )[631,632] .[632,633] name[633,637] ([637,638] function[638,646] ([646,647] )[647,648] {[649,650] name[653,664] ([664,665] )[665,666] ;[666,667] }[668,669] )[669,670] ;[670,671] name[673,680] .[680,681] name[681,685] ([685,686] string[686,708|687,707]="SomewhatLongNodeName" )[708,709] .[709,710] name[710,714] ([714,715] string[715,737|716,736]="longPropFunctionName" ,[737,738] string[739,798|740,797]="second argument that pushes this group past 80 characters" )[798,799] ([799,800] string[800,810|801,809]="argument" )[810,811] .[811,812] name[812,816] ([816,817] function[817,825] ([825,826] )[826,827] {[828,829] name[832,843] ([843,844] )[844,845] ;[845,846] }[847,848] )[848,849] ;[849,850] name[852,859] .[859,860] name[860,864] ([864,865] string[865,887|866,886]="SomewhatLongNodeName" )[887,888] .[888,889] name[889,893] ([893,894] string[894,916|895,915]="longPropFunctionName" )[916,917] ([917,918] string[918,928|919,927]="argument" ,[928,929] string[930,989|931,988]="second argument that pushes this group past 80 characters" )[989,990] .[990,991] name[991,995] ([995,996] function[996,1004] ([1004,1005] )[1005,1006] {[1007,1008] name[1011,1022] ([1022,1023] )[1023,1024] ;[1024,1025] }[1026,1027] )[1027,1028] ;[1028,1029] end=1030
```

## parses: tree

```
Program[0,1030] sourceType="module"
  body[0]: IfStatement[0,445]
    test: BinaryExpression[4,45] operator="==="
      left: MemberExpression[4,34]
        object: Identifier[4,14] name="testConfig"
        property: Identifier[15,34] name="ENABLE_ONLINE_TESTS"
      right: Literal[39,45] value="true" raw="\"true\""
    consequent: BlockStatement[47,445]
      body: ExpressionStatement[51,443]
        expression: CallExpression[51,442]
          callee: Identifier[51,59] name="describe"
          arguments[0]: Literal[60,80] value="POST /users/me/pet" raw="\"POST /users/me/pet\""
          arguments[1]: FunctionExpression[82,441]
            body: BlockStatement[93,441]
              body: ExpressionStatement[99,437]
                expression: CallExpression[99,436]
                  callee: Identifier[99,101] name="it"
                  arguments[0]: Literal[102,113] value="saves pet" raw="\"saves pet\""
                  arguments[1]: FunctionExpression[115,435]
                    body: BlockStatement[126,435]
                      body: FunctionDeclaration[134,429]
                        id: Identifier[143,149] name="assert"
                        params: Identifier[150,153] name="pet"
                        body: BlockStatement[155,429]
                          body: ExpressionStatement[165,421]
                            expression: CallExpression[165,420]
                              callee: MemberExpression[165,226]
                                object: MemberExpression[165,219]
                                  object: MemberExpression[165,214]
                                    object: CallExpression[165,209]
                                      callee: MemberExpression[165,193]
                                        object: MemberExpression[165,184]
                                          object: MemberExpression[165,179]
                                            object: CallExpression[165,176]
                                              callee: Identifier[165,171] name="expect"
                                              arguments: Identifier[172,175] name="pet"
                                            property: Identifier[177,179] name="to"
                                          property: Identifier[180,184] name="have"
                                        property: Identifier[185,193] name="property"
                                      arguments: Literal[194,208] value="OwnerAddress" raw="\"OwnerAddress\""
                                    property: Identifier[210,214] name="that"
                                  property: Identifier[215,219] name="deep"
                                property: Identifier[220,226] name="equals"
                              arguments: ObjectExpression[227,419]
                                properties[0]: Property[239,271] kind="init"
                                  key: Identifier[239,251] name="AddressLine1"
                                  value: Literal[253,271] value="Alexanderstrasse" raw="\"Alexanderstrasse\""
                                properties[1]: Property[283,299] kind="init"
                                  key: Identifier[283,295] name="AddressLine2"
                                  value: Literal[297,299] raw="\"\""
                                properties[2]: Property[311,330] kind="init"
                                  key: Identifier[311,321] name="PostalCode"
                                  value: Literal[323,330] value="10999" raw="\"10999\""
                                properties[3]: Property[342,358] kind="init"
                                  key: Identifier[342,348] name="Region"
                                  value: Literal[350,358] value="Berlin" raw="\"Berlin\""
                                properties[4]: Property[370,384] kind="init"
                                  key: Identifier[370,374] name="City"
                                  value: Literal[376,384] value="Berlin" raw="\"Berlin\""
                                properties[5]: Property[396,409] kind="init"
                                  key: Identifier[396,403] name="Country"
                                  value: Literal[405,409] value="DE" raw="\"DE\""
  body[1]: ExpressionStatement[447,553]
    expression: CallExpression[447,552]
      callee: MemberExpression[447,519]
        object: CallExpression[447,514]
          callee: CallExpression[447,512]
            callee: MemberExpression[447,488]
              object: CallExpression[447,483]
                callee: MemberExpression[447,459]
                  object: Identifier[447,454] name="wrapper"
                  property: Identifier[455,459] name="find"
                arguments: Literal[460,482] value="SomewhatLongNodeName" raw="'SomewhatLongNodeName'"
              property: Identifier[484,488] name="prop"
            arguments: Literal[489,511] value="longPropFunctionName" raw="'longPropFunctionName'"
        property: Identifier[515,519] name="then"
      arguments: FunctionExpression[520,551]
        body: BlockStatement[531,551]
          body: ExpressionStatement[535,549]
            expression: CallExpression[535,548]
              callee: Identifier[535,546] name="doSomething"
  body[2]: ExpressionStatement[555,671]
    expression: CallExpression[555,670]
      callee: MemberExpression[555,637]
        object: CallExpression[555,632]
          callee: CallExpression[555,620]
            callee: MemberExpression[555,596]
              object: CallExpression[555,591]
                callee: MemberExpression[555,567]
                  object: Identifier[555,562] name="wrapper"
                  property: Identifier[563,567] name="find"
                arguments: Literal[568,590] value="SomewhatLongNodeName" raw="'SomewhatLongNodeName'"
              property: Identifier[592,596] name="prop"
            arguments: Literal[597,619] value="longPropFunctionName" raw="'longPropFunctionName'"
          arguments: Literal[621,631] value="argument" raw="'argument'"
        property: Identifier[633,637] name="then"
      arguments: FunctionExpression[638,669]
        body: BlockStatement[649,669]
          body: ExpressionStatement[653,667]
            expression: CallExpression[653,666]
              callee: Identifier[653,664] name="doSomething"
  body[3]: ExpressionStatement[673,850]
    expression: CallExpression[673,849]
      callee: MemberExpression[673,816]
        object: CallExpression[673,811]
          callee: CallExpression[673,799]
            callee: MemberExpression[673,714]
              object: CallExpression[673,709]
                callee: MemberExpression[673,685]
                  object: Identifier[673,680] name="wrapper"
                  property: Identifier[681,685] name="find"
                arguments: Literal[686,708] value="SomewhatLongNodeName" raw="'SomewhatLongNodeName'"
              property: Identifier[710,714] name="prop"
            arguments[0]: Literal[715,737] value="longPropFunctionName" raw="'longPropFunctionName'"
            arguments[1]: Literal[739,798] value="second argument that pushes this group past 80 characters" raw="'second argument that pushes this group past 80 characters'"
          arguments: Literal[800,810] value="argument" raw="'argument'"
        property: Identifier[812,816] name="then"
      arguments: FunctionExpression[817,848]
        body: BlockStatement[828,848]
          body: ExpressionStatement[832,846]
            expression: CallExpression[832,845]
              callee: Identifier[832,843] name="doSomething"
  body[4]: ExpressionStatement[852,1029]
    expression: CallExpression[852,1028]
      callee: MemberExpression[852,995]
        object: CallExpression[852,990]
          callee: CallExpression[852,917]
            callee: MemberExpression[852,893]
              object: CallExpression[852,888]
                callee: MemberExpression[852,864]
                  object: Identifier[852,859] name="wrapper"
                  property: Identifier[860,864] name="find"
                arguments: Literal[865,887] value="SomewhatLongNodeName" raw="'SomewhatLongNodeName'"
              property: Identifier[889,893] name="prop"
            arguments: Literal[894,916] value="longPropFunctionName" raw="'longPropFunctionName'"
          arguments[0]: Literal[918,928] value="argument" raw="'argument'"
          arguments[1]: Literal[930,989] value="second argument that pushes this group past 80 characters" raw="'second argument that pushes this group past 80 characters'"
        property: Identifier[991,995] name="then"
      arguments: FunctionExpression[996,1027]
        body: BlockStatement[1007,1027]
          body: ExpressionStatement[1011,1025]
            expression: CallExpression[1011,1024]
              callee: Identifier[1011,1022] name="doSomething"
```

## prints {"mode":"beautify"}: code

```
if (testConfig.ENABLE_ONLINE_TESTS === "true") {
  describe(
    "POST /users/me/pet",
    function() {
      it(
        "saves pet",
        function() {
          function assert(pet) {
            expect(pet).to.have.property("OwnerAddress").that.deep.equals(
              {
                AddressLine1: "Alexanderstrasse",
                AddressLine2: "",
                PostalCode: "10999",
                Region: "Berlin",
                City: "Berlin",
                Country: "DE"
              }
            );
          }
        }
      );
    }
  );
}
wrapper.find("SomewhatLongNodeName").prop("longPropFunctionName")().then(
  function() {
    doSomething();
  }
);
wrapper.find("SomewhatLongNodeName").prop("longPropFunctionName")("argument")
  .then(
  function() {
    doSomething();
  }
);
wrapper.find("SomewhatLongNodeName").prop(
  "longPropFunctionName",
  "second argument that pushes this group past 80 characters"
)("argument")
  .then(
  function() {
    doSomething();
  }
);
wrapper.find("SomewhatLongNodeName").prop("longPropFunctionName")(
  "argument",
  "second argument that pushes this group past 80 characters"
)
  .then(
  function() {
    doSomething();
  }
);
```

## prints {"mode":"minify"}: code

```
if(testConfig.ENABLE_ONLINE_TESTS==="true"){describe("POST /users/me/pet",function(){it("saves pet",function(){function assert(pet){expect(pet).to.have.property("OwnerAddress").that.deep.equals({AddressLine1:"Alexanderstrasse",AddressLine2:"",PostalCode:"10999",Region:"Berlin",City:"Berlin",Country:"DE"})}})})}wrapper.find("SomewhatLongNodeName").prop("longPropFunctionName")().then(function(){doSomething()});wrapper.find("SomewhatLongNodeName").prop("longPropFunctionName")("argument").then(function(){doSomething()});wrapper.find("SomewhatLongNodeName").prop("longPropFunctionName","second argument that pushes this group past 80 characters")("argument").then(function(){doSomething()});wrapper.find("SomewhatLongNodeName").prop("longPropFunctionName")("argument","second argument that pushes this group past 80 characters").then(function(){doSomething()});
```

## prints {"mode":"copy"}: code

```
if (testConfig.ENABLE_ONLINE_TESTS === "true") {
  describe("POST /users/me/pet", function() {
    it("saves pet", function() {
      function assert(pet) {
        expect(pet).to.have.property("OwnerAddress").that.deep.equals({
          AddressLine1: "Alexanderstrasse",
          AddressLine2: "",
          PostalCode: "10999",
          Region: "Berlin",
          City: "Berlin",
          Country: "DE"
        });
      }
    });
  });
}

wrapper.find('SomewhatLongNodeName').prop('longPropFunctionName')().then(function() {
  doSomething();
});

wrapper.find('SomewhatLongNodeName').prop('longPropFunctionName')('argument').then(function() {
  doSomething();
});

wrapper.find('SomewhatLongNodeName').prop('longPropFunctionName', 'second argument that pushes this group past 80 characters')('argument').then(function() {
  doSomething();
});

wrapper.find('SomewhatLongNodeName').prop('longPropFunctionName')('argument', 'second argument that pushes this group past 80 characters').then(function() {
  doSomething();
});

```
