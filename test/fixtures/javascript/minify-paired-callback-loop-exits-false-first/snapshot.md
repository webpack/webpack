## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] {[19,20] name[25,29] :[29,30] function[31,39] ([40,41] name[41,44] ,[44,45] name[46,54] ,[54,55] name[56,60] )[60,61] {[62,63] var[72,75] name[76,81] ,[81,82] name[95,96] =[97,98] num[99,100] ,[100,101] name[114,120] =[121,122] name[123,126] .[126,127] name[127,133] ,[133,134] name[147,154] =[155,156] name[157,168] ([168,169] name[169,172] )[172,173] ;[173,174] if[184,186] ([187,188] name[188,192] )[192,193] {[194,195] if[208,210] ([211,212] name[212,219] )[219,220] {[221,222] for[239,242] ([243,244] ;[244,245] name[246,247] </>/<=/>=[248,249] name[250,256] ;[256,257] name[258,259] ++/--[259,261] )[261,262] {[263,264] name[285,290] =[291,292] name[293,301] .[301,302] name[302,307] ([307,308] name[308,311] [[311,312] name[312,313] ][313,314] ,[314,315] name[316,320] )[320,321] ;[321,322] if[344,346] ([347,348] false[348,353] ==/!=/===/!==[354,357] name[358,363] )[363,364] {[365,366] break[391,396] ;[396,397] }[418,419] }[436,437] }[450,451] else[452,456] {[457,458] for[475,478] ([479,480] name[480,481] in[482,484] name[485,488] )[488,489] {[490,491] name[512,517] =[518,519] name[520,528] .[528,529] name[529,534] ([534,535] name[535,538] [[538,539] name[539,540] ][540,541] ,[541,542] name[543,547] )[547,548] ;[548,549] if[571,573] ([574,575] false[575,580] ==/!=/===/!==[581,584] name[585,590] )[590,591] {[592,593] break[618,623] ;[623,624] }[645,646] }[663,664] }[677,678] }[688,689] else[690,694] {[695,696] if[709,711] ([712,713] name[713,720] )[720,721] {[722,723] for[740,743] ([744,745] ;[745,746] name[747,748] </>/<=/>=[749,750] name[751,757] ;[757,758] name[759,760] ++/--[760,762] )[762,763] {[764,765] name[786,791] =[792,793] name[794,802] .[802,803] name[803,807] ([807,808] name[808,811] [[811,812] name[812,813] ][813,814] ,[814,815] name[816,817] ,[817,818] name[819,822] [[822,823] name[823,824] ][824,825] )[825,826] ;[826,827] if[849,851] ([852,853] false[853,858] ==/!=/===/!==[859,862] name[863,868] )[868,869] {[870,871] break[896,901] ;[901,902] }[923,924] }[941,942] }[955,956] else[957,961] {[962,963] for[980,983] ([984,985] name[985,986] in[987,989] name[990,993] )[993,994] {[995,996] name[1017,1022] =[1023,1024] name[1025,1033] .[1033,1034] name[1034,1038] ([1038,1039] name[1039,1042] [[1042,1043] name[1043,1044] ][1044,1045] ,[1045,1046] name[1047,1048] ,[1048,1049] name[1050,1053] [[1053,1054] name[1054,1055] ][1055,1056] )[1056,1057] ;[1057,1058] if[1080,1082] ([1083,1084] false[1084,1089] ==/!=/===/!==[1090,1093] name[1094,1099] )[1099,1100] {[1101,1102] break[1127,1132] ;[1132,1133] }[1154,1155] }[1172,1173] }[1186,1187] }[1196,1197] return[1207,1213] name[1214,1217] ;[1217,1218] }[1223,1224] ,[1224,1225] }[1226,1227] ;[1227,1228] end=1229
```

## parses: tree

```
Program[0,1229] sourceType="module"
  body: ExportNamedDeclaration[0,1228]
    declaration: VariableDeclaration[7,1228] kind="const"
      declarations: VariableDeclarator[13,1227]
        id: Identifier[13,16] name="obj"
        init: ObjectExpression[19,1227]
          properties: Property[25,1224] kind="init"
            key: Identifier[25,29] name="each"
            value: FunctionExpression[31,1224]
              params[0]: Identifier[41,44] name="obj"
              params[1]: Identifier[46,54] name="callback"
              params[2]: Identifier[56,60] name="args"
              body: BlockStatement[62,1224]
                body[0]: VariableDeclaration[72,174] kind="var"
                  declarations[0]: VariableDeclarator[76,81]
                    id: Identifier[76,81] name="value"
                  declarations[1]: VariableDeclarator[95,100]
                    id: Identifier[95,96] name="i"
                    init: Literal[99,100] value=0 raw="0"
                  declarations[2]: VariableDeclarator[114,133]
                    id: Identifier[114,120] name="length"
                    init: MemberExpression[123,133]
                      object: Identifier[123,126] name="obj"
                      property: Identifier[127,133] name="length"
                  declarations[3]: VariableDeclarator[147,173]
                    id: Identifier[147,154] name="isArray"
                    init: CallExpression[157,173]
                      callee: Identifier[157,168] name="isArraylike"
                      arguments: Identifier[169,172] name="obj"
                body[1]: IfStatement[184,1197]
                  test: Identifier[188,192] name="args"
                  consequent: BlockStatement[194,689]
                    body: IfStatement[208,678]
                      test: Identifier[212,219] name="isArray"
                      consequent: BlockStatement[221,451]
                        body: ForStatement[239,437]
                          test: BinaryExpression[246,256] operator="<"
                            left: Identifier[246,247] name="i"
                            right: Identifier[250,256] name="length"
                          update: UpdateExpression[258,261] operator="++"
                            argument: Identifier[258,259] name="i"
                          body: BlockStatement[263,437]
                            body[0]: ExpressionStatement[285,322]
                              expression: AssignmentExpression[285,321] operator="="
                                left: Identifier[285,290] name="value"
                                right: CallExpression[293,321]
                                  callee: MemberExpression[293,307]
                                    object: Identifier[293,301] name="callback"
                                    property: Identifier[302,307] name="apply"
                                  arguments[0]: MemberExpression[308,314] computed
                                    object: Identifier[308,311] name="obj"
                                    property: Identifier[312,313] name="i"
                                  arguments[1]: Identifier[316,320] name="args"
                            body[1]: IfStatement[344,419]
                              test: BinaryExpression[348,363] operator="==="
                                left: Literal[348,353] value=false raw="false"
                                right: Identifier[358,363] name="value"
                              consequent: BlockStatement[365,419]
                                body: BreakStatement[391,397]
                      alternate: BlockStatement[457,678]
                        body: ForInStatement[475,664]
                          left: Identifier[480,481] name="i"
                          right: Identifier[485,488] name="obj"
                          body: BlockStatement[490,664]
                            body[0]: ExpressionStatement[512,549]
                              expression: AssignmentExpression[512,548] operator="="
                                left: Identifier[512,517] name="value"
                                right: CallExpression[520,548]
                                  callee: MemberExpression[520,534]
                                    object: Identifier[520,528] name="callback"
                                    property: Identifier[529,534] name="apply"
                                  arguments[0]: MemberExpression[535,541] computed
                                    object: Identifier[535,538] name="obj"
                                    property: Identifier[539,540] name="i"
                                  arguments[1]: Identifier[543,547] name="args"
                            body[1]: IfStatement[571,646]
                              test: BinaryExpression[575,590] operator="==="
                                left: Literal[575,580] value=false raw="false"
                                right: Identifier[585,590] name="value"
                              consequent: BlockStatement[592,646]
                                body: BreakStatement[618,624]
                  alternate: BlockStatement[695,1197]
                    body: IfStatement[709,1187]
                      test: Identifier[713,720] name="isArray"
                      consequent: BlockStatement[722,956]
                        body: ForStatement[740,942]
                          test: BinaryExpression[747,757] operator="<"
                            left: Identifier[747,748] name="i"
                            right: Identifier[751,757] name="length"
                          update: UpdateExpression[759,762] operator="++"
                            argument: Identifier[759,760] name="i"
                          body: BlockStatement[764,942]
                            body[0]: ExpressionStatement[786,827]
                              expression: AssignmentExpression[786,826] operator="="
                                left: Identifier[786,791] name="value"
                                right: CallExpression[794,826]
                                  callee: MemberExpression[794,807]
                                    object: Identifier[794,802] name="callback"
                                    property: Identifier[803,807] name="call"
                                  arguments[0]: MemberExpression[808,814] computed
                                    object: Identifier[808,811] name="obj"
                                    property: Identifier[812,813] name="i"
                                  arguments[1]: Identifier[816,817] name="i"
                                  arguments[2]: MemberExpression[819,825] computed
                                    object: Identifier[819,822] name="obj"
                                    property: Identifier[823,824] name="i"
                            body[1]: IfStatement[849,924]
                              test: BinaryExpression[853,868] operator="==="
                                left: Literal[853,858] value=false raw="false"
                                right: Identifier[863,868] name="value"
                              consequent: BlockStatement[870,924]
                                body: BreakStatement[896,902]
                      alternate: BlockStatement[962,1187]
                        body: ForInStatement[980,1173]
                          left: Identifier[985,986] name="i"
                          right: Identifier[990,993] name="obj"
                          body: BlockStatement[995,1173]
                            body[0]: ExpressionStatement[1017,1058]
                              expression: AssignmentExpression[1017,1057] operator="="
                                left: Identifier[1017,1022] name="value"
                                right: CallExpression[1025,1057]
                                  callee: MemberExpression[1025,1038]
                                    object: Identifier[1025,1033] name="callback"
                                    property: Identifier[1034,1038] name="call"
                                  arguments[0]: MemberExpression[1039,1045] computed
                                    object: Identifier[1039,1042] name="obj"
                                    property: Identifier[1043,1044] name="i"
                                  arguments[1]: Identifier[1047,1048] name="i"
                                  arguments[2]: MemberExpression[1050,1056] computed
                                    object: Identifier[1050,1053] name="obj"
                                    property: Identifier[1054,1055] name="i"
                            body[1]: IfStatement[1080,1155]
                              test: BinaryExpression[1084,1099] operator="==="
                                left: Literal[1084,1089] value=false raw="false"
                                right: Identifier[1094,1099] name="value"
                              consequent: BlockStatement[1101,1155]
                                body: BreakStatement[1127,1133]
                body[2]: ReturnStatement[1207,1218]
                  argument: Identifier[1214,1217] name="obj"
