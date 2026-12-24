## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] {[19,20] name[25,29] :[29,30] function[31,39] ([40,41] name[41,44] ,[44,45] name[46,54] ,[54,55] name[56,60] )[60,61] {[62,63] var[72,75] name[76,81] ,[81,82] name[95,96] =[97,98] num[99,100] ,[100,101] name[114,120] =[121,122] name[123,126] .[126,127] name[127,133] ,[133,134] name[147,154] =[155,156] name[157,168] ([168,169] name[169,172] )[172,173] ;[173,174] if[184,186] ([187,188] name[188,192] )[192,193] {[194,195] if[208,210] ([211,212] name[212,219] )[219,220] {[221,222] for[239,242] ([243,244] ;[244,245] name[246,247] </>/<=/>=[248,249] name[250,256] ;[256,257] name[258,259] ++/--[259,261] )[261,262] {[263,264] name[285,290] =[291,292] name[293,301] .[301,302] name[302,307] ([307,308] name[308,311] [[311,312] name[312,313] ][313,314] ,[314,315] name[316,320] )[320,321] ;[321,322] if[344,346] ([347,348] name[348,353] ==/!=/===/!==[354,357] false[358,363] )[363,364] {[365,366] break[391,396] ;[396,397] }[418,419] }[436,437] }[450,451] else[452,456] {[457,458] for[475,478] ([479,480] name[480,481] in[482,484] name[485,488] )[488,489] {[490,491] name[512,517] =[518,519] name[520,528] .[528,529] name[529,534] ([534,535] name[535,538] [[538,539] name[539,540] ][540,541] ,[541,542] name[543,547] )[547,548] ;[548,549] if[571,573] ([574,575] name[575,580] ==/!=/===/!==[581,584] false[585,590] )[590,591] {[592,593] break[618,623] ;[623,624] }[645,646] }[663,664] }[677,678] comment[692,748|694,748|692,694]// }[757,758] else[759,763] {[764,765] if[778,780] ([781,782] name[782,789] )[789,790] {[791,792] for[809,812] ([813,814] ;[814,815] name[816,817] </>/<=/>=[818,819] name[820,826] ;[826,827] name[828,829] ++/--[829,831] )[831,832] {[833,834] name[855,860] =[861,862] name[863,871] .[871,872] name[872,876] ([876,877] name[877,880] [[880,881] name[881,882] ][882,883] ,[883,884] name[885,886] ,[886,887] name[888,891] [[891,892] name[892,893] ][893,894] )[894,895] ;[895,896] if[918,920] ([921,922] name[922,927] ==/!=/===/!==[928,931] false[932,937] )[937,938] {[939,940] break[965,970] ;[970,971] }[992,993] }[1010,1011] }[1024,1025] else[1026,1030] {[1031,1032] for[1049,1052] ([1053,1054] name[1054,1055] in[1056,1058] name[1059,1062] )[1062,1063] {[1064,1065] name[1086,1091] =[1092,1093] name[1094,1102] .[1102,1103] name[1103,1107] ([1107,1108] name[1108,1111] [[1111,1112] name[1112,1113] ][1113,1114] ,[1114,1115] name[1116,1117] ,[1117,1118] name[1119,1122] [[1122,1123] name[1123,1124] ][1124,1125] )[1125,1126] ;[1126,1127] if[1149,1151] ([1152,1153] name[1153,1158] ==/!=/===/!==[1159,1162] false[1163,1168] )[1168,1169] {[1170,1171] break[1196,1201] ;[1201,1202] }[1223,1224] }[1241,1242] }[1255,1256] }[1265,1266] return[1276,1282] name[1283,1286] ;[1286,1287] }[1292,1293] ,[1293,1294] }[1295,1296] ;[1296,1297] end=1298
```

## parses: tree

```
Program[0,1298] sourceType="module"
  body: ExportNamedDeclaration[0,1297]
    declaration: VariableDeclaration[7,1297] kind="const"
      declarations: VariableDeclarator[13,1296]
        id: Identifier[13,16] name="obj"
        init: ObjectExpression[19,1296]
          properties: Property[25,1293] kind="init"
            key: Identifier[25,29] name="each"
            value: FunctionExpression[31,1293]
              params[0]: Identifier[41,44] name="obj"
              params[1]: Identifier[46,54] name="callback"
              params[2]: Identifier[56,60] name="args"
              body: BlockStatement[62,1293]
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
                body[1]: IfStatement[184,1266]
                  test: Identifier[188,192] name="args"
                  consequent: BlockStatement[194,758]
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
                                left: Identifier[348,353] name="value"
                                right: Literal[358,363] value=false raw="false"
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
                                left: Identifier[575,580] name="value"
                                right: Literal[585,590] value=false raw="false"
                              consequent: BlockStatement[592,646]
                                body: BreakStatement[618,624]
                  alternate: BlockStatement[764,1266]
                    body: IfStatement[778,1256]
                      test: Identifier[782,789] name="isArray"
                      consequent: BlockStatement[791,1025]
                        body: ForStatement[809,1011]
                          test: BinaryExpression[816,826] operator="<"
                            left: Identifier[816,817] name="i"
                            right: Identifier[820,826] name="length"
                          update: UpdateExpression[828,831] operator="++"
                            argument: Identifier[828,829] name="i"
                          body: BlockStatement[833,1011]
                            body[0]: ExpressionStatement[855,896]
                              expression: AssignmentExpression[855,895] operator="="
                                left: Identifier[855,860] name="value"
                                right: CallExpression[863,895]
                                  callee: MemberExpression[863,876]
                                    object: Identifier[863,871] name="callback"
                                    property: Identifier[872,876] name="call"
                                  arguments[0]: MemberExpression[877,883] computed
                                    object: Identifier[877,880] name="obj"
                                    property: Identifier[881,882] name="i"
                                  arguments[1]: Identifier[885,886] name="i"
                                  arguments[2]: MemberExpression[888,894] computed
                                    object: Identifier[888,891] name="obj"
                                    property: Identifier[892,893] name="i"
                            body[1]: IfStatement[918,993]
                              test: BinaryExpression[922,937] operator="==="
                                left: Identifier[922,927] name="value"
                                right: Literal[932,937] value=false raw="false"
                              consequent: BlockStatement[939,993]
                                body: BreakStatement[965,971]
                      alternate: BlockStatement[1031,1256]
                        body: ForInStatement[1049,1242]
                          left: Identifier[1054,1055] name="i"
                          right: Identifier[1059,1062] name="obj"
                          body: BlockStatement[1064,1242]
                            body[0]: ExpressionStatement[1086,1127]
                              expression: AssignmentExpression[1086,1126] operator="="
                                left: Identifier[1086,1091] name="value"
                                right: CallExpression[1094,1126]
                                  callee: MemberExpression[1094,1107]
                                    object: Identifier[1094,1102] name="callback"
                                    property: Identifier[1103,1107] name="call"
                                  arguments[0]: MemberExpression[1108,1114] computed
                                    object: Identifier[1108,1111] name="obj"
                                    property: Identifier[1112,1113] name="i"
                                  arguments[1]: Identifier[1116,1117] name="i"
                                  arguments[2]: MemberExpression[1119,1125] computed
                                    object: Identifier[1119,1122] name="obj"
                                    property: Identifier[1123,1124] name="i"
                            body[1]: IfStatement[1149,1224]
                              test: BinaryExpression[1153,1168] operator="==="
                                left: Identifier[1153,1158] name="value"
                                right: Literal[1163,1168] value=false raw="false"
                              consequent: BlockStatement[1170,1224]
                                body: BreakStatement[1196,1202]
                body[2]: ReturnStatement[1276,1287]
                  argument: Identifier[1283,1286] name="obj"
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

          if (value === false) {
            break;
          }
        }
      } else {
        for (i in obj) {
          value = callback.apply(obj[i], args);

          if (value === false) {
            break;
          }
        }
      }
    } else {
      if (isArray) {
        for (;i < length; i++) {
          value = callback.call(obj[i], i, obj[i]);

          if (value === false) {
            break;
          }
        }
      } else {
        for (i in obj) {
          value = callback.call(obj[i], i, obj[i]);

          if (value === false) {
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
export const obj={each:function(obj,callback,args){var value,i=0,length=obj.length,isArray=isArraylike(obj);if(args){if(isArray){for(;i<length;i++){value=callback.apply(obj[i],args);if(value===false){break}}}else{for(i in obj){value=callback.apply(obj[i],args);if(value===false){break}}}}else{if(isArray){for(;i<length;i++){value=callback.call(obj[i],i,obj[i]);if(value===false){break}}}else{for(i in obj){value=callback.call(obj[i],i,obj[i]);if(value===false){break}}}}return obj}};
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
export const obj={each:function(obj,callback,args){var i=0,length=obj.length,isArray=isArraylike(obj);if(args){if(isArray)for(;i<length&&!1!==callback.apply(obj[i],args);i++);else for(i in obj)if(!1===callback.apply(obj[i],args))break}else if(isArray)for(;i<length&&!1!==callback.call(obj[i],i,obj[i]);i++);else for(i in obj)if(!1===callback.call(obj[i],i,obj[i]))break;return obj}};
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false}: code

```
export const obj={each:function(obj,callback,args){var i=0,length=obj.length,isArray=isArraylike(obj);if(args){if(isArray)for(;i<length&&callback.apply(obj[i],args)!==!1;i++);else for(i in obj)if(callback.apply(obj[i],args)===!1)break}else if(isArray)for(;i<length&&callback.call(obj[i],i,obj[i])!==!1;i++);else for(i in obj)if(callback.call(obj[i],i,obj[i])===!1)break;return obj}};
```

## prints {"mode":"minify","compress":{"loops":false},"mangle":false}: code

```
export const obj={each:function(obj,callback,args){var i=0,length=obj.length,isArray=isArraylike(obj);if(args){if(isArray)for(;i<length&&!1!==callback.apply(obj[i],args);i++);else for(i in obj)if(!1===callback.apply(obj[i],args))break}else if(isArray)for(;i<length&&!1!==callback.call(obj[i],i,obj[i]);i++);else for(i in obj)if(!1===callback.call(obj[i],i,obj[i]))break;return obj}};
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
export const obj={each:function(a,l,e){var r=0,b=a.length,o=isArraylike(a);if(e){if(o)for(;r<b&&l.apply(a[r],e)!==!1;r++);else for(r in a)if(l.apply(a[r],e)===!1)break}else if(o)for(;r<b&&l.call(a[r],r,a[r])!==!1;r++);else for(r in a)if(l.call(a[r],r,a[r])===!1)break;return a}};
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

                    if (value === false) {
                        break;
                    }
                }
            } else {
                for (i in obj) {
                    value = callback.apply(obj[i], args);

                    if (value === false) {
                        break;
                    }
                }
            }

            // A special, fast, case for the most common use of each
        } else {
            if (isArray) {
                for (; i < length; i++) {
                    value = callback.call(obj[i], i, obj[i]);

                    if (value === false) {
                        break;
                    }
                }
            } else {
                for (i in obj) {
                    value = callback.call(obj[i], i, obj[i]);

                    if (value === false) {
                        break;
                    }
                }
            }
        }

        return obj;
    },
};

```
