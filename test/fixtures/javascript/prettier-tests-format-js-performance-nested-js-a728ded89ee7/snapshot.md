## tokenizes: tokens

```
name[0,10] .[10,11] name[11,23] ([23,24] )[24,25] .[25,26] name[26,30] ([30,31] function[31,39] ([39,40] )[40,41] {[42,43] return[46,52] name[53,63] .[63,64] name[64,76] ([76,77] )[77,78] .[78,79] name[79,83] ([83,84] function[84,92] ([92,93] )[93,94] {[95,96] return[101,107] name[108,118] .[118,119] name[119,131] ([131,132] )[132,133] .[133,134] name[134,138] ([138,139] function[139,147] ([147,148] )[148,149] {[150,151] return[158,164] name[165,175] .[175,176] name[176,188] ([188,189] )[189,190] .[190,191] name[191,195] ([195,196] function[196,204] ([204,205] )[205,206] {[207,208] return[217,223] name[224,234] .[234,235] name[235,247] ([247,248] )[248,249] .[249,250] name[250,254] ([254,255] function[255,263] ([263,264] )[264,265] {[266,267] return[278,284] name[285,295] .[295,296] name[296,308] ([308,309] )[309,310] .[310,311] name[311,315] ([315,316] function[316,324] ([324,325] )[325,326] {[327,328] return[341,347] name[348,358] .[358,359] name[359,371] ([371,372] )[372,373] .[373,374] name[374,378] ([378,379] function[379,387] ([387,388] )[388,389] {[390,391] return[406,412] name[413,423] .[423,424] name[424,436] ([436,437] )[437,438] .[438,439] name[439,443] ([443,444] function[444,452] ([452,453] )[453,454] {[455,456] return[473,479] name[480,490] .[490,491] name[491,503] ([503,504] )[504,505] .[505,506] name[506,510] ([510,511] function[511,519] ([519,520] )[520,521] {[522,523] return[542,548] name[549,559] .[559,560] name[560,572] ([572,573] )[573,574] .[574,575] name[575,579] ([579,580] function[580,588] ([588,589] )[589,590] {[591,592] return[613,619] name[620,630] .[630,631] name[631,643] ([643,644] )[644,645] .[645,646] name[646,650] ([650,651] function[651,659] ([659,660] )[660,661] {[662,663] return[686,692] name[693,703] .[703,704] name[704,716] ([716,717] )[717,718] .[718,719] name[719,723] ([723,724] function[724,732] ([732,733] )[733,734] {[735,736] return[761,767] name[768,778] .[778,779] name[779,791] ([791,792] )[792,793] .[793,794] name[794,798] ([798,799] function[799,807] ([807,808] )[808,809] {[810,811] return[838,844] name[845,855] .[855,856] name[856,868] ([868,869] )[869,870] .[870,871] name[871,875] ([875,876] function[876,884] ([884,885] )[885,886] {[887,888] name[917,932] ([932,933] )[933,934] ;[934,935] }[962,963] )[963,964] ;[964,965] }[990,991] )[991,992] ;[992,993] }[1016,1017] )[1017,1018] ;[1018,1019] }[1040,1041] )[1041,1042] ;[1042,1043] }[1062,1063] )[1063,1064] ;[1064,1065] }[1082,1083] )[1083,1084] ;[1084,1085] }[1100,1101] )[1101,1102] ;[1102,1103] }[1116,1117] )[1117,1118] ;[1118,1119] }[1130,1131] )[1131,1132] ;[1132,1133] }[1142,1143] )[1143,1144] ;[1144,1145] }[1152,1153] )[1153,1154] ;[1154,1155] }[1160,1161] )[1161,1162] ;[1162,1163] }[1166,1167] )[1167,1168] ;[1168,1169] }[1170,1171] )[1171,1172] ;[1172,1173] end=1174
```

## parses: tree

