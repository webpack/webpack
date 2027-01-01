## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,17] )[17,18] {[19,20] return[21,27] name[28,33] ;[33,34] }[35,36] var[37,40] name[41,46] =[47,48] num[49,50] ;[50,51] var[52,55] name[56,61] =[62,63] num[64,65] ;[65,66] function[67,75] name[76,82] ([82,83] )[83,84] {[85,86] name[87,92] ++/--[92,94] ;[94,95] return[96,102] name[103,108] ;[108,109] }[110,111] name[112,119] .[119,120] name[120,123] ([123,124] string[124,131|125,130]="known" ,[131,132] name[133,135] ([135,136] name[136,141] )[141,142] ,[142,143] name[144,146] ([146,147] name[147,152] ,[152,153] num[154,155] )[155,156] )[156,157] ;[157,158] name[159,166] .[166,167] name[167,170] ([170,171] string[171,178|172,177]="extra" ,[178,179] name[180,182] ([182,183] name[183,188] ,[188,189] name[190,196] ([196,197] )[197,198] )[198,199] ,[199,200] name[201,206] )[206,207] ;[207,208] name[209,216] .[216,217] name[217,220] ([220,221] string[221,236|222,235]="literal extra" ,[236,237] name[238,240] ([240,241] num[241,242] ,[242,243] name[244,250] ([250,251] )[251,252] )[252,253] ,[253,254] name[255,260] )[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] string[275,284|276,283]="unknown" ,[284,285] name[286,288] ([288,289] name[289,295] ([295,296] )[296,297] )[297,298] ,[298,299] name[300,305] )[305,306] ;[306,307] name[308,315] .[315,316] name[316,319] ([319,320] string[320,326|321,325]="none" ,[326,327] name[328,330] ([330,331] )[331,332] )[332,333] ;[333,334] name[335,342] .[342,343] name[343,346] ([346,347] string[347,355|348,354]="nested" ,[355,356] name[357,359] ([359,360] name[360,362] ([362,363] name[363,365] ([365,366] name[366,368] ([368,369] name[369,371] ([371,372] name[372,374] ([374,375] name[375,377] ([377,378] name[378,380] ([380,381] name[381,383] ([383,384] name[384,386] ([386,387] name[387,389] ([389,390] name[390,392] ([392,393] name[393,395] ([395,396] name[396,398] ([398,399] name[399,401] ([401,402] name[402,404] ([404,405] name[405,407] ([407,408] name[408,410] ([410,411] name[411,413] ([413,414] name[414,416] ([416,417] name[417,419] ([419,420] name[420,422] ([422,423] name[423,425] ([425,426] name[426,428] ([428,429] name[429,431] ([431,432] name[432,434] ([434,435] name[435,437] ([437,438] name[438,440] ([440,441] name[441,443] ([443,444] name[444,446] ([446,447] name[447,452] )[452,453] )[453,454] )[454,455] )[455,456] )[456,457] )[457,458] )[458,459] )[459,460] )[460,461] )[461,462] )[462,463] )[463,464] )[464,465] )[465,466] )[466,467] )[467,468] )[468,469] )[469,470] )[470,471] )[471,472] )[472,473] )[473,474] )[474,475] )[475,476] )[476,477] )[477,478] )[478,479] )[479,480] )[480,481] )[481,482] )[482,483] ;[483,484] end=485
```

## parses: tree

```
Program[0,485] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,11] name="id"
    params: Identifier[12,17] name="value"
    body: BlockStatement[19,36]
      body: ReturnStatement[21,34]
        argument: Identifier[28,33] name="value"
  body[1]: VariableDeclaration[37,51] kind="var"
    declarations: VariableDeclarator[41,50]
      id: Identifier[41,46] name="fixed"
      init: Literal[49,50] value=2 raw="2"
  body[2]: VariableDeclaration[52,66] kind="var"
    declarations: VariableDeclarator[56,65]
      id: Identifier[56,61] name="calls"
      init: Literal[64,65] value=0 raw="0"
  body[3]: FunctionDeclaration[67,111]
    id: Identifier[76,82] name="effect"
    body: BlockStatement[85,111]
      body[0]: ExpressionStatement[87,95]
        expression: UpdateExpression[87,94] operator="++"
          argument: Identifier[87,92] name="calls"
      body[1]: ReturnStatement[96,109]
        argument: Identifier[103,108] name="calls"
  body[4]: ExpressionStatement[112,158]
    expression: CallExpression[112,157]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments[0]: Literal[124,131] value="known" raw="\"known\""
      arguments[1]: CallExpression[133,142]
        callee: Identifier[133,135] name="id"
        arguments: Identifier[136,141] name="fixed"
      arguments[2]: CallExpression[144,156]
        callee: Identifier[144,146] name="id"
        arguments[0]: Identifier[147,152] name="fixed"
        arguments[1]: Literal[154,155] value=1 raw="1"
  body[5]: ExpressionStatement[159,208]
    expression: CallExpression[159,207]
      callee: MemberExpression[159,170]
        object: Identifier[159,166] name="console"
        property: Identifier[167,170] name="log"
      arguments[0]: Literal[171,178] value="extra" raw="\"extra\""
      arguments[1]: CallExpression[180,199]
        callee: Identifier[180,182] name="id"
        arguments[0]: Identifier[183,188] name="fixed"
        arguments[1]: CallExpression[190,198]
          callee: Identifier[190,196] name="effect"
      arguments[2]: Identifier[201,206] name="calls"
  body[6]: ExpressionStatement[209,262]
    expression: CallExpression[209,261]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments[0]: Literal[221,236] value="literal extra" raw="\"literal extra\""
      arguments[1]: CallExpression[238,253]
        callee: Identifier[238,240] name="id"
        arguments[0]: Literal[241,242] value=2 raw="2"
        arguments[1]: CallExpression[244,252]
          callee: Identifier[244,250] name="effect"
      arguments[2]: Identifier[255,260] name="calls"
  body[7]: ExpressionStatement[263,307]
    expression: CallExpression[263,306]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments[0]: Literal[275,284] value="unknown" raw="\"unknown\""
      arguments[1]: CallExpression[286,298]
        callee: Identifier[286,288] name="id"
        arguments: CallExpression[289,297]
          callee: Identifier[289,295] name="effect"
      arguments[2]: Identifier[300,305] name="calls"
  body[8]: ExpressionStatement[308,334]
    expression: CallExpression[308,333]
      callee: MemberExpression[308,319]
        object: Identifier[308,315] name="console"
        property: Identifier[316,319] name="log"
      arguments[0]: Literal[320,326] value="none" raw="\"none\""
      arguments[1]: CallExpression[328,332]
        callee: Identifier[328,330] name="id"
  body[9]: ExpressionStatement[335,484]
    expression: CallExpression[335,483]
      callee: MemberExpression[335,346]
        object: Identifier[335,342] name="console"
        property: Identifier[343,346] name="log"
      arguments[0]: Literal[347,355] value="nested" raw="\"nested\""
      arguments[1]: CallExpression[357,482]
        callee: Identifier[357,359] name="id"
        arguments: CallExpression[360,481]
          callee: Identifier[360,362] name="id"
          arguments: CallExpression[363,480]
            callee: Identifier[363,365] name="id"
            arguments: CallExpression[366,479]
              callee: Identifier[366,368] name="id"
              arguments: CallExpression[369,478]
                callee: Identifier[369,371] name="id"
                arguments: CallExpression[372,477]
                  callee: Identifier[372,374] name="id"
                  arguments: CallExpression[375,476]
                    callee: Identifier[375,377] name="id"
                    arguments: CallExpression[378,475]
                      callee: Identifier[378,380] name="id"
                      arguments: CallExpression[381,474]
                        callee: Identifier[381,383] name="id"
                        arguments: CallExpression[384,473]
                          callee: Identifier[384,386] name="id"
                          arguments: CallExpression[387,472]
                            callee: Identifier[387,389] name="id"
                            arguments: CallExpression[390,471]
                              callee: Identifier[390,392] name="id"
                              arguments: CallExpression[393,470]
                                callee: Identifier[393,395] name="id"
                                arguments: CallExpression[396,469]
                                  callee: Identifier[396,398] name="id"
                                  arguments: CallExpression[399,468]
                                    callee: Identifier[399,401] name="id"
                                    arguments: CallExpression[402,467]
                                      callee: Identifier[402,404] name="id"
                                      arguments: CallExpression[405,466]
                                        callee: Identifier[405,407] name="id"
                                        arguments: CallExpression[408,465]
                                          callee: Identifier[408,410] name="id"
                                          arguments: CallExpression[411,464]
                                            callee: Identifier[411,413] name="id"
                                            arguments: CallExpression[414,463]
                                              callee: Identifier[414,416] name="id"
                                              arguments: CallExpression[417,462]
                                                callee: Identifier[417,419] name="id"
                                                arguments: CallExpression[420,461]
                                                  callee: Identifier[420,422] name="id"
                                                  arguments: CallExpression[423,460]
                                                    callee: Identifier[423,425] name="id"
                                                    arguments: CallExpression[426,459]
                                                      callee: Identifier[426,428] name="id"
                                                      arguments: CallExpression[429,458]
                                                        callee: Identifier[429,431] name="id"
                                                        arguments: CallExpression[432,457]
                                                          callee: Identifier[432,434] name="id"
                                                          arguments: CallExpression[435,456]
                                                            callee: Identifier[435,437] name="id"
                                                            arguments: CallExpression[438,455]
                                                              callee: Identifier[438,440] name="id"
                                                              arguments: CallExpression[441,454]
                                                                callee: Identifier[441,443] name="id"
                                                                arguments: CallExpression[444,453]
                                                                  callee: Identifier[444,446] name="id"
                                                                  arguments: Identifier[447,452] name="fixed"
