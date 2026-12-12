## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[17,23] name[24,55] ([55,56] )[56,57] comment[62,154|64,154|62,64]// comment[159,175|161,175|159,161]// .[180,181] name[181,193] ([193,194] name[194,210] )[210,211] ;[211,212] }[213,214] name[216,217] .[217,218] name[218,219] ([219,220] name[220,221] )[221,222] comment[225,309|227,307|225,227]/* .[312,313] name[313,314] ([314,315] )[315,316] name[318,319] .[319,320] name[320,321] ([321,322] name[325,326] )[327,328] comment[328,412|330,410|328,330]/* .[413,414] name[414,415] ([415,416] )[416,417] ;[417,418] name[420,421] .[421,422] name[422,423] ([423,424] name[427,428] )[429,430] comment[431,515|433,513|431,433]/* .[515,516] name[516,517] ([517,518] )[518,519] ;[519,520] name[522,531] comment[534,557|536,557|534,536]// .[560,561] name[561,572] ([572,573] this[573,577] .[577,578] name[578,583] .[583,584] name[584,587] )[587,588] .[591,592] name[592,599] ([599,600] )[600,601] comment[603,619|605,619|603,605]// name[620,627] ([627,628] )[628,629] .[632,633] name[633,637] ([637,638] ([638,639] )[639,640] =>[641,643] {[644,645] name[650,663] ([663,664] )[664,665] ;[665,666] }[669,670] )[670,671] ;[671,672] name[674,681] ([681,682] )[682,683] comment[684,700|686,700|684,686]// .[703,704] name[704,708] ([708,709] ([709,710] )[710,711] =>[712,714] {[715,716] name[721,734] ([734,735] )[735,736] ;[736,737] }[740,741] )[741,742] ;[742,743] const[745,750] name[751,762] =[763,764] this[765,769] .[769,770] name[770,794] .[794,795] name[795,803] ([803,804] )[804,805] .[805,806] name[806,818] comment[820,860|822,860|820,822]// .[863,864] name[864,869] ([869,870] this[870,874] .[874,875] name[875,896] )[896,897] ;[897,898] this[900,904] .[904,905] name[905,925] ([925,926] name[926,932] ,[932,933] name[934,939] ,[939,940] name[941,948] )[948,949] comment[950,995|952,995|950,952]// .[998,999] name[999,1003] ([1003,1004] ([1004,1005] )[1005,1006] =>[1007,1009] null[1010,1014] ,[1014,1015] name[1018,1023] =>[1024,1026] {[1027,1028] return[1033,1039] name[1040,1047] .[1047,1048] name[1048,1064] ?[1065,1066] name[1067,1075] .[1075,1076] name[1076,1085] ([1085,1086] name[1086,1091] )[1091,1092] :[1093,1094] this[1095,1099] .[1099,1100] name[1100,1107] ([1107,1108] name[1108,1113] ,[1113,1114] name[1115,1121] ,[1121,1122] name[1123,1128] )[1128,1129] ;[1129,1130] }[1133,1134] )[1134,1135] ;[1135,1136] name[1138,1141] =[1142,1143] name[1144,1151] ?[1152,1153] comment[1156,1209|1158,1209|1156,1158]// name[1210,1212] .[1212,1213] name[1213,1225] ([1225,1226] name[1226,1232] ,[1232,1233] name[1234,1237] )[1237,1238] :[1239,1240] name[1241,1242] name[1244,1251] .[1251,1252] name[1252,1258] ([1258,1259] string[1259,1277|1260,1276]="AngularAppModule" )[1277,1278] comment[1281,1304|1283,1304|1281,1283]// .[1307,1308] name[1308,1316] ([1316,1317] string[1317,1326|1318,1325]="API_URL" ,[1326,1327] string[1328,1355|1329,1354]="http://localhost:8080/api" )[1355,1356] ;[1356,1357] end=1358
```

## parses: tree

```
Program[0,1358] sourceType="module"
  body[0]: FunctionDeclaration[0,214]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,214]
      body: ReturnStatement[17,212]
        argument: CallExpression[24,211]
          callee: MemberExpression[24,193]
            object: CallExpression[24,57]
              callee: Identifier[24,55] name="observableFromSubscribeFunction"
            property: Identifier[181,193] name="debounceTime"
          arguments: Identifier[194,210] name="debounceInterval"
  body[1]: ExpressionStatement[216,316]
    expression: CallExpression[216,316]
      callee: MemberExpression[216,314]
        object: CallExpression[216,222]
          callee: MemberExpression[216,219]
            object: Identifier[216,217] name="_"
            property: Identifier[218,219] name="a"
          arguments: Identifier[220,221] name="a"
        property: Identifier[313,314] name="a"
  body[2]: ExpressionStatement[318,418]
    expression: CallExpression[318,417]
      callee: MemberExpression[318,415]
        object: CallExpression[318,328]
          callee: MemberExpression[318,321]
            object: Identifier[318,319] name="_"
            property: Identifier[320,321] name="a"
          arguments: Identifier[325,326] name="a"
        property: Identifier[414,415] name="a"
  body[3]: ExpressionStatement[420,520]
    expression: CallExpression[420,519]
      callee: MemberExpression[420,517]
        object: CallExpression[420,430]
          callee: MemberExpression[420,423]
            object: Identifier[420,421] name="_"
            property: Identifier[422,423] name="a"
          arguments: Identifier[427,428] name="a"
        property: Identifier[516,517] name="a"
  body[4]: ExpressionStatement[522,601]
    expression: CallExpression[522,601]
      callee: MemberExpression[522,599]
        object: CallExpression[522,588]
          callee: MemberExpression[522,572]
            object: Identifier[522,531] name="Something"
            property: Identifier[561,572] name="getInstance"
          arguments: MemberExpression[573,587]
            object: MemberExpression[573,583]
              object: ThisExpression[573,577]
              property: Identifier[578,583] name="props"
            property: Identifier[584,587] name="dao"
        property: Identifier[592,599] name="getters"
  body[5]: ExpressionStatement[620,672]
    expression: CallExpression[620,671]
      callee: MemberExpression[620,637]
        object: CallExpression[620,629]
          callee: Identifier[620,627] name="measure"
        property: Identifier[633,637] name="then"
      arguments: ArrowFunctionExpression[638,670]
        body: BlockStatement[644,670]
          body: ExpressionStatement[650,666]
            expression: CallExpression[650,665]
              callee: Identifier[650,663] name="SomethingLong"
  body[6]: ExpressionStatement[674,743]
    expression: CallExpression[674,742]
      callee: MemberExpression[674,708]
        object: CallExpression[674,683]
          callee: Identifier[674,681] name="measure"
        property: Identifier[704,708] name="then"
      arguments: ArrowFunctionExpression[709,741]
        body: BlockStatement[715,741]
          body: ExpressionStatement[721,737]
            expression: CallExpression[721,736]
              callee: Identifier[721,734] name="SomethingLong"
  body[7]: VariableDeclaration[745,898] kind="const"
    declarations: VariableDeclarator[751,897]
      id: Identifier[751,762] name="configModel"
      init: CallExpression[765,897]
        callee: MemberExpression[765,869]
          object: MemberExpression[765,818]
            object: CallExpression[765,805]
              callee: MemberExpression[765,803]
                object: MemberExpression[765,794]
                  object: ThisExpression[765,769]
                  property: Identifier[770,794] name="baseConfigurationService"
                property: Identifier[795,803] name="getCache"
            property: Identifier[806,818] name="consolidated"
          property: Identifier[864,869] name="merge"
        arguments: MemberExpression[870,896]
          object: ThisExpression[870,874]
          property: Identifier[875,896] name="cachedWorkspaceConfig"
  body[8]: ExpressionStatement[900,1136]
    expression: CallExpression[900,1135]
      callee: MemberExpression[900,1003]
        object: CallExpression[900,949]
          callee: MemberExpression[900,925]
            object: ThisExpression[900,904]
            property: Identifier[905,925] name="doWriteConfiguration"
          arguments[0]: Identifier[926,932] name="target"
          arguments[1]: Identifier[934,939] name="value"
          arguments[2]: Identifier[941,948] name="options"
        property: Identifier[999,1003] name="then"
      arguments[0]: ArrowFunctionExpression[1004,1014] expression
        body: Literal[1010,1014] raw="null"
      arguments[1]: ArrowFunctionExpression[1018,1134]
        params: Identifier[1018,1023] name="error"
        body: BlockStatement[1027,1134]
          body: ReturnStatement[1033,1130]
            argument: ConditionalExpression[1040,1129]
              test: MemberExpression[1040,1064]
                object: Identifier[1040,1047] name="options"
                property: Identifier[1048,1064] name="donotNotifyError"
              consequent: CallExpression[1067,1092]
                callee: MemberExpression[1067,1085]
                  object: Identifier[1067,1075] name="TPromise"
                  property: Identifier[1076,1085] name="wrapError"
                arguments: Identifier[1086,1091] name="error"
              alternate: CallExpression[1095,1129]
                callee: MemberExpression[1095,1107]
                  object: ThisExpression[1095,1099]
                  property: Identifier[1100,1107] name="onError"
                arguments[0]: Identifier[1108,1113] name="error"
                arguments[1]: Identifier[1115,1121] name="target"
                arguments[2]: Identifier[1123,1128] name="value"
  body[9]: ExpressionStatement[1138,1242]
    expression: AssignmentExpression[1138,1242] operator="="
      left: Identifier[1138,1141] name="ret"
      right: ConditionalExpression[1144,1242]
        test: Identifier[1144,1151] name="__DEV__"
        consequent: CallExpression[1210,1238]
          callee: MemberExpression[1210,1225]
            object: Identifier[1210,1212] name="vm"
            property: Identifier[1213,1225] name="runInContext"
          arguments[0]: Identifier[1226,1232] name="source"
          arguments[1]: Identifier[1234,1237] name="ctx"
        alternate: Identifier[1241,1242] name="a"
  body[10]: ExpressionStatement[1244,1357]
    expression: CallExpression[1244,1356]
      callee: MemberExpression[1244,1316]
        object: CallExpression[1244,1278]
          callee: MemberExpression[1244,1258]
            object: Identifier[1244,1251] name="angular"
            property: Identifier[1252,1258] name="module"
          arguments: Literal[1259,1277] value="AngularAppModule" raw="'AngularAppModule'"
        property: Identifier[1308,1316] name="constant"
      arguments[0]: Literal[1317,1326] value="API_URL" raw="'API_URL'"
      arguments[1]: Literal[1328,1355] value="http://localhost:8080/api" raw="'http://localhost:8080/api'"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return observableFromSubscribeFunction().debounceTime(debounceInterval);
}
_.a(a).a();
_.a(a).a();
_.a(a).a();
Something.getInstance(this.props.dao).getters();
measure().then(
  () => {
    SomethingLong();
  }
);
measure().then(
  () => {
    SomethingLong();
  }
);
const configModel =
  this.baseConfigurationService.getCache().consolidated.merge(
    this.cachedWorkspaceConfig
  );
