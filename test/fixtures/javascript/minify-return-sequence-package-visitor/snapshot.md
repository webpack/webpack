## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] name[24,29] ,[29,30] name[31,34] ,[34,35] name[36,40] )[40,41] {[42,43] name[48,51] name[52,55] =[56,57] name[58,63] ;[63,64] if[70,72] ([73,74] name[74,81] .[81,82] name[82,95] ([95,96] name[96,104] )[104,105] &&[106,108] name[109,116] .[116,117] name[117,134] ([134,135] name[135,140] )[140,141] )[141,142] {[143,144] name[151,159] .[159,160] name[160,166] ([166,167] name[167,176] ([176,177] name[177,181] ,[181,182] name[183,186] ,[186,187] name[188,192] )[192,193] ,[193,194] name[195,207] ([207,208] name[208,213] )[213,214] )[214,215] ;[215,216] return[223,229] false[230,235] ;[235,236] }[241,242] if[248,250] ([251,252] name[252,257] &&[258,260] !/~[261,262] name[262,266] &&[267,269] typeof[270,276] name[277,282] ==/!=/===/!==[283,286] string[287,295|288,294]="object" )[295,296] {[297,298] if[305,307] ([308,309] name[309,316] .[316,317] name[317,325] ([325,326] name[326,329] ,[329,330] string[331,335|332,334]="{}" )[335,336] )[336,337] {[338,339] comment[348,393|350,393|348,350]// name[402,405] =[406,407] name[408,418] ?[419,420] name[421,424] :[425,426] name[427,430] .[430,431] name[431,436] ([436,437] num[437,438] ,[438,439] +/-[440,441] num[441,442] )[442,443] ;[443,444] comment[453,498|455,498|453,455]// name[507,512] =[513,514] name[515,538] ([538,539] name[539,544] ,[544,545] num[546,547] )[547,548] ;[548,549] }[556,557] else[558,562] if[563,565] ([566,567] ([576,577] name[577,584] .[584,585] name[585,592] ([592,593] name[593,598] )[598,599] &&[600,602] name[603,614] ([614,615] name[615,620] )[620,621] )[621,622] ||[623,625] ([634,635] ([635,636] name[636,643] .[643,644] name[644,654] ([654,655] name[655,660] )[660,661] ||[662,664] name[665,672] .[672,673] name[673,681] ([681,682] name[682,685] ,[685,686] string[687,691|688,690]="[]" )[691,692] )[692,693] &&[694,696] ([697,698] name[698,701] =[702,703] name[704,711] .[711,712] name[712,719] ([719,720] name[720,725] )[725,726] )[726,727] )[727,728] )[735,736] {[737,738] comment[747,792|749,792|747,749]// name[801,804] =[805,806] name[807,821] ([821,822] name[822,825] )[825,826] ;[826,827] name[837,840] .[840,841] name[841,848] ([848,849] function[849,857] name[858,862] ([862,863] name[863,865] ,[865,866] name[867,872] )[872,873] {[874,875] !/~[886,887] ([887,888] name[888,895] .[895,896] name[896,907] ([907,908] name[908,910] )[910,911] ||[912,914] name[915,917] ==/!=/===/!==[918,921] null[922,926] )[926,927] &&[928,930] name[943,951] .[951,952] name[952,958] ([958,959] comment[974,1019|976,1019|974,976]// name[1034,1041] ==/!=/===/!==[1042,1045] true[1046,1050] ?[1067,1068] name[1069,1078] ([1078,1079] [[1079,1080] name[1080,1083] ][1083,1084] ,[1084,1085] name[1086,1091] ,[1091,1092] name[1093,1097] )[1097,1098] :[1115,1116] name[1117,1124] ==/!=/===/!==[1125,1128] null[1129,1133] ?[1152,1153] name[1154,1157] :[1176,1177] name[1178,1181] +/-[1182,1183] string[1184,1188|1185,1187]="[]" ,[1188,1189] name[1204,1216] ([1216,1217] name[1217,1219] )[1219,1220] )[1233,1234] ;[1234,1235] }[1244,1245] )[1245,1246] ;[1246,1247] return[1256,1262] false[1263,1268] ;[1268,1269] }[1276,1277] }[1282,1283] if[1289,1291] ([1292,1293] name[1293,1304] ([1304,1305] name[1305,1310] )[1310,1311] )[1311,1312] {[1313,1314] return[1321,1327] true[1328,1332] ;[1332,1333] }[1338,1339] name[1345,1353] .[1353,1354] name[1354,1360] ([1360,1361] name[1361,1370] ([1370,1371] name[1371,1375] ,[1375,1376] name[1377,1380] ,[1380,1381] name[1382,1386] )[1386,1387] ,[1387,1388] name[1389,1401] ([1401,1402] name[1402,1407] )[1407,1408] )[1408,1409] ;[1409,1410] return[1416,1422] false[1423,1428] ;[1428,1429] }[1432,1433] end=1434
```

## parses: tree

```
Program[0,1434] sourceType="module"
  body: FunctionDeclaration[0,1433]
    id: Identifier[9,23] name="defaultVisitor"
    params[0]: Identifier[24,29] name="value"
    params[1]: Identifier[31,34] name="key"
    params[2]: Identifier[36,40] name="path"
    body: BlockStatement[42,1433]
      body[0]: VariableDeclaration[48,64] kind="let"
        declarations: VariableDeclarator[52,63]
          id: Identifier[52,55] name="arr"
          init: Identifier[58,63] name="value"
      body[1]: IfStatement[70,242]
        test: LogicalExpression[74,141] operator="&&"
          left: CallExpression[74,105]
            callee: MemberExpression[74,95]
              object: Identifier[74,81] name="utils$1"
              property: Identifier[82,95] name="isReactNative"
            arguments: Identifier[96,104] name="formData"
          right: CallExpression[109,141]
            callee: MemberExpression[109,134]
              object: Identifier[109,116] name="utils$1"
              property: Identifier[117,134] name="isReactNativeBlob"
            arguments: Identifier[135,140] name="value"
        consequent: BlockStatement[143,242]
          body[0]: ExpressionStatement[151,216]
            expression: CallExpression[151,215]
              callee: MemberExpression[151,166]
                object: Identifier[151,159] name="formData"
                property: Identifier[160,166] name="append"
              arguments[0]: CallExpression[167,193]
                callee: Identifier[167,176] name="renderKey"
                arguments[0]: Identifier[177,181] name="path"
                arguments[1]: Identifier[183,186] name="key"
                arguments[2]: Identifier[188,192] name="dots"
              arguments[1]: CallExpression[195,214]
                callee: Identifier[195,207] name="convertValue"
                arguments: Identifier[208,213] name="value"
          body[1]: ReturnStatement[223,236]
            argument: Literal[230,235] value=false raw="false"
      body[2]: IfStatement[248,1283]
        test: LogicalExpression[252,295] operator="&&"
          left: LogicalExpression[252,266] operator="&&"
            left: Identifier[252,257] name="value"
            right: UnaryExpression[261,266] prefix operator="!"
              argument: Identifier[262,266] name="path"
          right: BinaryExpression[270,295] operator="==="
            left: UnaryExpression[270,282] prefix operator="typeof"
              argument: Identifier[277,282] name="value"
            right: Literal[287,295] value="object" raw="'object'"
        consequent: BlockStatement[297,1283]
          body: IfStatement[305,1277]
            test: CallExpression[309,336]
              callee: MemberExpression[309,325]
                object: Identifier[309,316] name="utils$1"
                property: Identifier[317,325] name="endsWith"
              arguments[0]: Identifier[326,329] name="key"
              arguments[1]: Literal[331,335] value="{}" raw="'{}'"
            consequent: BlockStatement[338,557]
              body[0]: ExpressionStatement[402,444]
                expression: AssignmentExpression[402,443] operator="="
                  left: Identifier[402,405] name="key"
                  right: ConditionalExpression[408,443]
                    test: Identifier[408,418] name="metaTokens"
                    consequent: Identifier[421,424] name="key"
                    alternate: CallExpression[427,443]
                      callee: MemberExpression[427,436]
                        object: Identifier[427,430] name="key"
                        property: Identifier[431,436] name="slice"
                      arguments[0]: Literal[437,438] value=0 raw="0"
                      arguments[1]: UnaryExpression[440,442] prefix operator="-"
                        argument: Literal[441,442] value=2 raw="2"
              body[1]: ExpressionStatement[507,549]
                expression: AssignmentExpression[507,548] operator="="
                  left: Identifier[507,512] name="value"
                  right: CallExpression[515,548]
                    callee: Identifier[515,538] name="stringifyWithDepthLimit"
                    arguments[0]: Identifier[539,544] name="value"
                    arguments[1]: Literal[546,547] value=1 raw="1"
            alternate: IfStatement[563,1277]
              test: LogicalExpression[576,728] operator="||"
                left: LogicalExpression[577,621] operator="&&"
                  left: CallExpression[577,599]
                    callee: MemberExpression[577,592]
                      object: Identifier[577,584] name="utils$1"
                      property: Identifier[585,592] name="isArray"
                    arguments: Identifier[593,598] name="value"
                  right: CallExpression[603,621]
                    callee: Identifier[603,614] name="isFlatArray"
                    arguments: Identifier[615,620] name="value"
                right: LogicalExpression[635,727] operator="&&"
                  left: LogicalExpression[636,692] operator="||"
                    left: CallExpression[636,661]
                      callee: MemberExpression[636,654]
                        object: Identifier[636,643] name="utils$1"
                        property: Identifier[644,654] name="isFileList"
                      arguments: Identifier[655,660] name="value"
                    right: CallExpression[665,692]
                      callee: MemberExpression[665,681]
                        object: Identifier[665,672] name="utils$1"
                        property: Identifier[673,681] name="endsWith"
                      arguments[0]: Identifier[682,685] name="key"
                      arguments[1]: Literal[687,691] value="[]" raw="'[]'"
                  right: AssignmentExpression[698,726] operator="="
                    left: Identifier[698,701] name="arr"
                    right: CallExpression[704,726]
                      callee: MemberExpression[704,719]
                        object: Identifier[704,711] name="utils$1"
                        property: Identifier[712,719] name="toArray"
                      arguments: Identifier[720,725] name="value"
              consequent: BlockStatement[737,1277]
                body[0]: ExpressionStatement[801,827]
                  expression: AssignmentExpression[801,826] operator="="
                    left: Identifier[801,804] name="key"
                    right: CallExpression[807,826]
                      callee: Identifier[807,821] name="removeBrackets"
                      arguments: Identifier[822,825] name="key"
                body[1]: ExpressionStatement[837,1247]
                  expression: CallExpression[837,1246]
                    callee: MemberExpression[837,848]
                      object: Identifier[837,840] name="arr"
                      property: Identifier[841,848] name="forEach"
                    arguments: FunctionExpression[849,1245]
                      id: Identifier[858,862] name="each"
                      params[0]: Identifier[863,865] name="el"
                      params[1]: Identifier[867,872] name="index"
                      body: BlockStatement[874,1245]
                        body: ExpressionStatement[886,1235]
                          expression: LogicalExpression[886,1234] operator="&&"
                            left: UnaryExpression[886,927] prefix operator="!"
                              argument: LogicalExpression[888,926] operator="||"
                                left: CallExpression[888,911]
                                  callee: MemberExpression[888,907]
                                    object: Identifier[888,895] name="utils$1"
                                    property: Identifier[896,907] name="isUndefined"
                                  arguments: Identifier[908,910] name="el"
                                right: BinaryExpression[915,926] operator="==="
                                  left: Identifier[915,917] name="el"
                                  right: Literal[922,926] raw="null"
                            right: CallExpression[943,1234]
                              callee: MemberExpression[943,958]
                                object: Identifier[943,951] name="formData"
                                property: Identifier[952,958] name="append"
                              arguments[0]: ConditionalExpression[1034,1188]
                                test: BinaryExpression[1034,1050] operator="==="
                                  left: Identifier[1034,1041] name="indexes"
                                  right: Literal[1046,1050] value=true raw="true"
                                consequent: CallExpression[1069,1098]
                                  callee: Identifier[1069,1078] name="renderKey"
                                  arguments[0]: ArrayExpression[1079,1084]
                                    elements: Identifier[1080,1083] name="key"
                                  arguments[1]: Identifier[1086,1091] name="index"
                                  arguments[2]: Identifier[1093,1097] name="dots"
                                alternate: ConditionalExpression[1117,1188]
                                  test: BinaryExpression[1117,1133] operator="==="
                                    left: Identifier[1117,1124] name="indexes"
                                    right: Literal[1129,1133] raw="null"
                                  consequent: Identifier[1154,1157] name="key"
                                  alternate: BinaryExpression[1178,1188] operator="+"
                                    left: Identifier[1178,1181] name="key"
                                    right: Literal[1184,1188] value="[]" raw="'[]'"
                              arguments[1]: CallExpression[1204,1220]
                                callee: Identifier[1204,1216] name="convertValue"
                                arguments: Identifier[1217,1219] name="el"
                body[2]: ReturnStatement[1256,1269]
                  argument: Literal[1263,1268] value=false raw="false"
      body[3]: IfStatement[1289,1339]
        test: CallExpression[1293,1311]
          callee: Identifier[1293,1304] name="isVisitable"
          arguments: Identifier[1305,1310] name="value"
        consequent: BlockStatement[1313,1339]
          body: ReturnStatement[1321,1333]
            argument: Literal[1328,1332] value=true raw="true"
      body[4]: ExpressionStatement[1345,1410]
        expression: CallExpression[1345,1409]
          callee: MemberExpression[1345,1360]
            object: Identifier[1345,1353] name="formData"
            property: Identifier[1354,1360] name="append"
          arguments[0]: CallExpression[1361,1387]
            callee: Identifier[1361,1370] name="renderKey"
            arguments[0]: Identifier[1371,1375] name="path"
            arguments[1]: Identifier[1377,1380] name="key"
            arguments[2]: Identifier[1382,1386] name="dots"
          arguments[1]: CallExpression[1389,1408]
            callee: Identifier[1389,1401] name="convertValue"
            arguments: Identifier[1402,1407] name="value"
      body[5]: ReturnStatement[1416,1429]
        argument: Literal[1423,1428] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function defaultVisitor(value, key, path) {
  let arr = value;

  if (utils$1.isReactNative(formData) && utils$1.isReactNativeBlob(value)) {
    formData.append(renderKey(path, key, dots), convertValue(value));
    return false;
  }

  if (value && !path && typeof value === "object") {
    if (utils$1.endsWith(key, "{}")) {
      key = metaTokens ? key : key.slice(0, -2);
      value = stringifyWithDepthLimit(value, 1);
    } else if (
      utils$1.isArray(value) && isFlatArray(value) ||
        (utils$1.isFileList(value) || utils$1.endsWith(key, "[]")) &&
          (arr = utils$1.toArray(value))
    ) {
      key = removeBrackets(key);

      arr.forEach(function each(el, index) {
        !(utils$1.isUndefined(el) || el === null) &&
          formData.append(
            indexes === true ? renderKey([key], index, dots) : indexes ===
              null ? key : key + "[]",
            convertValue(el)
          );
      });
      return false;
    }
  }

  if (isVisitable(value)) {
    return true;
  }

  formData.append(renderKey(path, key, dots), convertValue(value));

  return false;
}
```

## prints {"mode":"minify"}: code

```
function defaultVisitor(value,key,path){let arr=value;if(utils$1.isReactNative(formData)&&utils$1.isReactNativeBlob(value)){formData.append(renderKey(path,key,dots),convertValue(value));return false}if(value&&!path&&typeof value==="object"){if(utils$1.endsWith(key,"{}")){key=metaTokens?key:key.slice(0,-2);value=stringifyWithDepthLimit(value,1)}else if(utils$1.isArray(value)&&isFlatArray(value)||(utils$1.isFileList(value)||utils$1.endsWith(key,"[]"))&&(arr=utils$1.toArray(value))){key=removeBrackets(key);arr.forEach(function each(el,index){!(utils$1.isUndefined(el)||el===null)&&formData.append(indexes===true?renderKey([key],index,dots):indexes===null?key:key+"[]",convertValue(el))});return false}}if(isVisitable(value)){return true}formData.append(renderKey(path,key,dots),convertValue(value));return false}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
function defaultVisitor(value,key,path){let arr=value;if(utils$1.isReactNative(formData)&&utils$1.isReactNativeBlob(value))return formData.append(renderKey(path,key,dots),convertValue(value)),!1;if(value&&!path&&"object"==typeof value)if(utils$1.endsWith(key,"{}"))key=metaTokens?key:key.slice(0,-2),value=stringifyWithDepthLimit(value,1);else if(utils$1.isArray(value)&&isFlatArray(value)||(utils$1.isFileList(value)||utils$1.endsWith(key,"[]"))&&(arr=utils$1.toArray(value)))return key=removeBrackets(key),arr.forEach(function(el,index){!utils$1.isUndefined(el)&&el!==null&&formData.append(indexes===!0?renderKey([key],index,dots):indexes===null?key:key+"[]",convertValue(el))}),!1;return isVisitable(value)?!0:(formData.append(renderKey(path,key,dots),convertValue(value)),!1)}
```

## prints {"mode":"copy"}: code

```
function defaultVisitor(value, key, path) {
    let arr = value;

    if (utils$1.isReactNative(formData) && utils$1.isReactNativeBlob(value)) {
      formData.append(renderKey(path, key, dots), convertValue(value));
      return false;
    }

    if (value && !path && typeof value === 'object') {
      if (utils$1.endsWith(key, '{}')) {
        // eslint-disable-next-line no-param-reassign
        key = metaTokens ? key : key.slice(0, -2);
        // eslint-disable-next-line no-param-reassign
        value = stringifyWithDepthLimit(value, 1);
      } else if (
        (utils$1.isArray(value) && isFlatArray(value)) ||
        ((utils$1.isFileList(value) || utils$1.endsWith(key, '[]')) && (arr = utils$1.toArray(value)))
      ) {
        // eslint-disable-next-line no-param-reassign
        key = removeBrackets(key);

        arr.forEach(function each(el, index) {
          !(utils$1.isUndefined(el) || el === null) &&
            formData.append(
              // eslint-disable-next-line no-nested-ternary
              indexes === true
                ? renderKey([key], index, dots)
                : indexes === null
                  ? key
                  : key + '[]',
              convertValue(el)
            );
        });
        return false;
      }
    }

    if (isVisitable(value)) {
      return true;
    }

    formData.append(renderKey(path, key, dots), convertValue(value));

    return false;
  }

```