```

## prints {"mode":"beautify"}: code

```
function id(value) {
  return value;
}
var fixed = 2;
var calls = 0;
function effect() {
  calls++;
  return calls;
}
console.log("known", id(fixed), id(fixed, 1));
console.log("extra", id(fixed, effect()), calls);
console.log("literal extra", id(2, effect()), calls);
console.log("unknown", id(effect()), calls);
console.log("none", id());
console.log(
  "nested",
  id(
    id(
      id(
        id(
          id(
            id(
              id(
                id(
                  id(
                    id(
                      id(
                        id(
                          id(
                            id(
                              id(
                                id(
                                  id(
                                    id(
                                      id(
                                        id(
                                          id(
                                            id(
                                              id(
                                                id(
                                                  id(id(id(id(id(id(fixed))))))
                                                )
                                              )
                                            )
                                          )
                                        )
                                      )
                                    )
                                  )
                                )
                              )
                            )
                          )
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  )
);
```

## prints {"mode":"minify"}: code

```
function id(value){return value}var fixed=2;var calls=0;function effect(){calls++;return calls}console.log("known",id(fixed),id(fixed,1));console.log("extra",id(fixed,effect()),calls);console.log("literal extra",id(2,effect()),calls);console.log("unknown",id(effect()),calls);console.log("none",id());console.log("nested",id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(fixed)))))))))))))))))))))))))))))));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function id(value){return value}var fixed=2,calls=0;function effect(){return calls++,calls}console.log("known",id(fixed),id(fixed,1)),console.log("extra",id(fixed,effect()),calls),console.log("literal extra",id(2,effect()),calls),console.log("unknown",id(effect()),calls),console.log("none",id()),console.log("nested",id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(fixed)))))))))))))))))))))))))))))));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function id(value){return value}var calls=0;function effect(){return calls++,calls}console.log("known",2,2),console.log("extra",id(2,effect()),calls),console.log("literal extra",id(2,effect()),calls),console.log("unknown",effect(),calls),console.log("none",void 0),console.log("nested",2);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
function t(t){return t}var n=0;function r(){return n++,n}console.log("known",2,2),console.log("extra",t(2,r()),n),console.log("literal extra",t(2,r()),n),console.log("unknown",r(),n),console.log("none",void 0),console.log("nested",2);
```

## prints {"mode":"copy"}: code

```
function id(value) { return value; }
var fixed = 2;
var calls = 0;
function effect() { calls++; return calls; }
console.log("known", id(fixed), id(fixed, 1));
console.log("extra", id(fixed, effect()), calls);
console.log("literal extra", id(2, effect()), calls);
console.log("unknown", id(effect()), calls);
console.log("none", id());
console.log("nested", id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(fixed)))))))))))))))))))))))))))))));

```