```
Program[0,1174] sourceType="module"
  body: ExpressionStatement[0,1173]
    expression: CallExpression[0,1172]
      callee: MemberExpression[0,30]
        object: CallExpression[0,25]
          callee: MemberExpression[0,23]
            object: Identifier[0,10] name="someObject"
            property: Identifier[11,23] name="someFunction"
        property: Identifier[26,30] name="then"
      arguments: FunctionExpression[31,1171]
        body: BlockStatement[42,1171]
          body: ReturnStatement[46,1169]
            argument: CallExpression[53,1168]
              callee: MemberExpression[53,83]
                object: CallExpression[53,78]
                  callee: MemberExpression[53,76]
                    object: Identifier[53,63] name="someObject"
                    property: Identifier[64,76] name="someFunction"
                property: Identifier[79,83] name="then"
              arguments: FunctionExpression[84,1167]
                body: BlockStatement[95,1167]
                  body: ReturnStatement[101,1163]
                    argument: CallExpression[108,1162]
                      callee: MemberExpression[108,138]
                        object: CallExpression[108,133]
                          callee: MemberExpression[108,131]
                            object: Identifier[108,118] name="someObject"
                            property: Identifier[119,131] name="someFunction"
                        property: Identifier[134,138] name="then"
                      arguments: FunctionExpression[139,1161]
                        body: BlockStatement[150,1161]
                          body: ReturnStatement[158,1155]
                            argument: CallExpression[165,1154]
                              callee: MemberExpression[165,195]
                                object: CallExpression[165,190]
                                  callee: MemberExpression[165,188]
                                    object: Identifier[165,175] name="someObject"
                                    property: Identifier[176,188] name="someFunction"
                                property: Identifier[191,195] name="then"
                              arguments: FunctionExpression[196,1153]
                                body: BlockStatement[207,1153]
                                  body: ReturnStatement[217,1145]
                                    argument: CallExpression[224,1144]
                                      callee: MemberExpression[224,254]
                                        object: CallExpression[224,249]
                                          callee: MemberExpression[224,247]
                                            object: Identifier[224,234] name="someObject"
                                            property: Identifier[235,247] name="someFunction"
                                        property: Identifier[250,254] name="then"
                                      arguments: FunctionExpression[255,1143]
                                        body: BlockStatement[266,1143]
                                          body: ReturnStatement[278,1133]
                                            argument: CallExpression[285,1132]
                                              callee: MemberExpression[285,315]
                                                object: CallExpression[285,310]
                                                  callee: MemberExpression[285,308]
                                                    object: Identifier[285,295] name="someObject"
                                                    property: Identifier[296,308] name="someFunction"
                                                property: Identifier[311,315] name="then"
                                              arguments: FunctionExpression[316,1131]
                                                body: BlockStatement[327,1131]
                                                  body: ReturnStatement[341,1119]
                                                    argument: CallExpression[348,1118]
                                                      callee: MemberExpression[348,378]
                                                        object: CallExpression[348,373]
                                                          callee: MemberExpression[348,371]
                                                            object: Identifier[348,358] name="someObject"
                                                            property: Identifier[359,371] name="someFunction"
                                                        property: Identifier[374,378] name="then"
                                                      arguments: FunctionExpression[379,1117]
                                                        body: BlockStatement[390,1117]
                                                          body: ReturnStatement[406,1103]
                                                            argument: CallExpression[413,1102]
                                                              callee: MemberExpression[413,443]
                                                                object: CallExpression[413,438]
                                                                  callee: MemberExpression[413,436]
                                                                    object: Identifier[413,423] name="someObject"
                                                                    property: Identifier[424,436] name="someFunction"
                                                                property: Identifier[439,443] name="then"
                                                              arguments: FunctionExpression[444,1101]
                                                                body: BlockStatement[455,1101]
                                                                  body: ReturnStatement[473,1085]
                                                                    argument: CallExpression[480,1084]
                                                                      callee: MemberExpression[480,510]
                                                                        object: CallExpression[480,505]
                                                                          callee: MemberExpression[480,503]
                                                                            object: Identifier[480,490] name="someObject"
                                                                            property: Identifier[491,503] name="someFunction"
                                                                        property: Identifier[506,510] name="then"
                                                                      arguments: FunctionExpression[511,1083]
                                                                        body: BlockStatement[522,1083]
                                                                          body: ReturnStatement[542,1065]
                                                                            argument: CallExpression[549,1064]
                                                                              callee: MemberExpression[549,579]
                                                                                object: CallExpression[549,574]
                                                                                  callee: MemberExpression[549,572]
                                                                                    object: Identifier[549,559] name="someObject"
                                                                                    property: Identifier[560,572] name="someFunction"
                                                                                property: Identifier[575,579] name="then"
                                                                              arguments: FunctionExpression[580,1063]
                                                                                body: BlockStatement[591,1063]
                                                                                  body: ReturnStatement[613,1043]
                                                                                    argument: CallExpression[620,1042]
                                                                                      callee: MemberExpression[620,650]
                                                                                        object: CallExpression[620,645]
                                                                                          callee: MemberExpression[620,643]
                                                                                            object: Identifier[620,630] name="someObject"
                                                                                            property: Identifier[631,643] name="someFunction"
                                                                                        property: Identifier[646,650] name="then"
                                                                                      arguments: FunctionExpression[651,1041]
                                                                                        body: BlockStatement[662,1041]
                                                                                          body: ReturnStatement[686,1019]
                                                                                            argument: CallExpression[693,1018]
                                                                                              callee: MemberExpression[693,723]
                                                                                                object: CallExpression[693,718]
                                                                                                  callee: MemberExpression[693,716]
                                                                                                    object: Identifier[693,703] name="someObject"
                                                                                                    property: Identifier[704,716] name="someFunction"
                                                                                                property: Identifier[719,723] name="then"
                                                                                              arguments: FunctionExpression[724,1017]
                                                                                                body: BlockStatement[735,1017]
                                                                                                  body: ReturnStatement[761,993]
                                                                                                    argument: CallExpression[768,992]
                                                                                                      callee: MemberExpression[768,798]
                                                                                                        object: CallExpression[768,793]
                                                                                                          callee: MemberExpression[768,791]
                                                                                                            object: Identifier[768,778] name="someObject"
                                                                                                            property: Identifier[779,791] name="someFunction"
                                                                                                        property: Identifier[794,798] name="then"
                                                                                                      arguments: FunctionExpression[799,991]
                                                                                                        body: BlockStatement[810,991]
                                                                                                          body: ReturnStatement[838,965]
                                                                                                            argument: CallExpression[845,964]
                                                                                                              callee: MemberExpression[845,875]
                                                                                                                object: CallExpression[845,870]
                                                                                                                  callee: MemberExpression[845,868]
                                                                                                                    object: Identifier[845,855] name="someObject"
                                                                                                                    property: Identifier[856,868] name="someFunction"
                                                                                                                property: Identifier[871,875] name="then"
                                                                                                              arguments: FunctionExpression[876,963]
                                                                                                                body: BlockStatement[887,963]
                                                                                                                  body: ExpressionStatement[917,935]
                                                                                                                    expression: CallExpression[917,934]
                                                                                                                      callee: Identifier[917,932] name="anotherFunction"
```

