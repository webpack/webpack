## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] =>[21,23] {[24,25] return[28,34] name[35,42] ([42,43] name[43,51] ,[51,52] name[53,59] )[59,60] .[60,61] name[61,65] ([65,66] name[71,79] =>[80,82] name[83,87] ([87,88] name[88,98] ([98,99] {[99,100] name[107,115] ,[115,116] name[123,127] :[127,128] name[129,140] }[145,146] )[146,147] )[147,148] ,[148,149] name[154,159] =>[160,162] name[163,167] ([167,168] name[168,178] ([178,179] {[179,180] name[187,191] :[191,192] name[193,204] ,[204,205] name[212,217] :[217,218] name[219,224] .[224,225] name[225,232] ||[233,235] string[236,260|237,259]="Something bad happened" }[265,266] )[266,267] )[267,268] )[271,272] }[273,274] name[276,278] ([278,279] string[279,325|280,324]="should group messages with same created time" ,[325,326] ([327,328] )[328,329] =>[330,332] {[333,334] name[337,343] ([343,344] name[349,362] ([362,363] name[363,371] )[371,372] .[372,373] name[373,377] ([377,378] )[378,379] ,[379,380] )[383,384] .[384,385] name[385,392] ([392,393] {[393,394] string[399,417|400,416]="11/01/2017 13:36" :[417,418] [[419,420] {[427,428] name[428,435] :[435,436] string[437,443|438,442]="test" ,[443,444] name[445,456] :[456,457] string[458,463|459,462]="SMS" ,[463,464] name[465,471] :[471,472] string[473,482|474,481]="Unknown" ,[482,483] name[484,491] :[491,492] string[493,511|494,510]="11/01/2017 13:36" }[511,512] ,[512,513] {[520,521] name[521,528] :[528,529] string[530,536|531,535]="test" ,[536,537] name[538,549] :[549,550] string[551,558|552,557]="Email" ,[558,559] name[560,566] :[566,567] string[568,577|569,576]="Unknown" ,[577,578] name[579,586] :[586,587] string[588,606|589,605]="11/01/2017 13:36" }[606,607] ,[607,608] ][613,614] ,[614,615] string[620,638|621,637]="09/01/2017 17:25" :[638,639] [[640,641] {[648,649] name[649,656] :[656,657] string[658,662|659,661]="te" ,[662,663] name[664,675] :[675,676] string[677,682|678,681]="SMS" ,[682,683] name[684,690] :[690,691] string[692,701|693,700]="Unknown" ,[701,702] name[703,710] :[710,711] string[712,730|713,729]="09/01/2017 17:25" }[730,731] ,[731,732] {[739,740] name[740,747] :[747,748] string[749,753|750,752]="te" ,[753,754] name[755,766] :[766,767] string[768,775|769,774]="Email" ,[775,776] name[777,783] :[783,784] string[785,794|786,793]="Unknown" ,[794,795] name[796,803] :[803,804] string[805,823|806,822]="09/01/2017 17:25" }[823,824] ,[824,825] ][830,831] ,[831,832] string[837,855|838,854]="11/01/2017 13:33" :[855,856] [[857,858] {[865,866] name[866,873] :[873,874] string[875,881|876,880]="test" ,[881,882] name[883,894] :[894,895] string[896,901|897,900]="SMS" ,[901,902] name[903,909] :[909,910] string[911,920|912,919]="Unknown" ,[920,921] name[922,929] :[929,930] string[931,949|932,948]="11/01/2017 13:33" }[949,950] ,[950,951] {[958,959] name[959,966] :[966,967] string[968,974|969,973]="test" ,[974,975] name[976,987] :[987,988] string[989,996|990,995]="Email" ,[996,997] name[998,1004] :[1004,1005] string[1006,1015|1007,1014]="Unknown" ,[1015,1016] name[1017,1024] :[1024,1025] string[1026,1044|1027,1043]="11/01/2017 13:33" }[1044,1045] ,[1045,1046] ][1051,1052] ,[1052,1053] string[1058,1076|1059,1075]="11/01/2017 13:37" :[1076,1077] [[1078,1079] {[1086,1087] name[1087,1094] :[1094,1095] string[1096,1102|1097,1101]="test" ,[1102,1103] name[1104,1115] :[1115,1116] string[1117,1122|1118,1121]="SMS" ,[1122,1123] name[1124,1130] :[1130,1131] string[1132,1141|1133,1140]="Unknown" ,[1141,1142] name[1143,1150] :[1150,1151] string[1152,1170|1153,1169]="11/01/2017 13:37" }[1170,1171] ,[1171,1172] {[1179,1180] name[1180,1187] :[1187,1188] string[1189,1195|1190,1194]="test" ,[1195,1196] name[1197,1208] :[1208,1209] string[1210,1217|1211,1216]="Email" ,[1217,1218] name[1219,1225] :[1225,1226] string[1227,1236|1228,1235]="Unknown" ,[1236,1237] name[1238,1245] :[1245,1246] string[1247,1265|1248,1264]="11/01/2017 13:37" }[1265,1266] ,[1266,1267] ][1272,1273] ,[1273,1274] }[1277,1278] )[1278,1279] ;[1279,1280] }[1281,1282] )[1282,1283] ;[1283,1284] end=1285
```

## parses: tree

```
Program[0,1285] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,274]
    declaration: ArrowFunctionExpression[15,274]
      params: Identifier[15,20] name="store"
      body: BlockStatement[24,274]
        body: ReturnStatement[28,272]
          argument: CallExpression[35,272]
            callee: MemberExpression[35,65]
              object: CallExpression[35,60]
                callee: Identifier[35,42] name="callApi"
                arguments[0]: Identifier[43,51] name="endpoint"
                arguments[1]: Identifier[53,59] name="schema"
              property: Identifier[61,65] name="then"
            arguments[0]: ArrowFunctionExpression[71,148] expression
              params: Identifier[71,79] name="response"
              body: CallExpression[83,148]
                callee: Identifier[83,87] name="next"
                arguments: CallExpression[88,147]
                  callee: Identifier[88,98] name="actionWith"
                  arguments: ObjectExpression[99,146]
                    properties[0]: Property[107,115] shorthand kind="init"
                      key: Identifier[107,115] name="response"
                      value: Identifier[107,115] name="response"
                    properties[1]: Property[123,140] kind="init"
                      key: Identifier[123,127] name="type"
                      value: Identifier[129,140] name="successType"
            arguments[1]: ArrowFunctionExpression[154,268] expression
              params: Identifier[154,159] name="error"
              body: CallExpression[163,268]
                callee: Identifier[163,167] name="next"
                arguments: CallExpression[168,267]
                  callee: Identifier[168,178] name="actionWith"
                  arguments: ObjectExpression[179,266]
                    properties[0]: Property[187,204] kind="init"
                      key: Identifier[187,191] name="type"
                      value: Identifier[193,204] name="failureType"
                    properties[1]: Property[212,260] kind="init"
                      key: Identifier[212,217] name="error"
                      value: LogicalExpression[219,260] operator="||"
                        left: MemberExpression[219,232]
                          object: Identifier[219,224] name="error"
                          property: Identifier[225,232] name="message"
                        right: Literal[236,260] value="Something bad happened" raw="'Something bad happened'"
  body[1]: ExpressionStatement[276,1284]
    expression: CallExpression[276,1283]
      callee: Identifier[276,278] name="it"
      arguments[0]: Literal[279,325] value="should group messages with same created time" raw="'should group messages with same created time'"
      arguments[1]: ArrowFunctionExpression[327,1282]
        body: BlockStatement[333,1282]
          body: ExpressionStatement[337,1280]
            expression: CallExpression[337,1279]
              callee: MemberExpression[337,392]
                object: CallExpression[337,384]
                  callee: Identifier[337,343] name="expect"
                  arguments: CallExpression[349,379]
                    callee: MemberExpression[349,377]
                      object: CallExpression[349,372]
                        callee: Identifier[349,362] name="groupMessages"
                        arguments: Identifier[363,371] name="messages"
                      property: Identifier[373,377] name="toJS"
                property: Identifier[385,392] name="toEqual"
              arguments: ObjectExpression[393,1278]
                properties[0]: Property[399,614] kind="init"
                  key: Literal[399,417] value="11/01/2017 13:36" raw="'11/01/2017 13:36'"
                  value: ArrayExpression[419,614]
                    elements[0]: ObjectExpression[427,512]
                      properties[0]: Property[428,443] kind="init"
                        key: Identifier[428,435] name="message"
                        value: Literal[437,443] value="test" raw="'test'"
                      properties[1]: Property[445,463] kind="init"
                        key: Identifier[445,456] name="messageType"
                        value: Literal[458,463] value="SMS" raw="'SMS'"
                      properties[2]: Property[465,482] kind="init"
                        key: Identifier[465,471] name="status"
                        value: Literal[473,482] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[484,511] kind="init"
                        key: Identifier[484,491] name="created"
                        value: Literal[493,511] value="11/01/2017 13:36" raw="'11/01/2017 13:36'"
                    elements[1]: ObjectExpression[520,607]
                      properties[0]: Property[521,536] kind="init"
                        key: Identifier[521,528] name="message"
                        value: Literal[530,536] value="test" raw="'test'"
                      properties[1]: Property[538,558] kind="init"
                        key: Identifier[538,549] name="messageType"
                        value: Literal[551,558] value="Email" raw="'Email'"
                      properties[2]: Property[560,577] kind="init"
                        key: Identifier[560,566] name="status"
                        value: Literal[568,577] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[579,606] kind="init"
                        key: Identifier[579,586] name="created"
                        value: Literal[588,606] value="11/01/2017 13:36" raw="'11/01/2017 13:36'"
                properties[1]: Property[620,831] kind="init"
                  key: Literal[620,638] value="09/01/2017 17:25" raw="'09/01/2017 17:25'"
                  value: ArrayExpression[640,831]
                    elements[0]: ObjectExpression[648,731]
                      properties[0]: Property[649,662] kind="init"
                        key: Identifier[649,656] name="message"
                        value: Literal[658,662] value="te" raw="'te'"
                      properties[1]: Property[664,682] kind="init"
                        key: Identifier[664,675] name="messageType"
                        value: Literal[677,682] value="SMS" raw="'SMS'"
                      properties[2]: Property[684,701] kind="init"
                        key: Identifier[684,690] name="status"
                        value: Literal[692,701] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[703,730] kind="init"
                        key: Identifier[703,710] name="created"
                        value: Literal[712,730] value="09/01/2017 17:25" raw="'09/01/2017 17:25'"
                    elements[1]: ObjectExpression[739,824]
                      properties[0]: Property[740,753] kind="init"
                        key: Identifier[740,747] name="message"
                        value: Literal[749,753] value="te" raw="'te'"
                      properties[1]: Property[755,775] kind="init"
                        key: Identifier[755,766] name="messageType"
                        value: Literal[768,775] value="Email" raw="'Email'"
                      properties[2]: Property[777,794] kind="init"
                        key: Identifier[777,783] name="status"
                        value: Literal[785,794] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[796,823] kind="init"
                        key: Identifier[796,803] name="created"
                        value: Literal[805,823] value="09/01/2017 17:25" raw="'09/01/2017 17:25'"
                properties[2]: Property[837,1052] kind="init"
                  key: Literal[837,855] value="11/01/2017 13:33" raw="'11/01/2017 13:33'"
                  value: ArrayExpression[857,1052]
                    elements[0]: ObjectExpression[865,950]
                      properties[0]: Property[866,881] kind="init"
                        key: Identifier[866,873] name="message"
                        value: Literal[875,881] value="test" raw="'test'"
                      properties[1]: Property[883,901] kind="init"
                        key: Identifier[883,894] name="messageType"
                        value: Literal[896,901] value="SMS" raw="'SMS'"
                      properties[2]: Property[903,920] kind="init"
                        key: Identifier[903,909] name="status"
                        value: Literal[911,920] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[922,949] kind="init"
                        key: Identifier[922,929] name="created"
                        value: Literal[931,949] value="11/01/2017 13:33" raw="'11/01/2017 13:33'"
                    elements[1]: ObjectExpression[958,1045]
                      properties[0]: Property[959,974] kind="init"
                        key: Identifier[959,966] name="message"
                        value: Literal[968,974] value="test" raw="'test'"
                      properties[1]: Property[976,996] kind="init"
                        key: Identifier[976,987] name="messageType"
                        value: Literal[989,996] value="Email" raw="'Email'"
                      properties[2]: Property[998,1015] kind="init"
                        key: Identifier[998,1004] name="status"
                        value: Literal[1006,1015] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[1017,1044] kind="init"
                        key: Identifier[1017,1024] name="created"
                        value: Literal[1026,1044] value="11/01/2017 13:33" raw="'11/01/2017 13:33'"
                properties[3]: Property[1058,1273] kind="init"
                  key: Literal[1058,1076] value="11/01/2017 13:37" raw="'11/01/2017 13:37'"
                  value: ArrayExpression[1078,1273]
                    elements[0]: ObjectExpression[1086,1171]
                      properties[0]: Property[1087,1102] kind="init"
                        key: Identifier[1087,1094] name="message"
                        value: Literal[1096,1102] value="test" raw="'test'"
                      properties[1]: Property[1104,1122] kind="init"
                        key: Identifier[1104,1115] name="messageType"
                        value: Literal[1117,1122] value="SMS" raw="'SMS'"
                      properties[2]: Property[1124,1141] kind="init"
                        key: Identifier[1124,1130] name="status"
                        value: Literal[1132,1141] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[1143,1170] kind="init"
                        key: Identifier[1143,1150] name="created"
                        value: Literal[1152,1170] value="11/01/2017 13:37" raw="'11/01/2017 13:37'"
                    elements[1]: ObjectExpression[1179,1266]
                      properties[0]: Property[1180,1195] kind="init"
                        key: Identifier[1180,1187] name="message"
                        value: Literal[1189,1195] value="test" raw="'test'"
                      properties[1]: Property[1197,1217] kind="init"
                        key: Identifier[1197,1208] name="messageType"
                        value: Literal[1210,1217] value="Email" raw="'Email'"
                      properties[2]: Property[1219,1236] kind="init"
                        key: Identifier[1219,1225] name="status"
                        value: Literal[1227,1236] value="Unknown" raw="'Unknown'"
                      properties[3]: Property[1238,1265] kind="init"
                        key: Identifier[1238,1245] name="created"
                        value: Literal[1247,1265] value="11/01/2017 13:37" raw="'11/01/2017 13:37'"