this.doWriteConfiguration(target, value, options).then(
  () => null,
  error => options.donotNotifyError ? TPromise.wrapError(error) : this.onError(
    error,
    target,
    value
  )
);
ret = __DEV__ ? vm.runInContext(source, ctx) : a;
angular.module("AngularAppModule").constant(
  "API_URL",
  "http://localhost:8080/api"
);
```

## prints {"mode":"minify"}: code

```
function f(){return observableFromSubscribeFunction().debounceTime(debounceInterval)}_.a(a).a();_.a(a).a();_.a(a).a();Something.getInstance(this.props.dao).getters();measure().then(()=>{SomethingLong()});measure().then(()=>{SomethingLong()});const configModel=this.baseConfigurationService.getCache().consolidated.merge(this.cachedWorkspaceConfig);this.doWriteConfiguration(target,value,options).then(()=>null,error=>options.donotNotifyError?TPromise.wrapError(error):this.onError(error,target,value));ret=__DEV__?vm.runInContext(source,ctx):a;angular.module("AngularAppModule").constant("API_URL","http://localhost:8080/api");
```

## prints {"mode":"copy"}: code

```
function f() {
  return observableFromSubscribeFunction()
    // Debounce manually rather than using editor.onDidStopChanging so that the debounce time is
    // configurable.
    .debounceTime(debounceInterval);
}

_.a(a)
  /* very very very very very very very long such that it is longer than 80 columns */
  .a()

_.a(
  a
)/* very very very very very very very long such that it is longer than 80 columns */
.a();

_.a(
  a
) /* very very very very very very very long such that it is longer than 80 columns */.a();

Something
  // $FlowFixMe(>=0.41.0)
  .getInstance(this.props.dao)
  .getters()

// Warm-up first
measure()
  .then(() => {
    SomethingLong();
  });

measure() // Warm-up first
  .then(() => {
    SomethingLong();
  });

const configModel = this.baseConfigurationService.getCache().consolidated		// global/default values (do NOT modify)
  .merge(this.cachedWorkspaceConfig);

this.doWriteConfiguration(target, value, options) // queue up writes to prevent race conditions
  .then(() => null,
  error => {
    return options.donotNotifyError ? TPromise.wrapError(error) : this.onError(error, target, value);
  });

ret = __DEV__ ?
  // $FlowFixMe: this type differs according to the env
vm.runInContext(source, ctx)
: a

angular.module('AngularAppModule')
  // Hello, I am comment.
  .constant('API_URL', 'http://localhost:8080/api');

```