## prints {"mode":"beautify"}: code

```
someObject.someFunction().then(
  function() {
    return someObject.someFunction().then(
      function() {
        return someObject.someFunction().then(
          function() {
            return someObject.someFunction().then(
              function() {
                return someObject.someFunction().then(
                  function() {
                    return someObject.someFunction().then(
                      function() {
                        return someObject.someFunction().then(
                          function() {
                            return someObject.someFunction().then(
                              function() {
                                return someObject.someFunction().then(
                                  function() {
                                    return someObject.someFunction().then(
                                      function() {
                                        return someObject.someFunction().then(
                                          function() {
                                            return someObject.someFunction()
                                              .then(
                                              function() {
                                                return someObject.someFunction()
                                                  .then(
                                                  function() {
                                                    return someObject.someFunction()
                                                      .then(
                                                      function() {
                                                        anotherFunction();
                                                      }
                                                    );
                                                  }
                                                );
                                              }
                                            );
                                          }
                                        );
                                      }
                                    );
                                  }
                                );
                              }
                            );
                          }
                        );
                      }
                    );
                  }
                );
              }
            );
          }
        );
      }
    );
  }
);
```

## prints {"mode":"minify"}: code

```
someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){return someObject.someFunction().then(function(){anotherFunction()})})})})})})})})})})})})})});
```

## prints {"mode":"copy"}: code

```
someObject.someFunction().then(function() {
  return someObject.someFunction().then(function() {
    return someObject.someFunction().then(function() {
      return someObject.someFunction().then(function() {
        return someObject.someFunction().then(function() {
          return someObject.someFunction().then(function() {
            return someObject.someFunction().then(function() {
              return someObject.someFunction().then(function() {
                return someObject.someFunction().then(function() {
                  return someObject.someFunction().then(function() {
                    return someObject.someFunction().then(function() {
                      return someObject.someFunction().then(function() {
                        return someObject.someFunction().then(function() {
                          return someObject.someFunction().then(function() {
                            anotherFunction();
                          });
                        });
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
});

```