```

## prints {"mode":"beautify"}: code

```
export default store => callApi(endpoint, schema).then(
  response => next(actionWith({ response: response, type: successType })),
  error => next(
    actionWith(
      { type: failureType, error: error.message || "Something bad happened" }
    )
  )
);
it(
  "should group messages with same created time",
  () => {
    expect(groupMessages(messages).toJS()).toEqual(
      {
        "11/01/2017 13:36": [
          {
            message: "test",
            messageType: "SMS",
            status: "Unknown",
            created: "11/01/2017 13:36"
          },
          {
            message: "test",
            messageType: "Email",
            status: "Unknown",
            created: "11/01/2017 13:36"
          }
        ],
        "09/01/2017 17:25": [
          {
            message: "te",
            messageType: "SMS",
            status: "Unknown",
            created: "09/01/2017 17:25"
          },
          {
            message: "te",
            messageType: "Email",
            status: "Unknown",
            created: "09/01/2017 17:25"
          }
        ],
        "11/01/2017 13:33": [
          {
            message: "test",
            messageType: "SMS",
            status: "Unknown",
            created: "11/01/2017 13:33"
          },
          {
            message: "test",
            messageType: "Email",
            status: "Unknown",
            created: "11/01/2017 13:33"
          }
        ],
        "11/01/2017 13:37": [
          {
            message: "test",
            messageType: "SMS",
            status: "Unknown",
            created: "11/01/2017 13:37"
          },
          {
            message: "test",
            messageType: "Email",
            status: "Unknown",
            created: "11/01/2017 13:37"
          }
        ]
      }
    );
  }
);
```

## prints {"mode":"minify"}: code

```
export default store=>callApi(endpoint,schema).then(response=>next(actionWith({response:response,type:successType})),error=>next(actionWith({type:failureType,error:error.message||"Something bad happened"})));it("should group messages with same created time",()=>{expect(groupMessages(messages).toJS()).toEqual({"11/01/2017 13:36":[{message:"test",messageType:"SMS",status:"Unknown",created:"11/01/2017 13:36"},{message:"test",messageType:"Email",status:"Unknown",created:"11/01/2017 13:36"}],"09/01/2017 17:25":[{message:"te",messageType:"SMS",status:"Unknown",created:"09/01/2017 17:25"},{message:"te",messageType:"Email",status:"Unknown",created:"09/01/2017 17:25"}],"11/01/2017 13:33":[{message:"test",messageType:"SMS",status:"Unknown",created:"11/01/2017 13:33"},{message:"test",messageType:"Email",status:"Unknown",created:"11/01/2017 13:33"}],"11/01/2017 13:37":[{message:"test",messageType:"SMS",status:"Unknown",created:"11/01/2017 13:37"},{message:"test",messageType:"Email",status:"Unknown",created:"11/01/2017 13:37"}]})});
```

## prints {"mode":"copy"}: code

```
export default store => {
  return callApi(endpoint, schema).then(
    response => next(actionWith({
      response,
      type: successType
    })),
    error => next(actionWith({
      type: failureType,
      error: error.message || 'Something bad happened'
    }))
  )
}

it('should group messages with same created time', () => {
  expect(
    groupMessages(messages).toJS(),
  ).toEqual({
    '11/01/2017 13:36': [
      {message: 'test', messageType: 'SMS', status: 'Unknown', created: '11/01/2017 13:36'},
      {message: 'test', messageType: 'Email', status: 'Unknown', created: '11/01/2017 13:36'},
    ],
    '09/01/2017 17:25': [
      {message: 'te', messageType: 'SMS', status: 'Unknown', created: '09/01/2017 17:25'},
      {message: 'te', messageType: 'Email', status: 'Unknown', created: '09/01/2017 17:25'},
    ],
    '11/01/2017 13:33': [
      {message: 'test', messageType: 'SMS', status: 'Unknown', created: '11/01/2017 13:33'},
      {message: 'test', messageType: 'Email', status: 'Unknown', created: '11/01/2017 13:33'},
    ],
    '11/01/2017 13:37': [
      {message: 'test', messageType: 'SMS', status: 'Unknown', created: '11/01/2017 13:37'},
      {message: 'test', messageType: 'Email', status: 'Unknown', created: '11/01/2017 13:37'},
    ],
  });
});

```