```

## prints {"mode":"beautify"}: code

```
export const obj = {
  each: function (obj, callback, args) {
    var value, i = 0, length = obj.length, isArray = isArraylike(obj);

    if (args) {
      if (isArray) {
        for (;i < length; i++) {
          value = callback.apply(obj[i], args);

          if (false === value) {
            break;
          }
        }
      } else {
        for (i in obj) {
          value = callback.apply(obj[i], args);

          if (false === value) {
            break;
          }
        }
      }
    } else {
      if (isArray) {
        for (;i < length; i++) {
          value = callback.call(obj[i], i, obj[i]);

          if (false === value) {
            break;
          }
        }
      } else {
        for (i in obj) {
          value = callback.call(obj[i], i, obj[i]);

          if (false === value) {
            break;
          }
        }
      }
    }

    return obj;
  },
};
```

## prints {"mode":"minify"}: code

```
export const obj={each:function(obj,callback,args){var value,i=0,length=obj.length,isArray=isArraylike(obj);if(args){if(isArray){for(;i<length;i++){value=callback.apply(obj[i],args);if(false===value){break}}}else{for(i in obj){value=callback.apply(obj[i],args);if(false===value){break}}}}else{if(isArray){for(;i<length;i++){value=callback.call(obj[i],i,obj[i]);if(false===value){break}}}else{for(i in obj){value=callback.call(obj[i],i,obj[i]);if(false===value){break}}}}return obj}};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
export const obj={each:function(obj,callback,args){var i=0,length=obj.length,isArray=isArraylike(obj);if(args){if(isArray)for(;i<length&&!1!==callback.apply(obj[i],args);i++);else for(i in obj)if(!1===callback.apply(obj[i],args))break}else if(isArray)for(;i<length&&!1!==callback.call(obj[i],i,obj[i]);i++);else for(i in obj)if(!1===callback.call(obj[i],i,obj[i]))break;return obj}};
```

## prints {"mode":"copy"}: code

```
export const obj = {
    each: function (obj, callback, args) {
        var value,
            i = 0,
            length = obj.length,
            isArray = isArraylike(obj);

        if (args) {
            if (isArray) {
                for (; i < length; i++) {
                    value = callback.apply(obj[i], args);

                    if (false === value) {
                        break;
                    }
                }
            } else {
                for (i in obj) {
                    value = callback.apply(obj[i], args);

                    if (false === value) {
                        break;
                    }
                }
            }

        } else {
            if (isArray) {
                for (; i < length; i++) {
                    value = callback.call(obj[i], i, obj[i]);

                    if (false === value) {
                        break;
                    }
                }
            } else {
                for (i in obj) {
                    value = callback.call(obj[i], i, obj[i]);

                    if (false === value) {
                        break;
                    }
                }
            }
        }

        return obj;
    },
};

```
