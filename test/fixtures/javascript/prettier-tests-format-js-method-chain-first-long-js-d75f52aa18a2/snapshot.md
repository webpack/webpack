## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,35] ([35,36] name[36,43] ,[43,44] name[45,50] )[50,51] {[52,53] return[56,62] name[63,70] .[70,71] name[71,77] ([77,78] name[78,88] )[88,89] .[89,90] name[90,99] ([99,100] name[100,106] =>[107,109] name[110,120] .[125,126] name[126,135] ([135,136] {[136,137] name[144,147] :[147,148] name[149,156] ,[156,157] name[164,168] :[168,169] name[170,175] ([175,176] )[176,177] ,[177,178] name[185,193] :[193,194] name[195,200] ([200,201] {[201,202] name[211,217] :[217,218] true[219,223] ,[223,224] name[233,239] :[239,240] false[241,246] ,[246,247] name[256,262] :[262,263] false[264,269] }[276,277] )[277,278] }[283,284] )[284,285] .[290,291] name[291,297] ([297,298] name[298,302] =>[303,305] name[306,315] ([315,316] name[316,320] )[320,321] )[321,322] .[327,328] name[328,331] ([331,332] ([332,333] {[333,334] name[335,342] ,[342,343] ...[344,347] name[347,351] }[352,353] )[353,354] =>[355,357] name[358,364] ([364,365] name[365,372] ,[372,373] name[374,378] )[378,379] )[379,380] .[385,386] name[386,395] ([395,396] name[396,402] =>[403,405] name[406,412] )[412,413] )[413,414] ;[414,415] }[416,417] function[419,427] name[428,429] ([429,430] )[430,431] {[432,433] return[436,442] this[443,447] .[447,448] name[448,458] ([458,459] name[459,472] )[472,473] ([473,474] {[474,475] name[480,488] ,[488,489] name[494,513] :[513,514] this[515,519] .[519,520] name[520,528] .[528,529] name[529,548] ,[548,549] }[552,553] )[553,554] .[554,555] name[555,559] ([559,560] name[565,573] =>[574,576] {[577,578] comment[585,648|587,648|585,587]// name[655,667] [[667,668] name[668,669] .[669,670] name[670,677] ][677,678] =[679,680] num[681,682] ;[682,683] const[690,695] name[696,706] =[707,708] name[709,717] .[717,718] name[718,720] ;[720,721] const[728,733] name[734,748] =[749,750] name[751,759] .[759,760] name[760,766] ;[766,767] if[774,776] ([777,778] name[778,788] &&[789,791] name[792,806] )[806,807] {[808,809] name[818,830] [[830,831] name[831,832] .[832,833] name[833,835] ][835,836] =[837,838] name[839,849] ;[849,850] name[859,868] ([868,869] name[869,879] ,[879,880] name[881,895] )[895,896] ;[896,897] }[904,905] name[912,924] [[924,925] name[925,926] .[926,927] name[927,939] ][939,940] =[941,942] name[943,951] .[951,952] name[952,964] ||[965,967] [[968,969] ][969,970] ;[970,971] }[976,977] )[980,981] ;[981,982] }[983,984] end=985
```

## parses: tree

```
Program[0,985] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,417]
    declaration: FunctionDeclaration[15,417]
      id: Identifier[24,35] name="theFunction"
      params[0]: Identifier[36,43] name="action$"
      params[1]: Identifier[45,50] name="store"
      body: BlockStatement[52,417]
        body: ReturnStatement[56,415]
          argument: CallExpression[63,414]
            callee: MemberExpression[63,99]
              object: CallExpression[63,89]
                callee: MemberExpression[63,77]
                  object: Identifier[63,70] name="action$"
                  property: Identifier[71,77] name="ofType"
                arguments: Identifier[78,88] name="THE_ACTION"
              property: Identifier[90,99] name="switchMap"
            arguments: ArrowFunctionExpression[100,413] expression
              params: Identifier[100,106] name="action"
              body: CallExpression[110,413]
                callee: MemberExpression[110,395]
                  object: CallExpression[110,380]
                    callee: MemberExpression[110,331]
                      object: CallExpression[110,322]
                        callee: MemberExpression[110,297]
                          object: CallExpression[110,285]
                            callee: MemberExpression[110,135]
                              object: Identifier[110,120] name="Observable"
                              property: Identifier[126,135] name="webSocket"
                            arguments: ObjectExpression[136,284]
                              properties[0]: Property[144,156] kind="init"
                                key: Identifier[144,147] name="url"
                                value: Identifier[149,156] name="THE_URL"
                              properties[1]: Property[164,177] kind="init"
                                key: Identifier[164,168] name="more"
                                value: CallExpression[170,177]
                                  callee: Identifier[170,175] name="stuff"
                              properties[2]: Property[185,278] kind="init"
                                key: Identifier[185,193] name="evenMore"
                                value: CallExpression[195,278]
                                  callee: Identifier[195,200] name="stuff"
                                  arguments: ObjectExpression[201,277]
                                    properties[0]: Property[211,223] kind="init"
                                      key: Identifier[211,217] name="value1"
                                      value: Literal[219,223] value=true raw="true"
                                    properties[1]: Property[233,246] kind="init"
                                      key: Identifier[233,239] name="value2"
                                      value: Literal[241,246] value=false raw="false"
                                    properties[2]: Property[256,269] kind="init"
                                      key: Identifier[256,262] name="value3"
                                      value: Literal[264,269] value=false raw="false"
                          property: Identifier[291,297] name="filter"
                        arguments: ArrowFunctionExpression[298,321] expression
                          params: Identifier[298,302] name="data"
                          body: CallExpression[306,321]
                            callee: Identifier[306,315] name="theFilter"
                            arguments: Identifier[316,320] name="data"
                      property: Identifier[328,331] name="map"
                    arguments: ArrowFunctionExpression[332,379] expression
                      params: ObjectPattern[333,353]
                        properties[0]: Property[335,342] shorthand kind="init"
                          key: Identifier[335,342] name="theType"
                          value: Identifier[335,342] name="theType"
                        properties[1]: RestElement[344,351]
                          argument: Identifier[347,351] name="data"
                      body: CallExpression[358,379]
                        callee: Identifier[358,364] name="theMap"
                        arguments[0]: Identifier[365,372] name="theType"
                        arguments[1]: Identifier[374,378] name="data"
                  property: Identifier[386,395] name="retryWhen"
                arguments: ArrowFunctionExpression[396,412] expression
                  params: Identifier[396,402] name="errors"
                  body: Identifier[406,412] name="errors"
  body[1]: FunctionDeclaration[419,984]
    id: Identifier[428,429] name="f"
    body: BlockStatement[432,984]
      body: ReturnStatement[436,982]
        argument: CallExpression[443,981]
          callee: MemberExpression[443,559]
            object: CallExpression[443,554]
              callee: CallExpression[443,473]
                callee: MemberExpression[443,458]
                  object: ThisExpression[443,447]
                  property: Identifier[448,458] name="_getWorker"
                arguments: Identifier[459,472] name="workerOptions"
              arguments: ObjectExpression[474,553]
                properties[0]: Property[480,488] shorthand kind="init"
                  key: Identifier[480,488] name="filePath"
                  value: Identifier[480,488] name="filePath"
                properties[1]: Property[494,548] kind="init"
                  key: Identifier[494,513] name="hasteImplModulePath"
                  value: MemberExpression[515,548]
                    object: MemberExpression[515,528]
                      object: ThisExpression[515,519]
                      property: Identifier[520,528] name="_options"
                    property: Identifier[529,548] name="hasteImplModulePath"
            property: Identifier[555,559] name="then"
          arguments: ArrowFunctionExpression[565,977]
            params: Identifier[565,573] name="metadata"
            body: BlockStatement[577,977]
              body[0]: ExpressionStatement[655,683]
                expression: AssignmentExpression[655,682] operator="="
                  left: MemberExpression[655,678] computed
                    object: Identifier[655,667] name="fileMetadata"
                    property: MemberExpression[668,677]
                      object: Identifier[668,669] name="H"
                      property: Identifier[670,677] name="VISITED"
                  right: Literal[681,682] value=1 raw="1"
              body[1]: VariableDeclaration[690,721] kind="const"
                declarations: VariableDeclarator[696,720]
                  id: Identifier[696,706] name="metadataId"
                  init: MemberExpression[709,720]
                    object: Identifier[709,717] name="metadata"
                    property: Identifier[718,720] name="id"
              body[2]: VariableDeclaration[728,767] kind="const"
                declarations: VariableDeclarator[734,766]
                  id: Identifier[734,748] name="metadataModule"
                  init: MemberExpression[751,766]
                    object: Identifier[751,759] name="metadata"
                    property: Identifier[760,766] name="module"
              body[3]: IfStatement[774,905]
                test: LogicalExpression[778,806] operator="&&"
                  left: Identifier[778,788] name="metadataId"
                  right: Identifier[792,806] name="metadataModule"
                consequent: BlockStatement[808,905]
                  body[0]: ExpressionStatement[818,850]
                    expression: AssignmentExpression[818,849] operator="="
                      left: MemberExpression[818,836] computed
                        object: Identifier[818,830] name="fileMetadata"
                        property: MemberExpression[831,835]
                          object: Identifier[831,832] name="H"
                          property: Identifier[833,835] name="ID"
                      right: Identifier[839,849] name="metadataId"
                  body[1]: ExpressionStatement[859,897]
                    expression: CallExpression[859,896]
                      callee: Identifier[859,868] name="setModule"
                      arguments[0]: Identifier[869,879] name="metadataId"
                      arguments[1]: Identifier[881,895] name="metadataModule"
              body[4]: ExpressionStatement[912,971]
                expression: AssignmentExpression[912,970] operator="="
                  left: MemberExpression[912,940] computed
                    object: Identifier[912,924] name="fileMetadata"
                    property: MemberExpression[925,939]
                      object: Identifier[925,926] name="H"
                      property: Identifier[927,939] name="DEPENDENCIES"
                  right: LogicalExpression[943,970] operator="||"
                    left: MemberExpression[943,964]
                      object: Identifier[943,951] name="metadata"
                      property: Identifier[952,964] name="dependencies"
                    right: ArrayExpression[968,970]
```

## prints {"mode":"beautify"}: code

```
export default function theFunction(action$, store) {
  return action$.ofType(THE_ACTION).switchMap(
    action => Observable.webSocket(
      {
        url: THE_URL,
        more: stuff(),
        evenMore: stuff({ value1: true, value2: false, value3: false })
      }
    )
      .filter(data => theFilter(data))
      .map(({ theType, ...data }) => theMap(theType, data))
      .retryWhen(errors => errors)
  );
}
function f() {
  return this._getWorker(workerOptions)(
    {
      filePath: filePath,
      hasteImplModulePath: this._options.hasteImplModulePath
    }
  )
    .then(
    metadata => {
      fileMetadata[H.VISITED] = 1;
      const metadataId = metadata.id;
      const metadataModule = metadata.module;
      if (metadataId && metadataModule) {
        fileMetadata[H.ID] = metadataId;
        setModule(metadataId, metadataModule);
      }
      fileMetadata[H.DEPENDENCIES] = metadata.dependencies || [];
    }
  );
}
```

## prints {"mode":"minify"}: code

```
export default function theFunction(action$,store){return action$.ofType(THE_ACTION).switchMap(action=>Observable.webSocket({url:THE_URL,more:stuff(),evenMore:stuff({value1:true,value2:false,value3:false})}).filter(data=>theFilter(data)).map(({theType,...data})=>theMap(theType,data)).retryWhen(errors=>errors))}function f(){return this._getWorker(workerOptions)({filePath:filePath,hasteImplModulePath:this._options.hasteImplModulePath}).then(metadata=>{fileMetadata[H.VISITED]=1;const metadataId=metadata.id;const metadataModule=metadata.module;if(metadataId&&metadataModule){fileMetadata[H.ID]=metadataId;setModule(metadataId,metadataModule)}fileMetadata[H.DEPENDENCIES]=metadata.dependencies||[]})}
```

## prints {"mode":"copy"}: code

```
export default function theFunction(action$, store) {
  return action$.ofType(THE_ACTION).switchMap(action => Observable
    .webSocket({
      url: THE_URL,
      more: stuff(),
      evenMore: stuff({
        value1: true,
        value2: false,
        value3: false
      })
    })
    .filter(data => theFilter(data))
    .map(({ theType, ...data }) => theMap(theType, data))
    .retryWhen(errors => errors));
}

function f() {
  return this._getWorker(workerOptions)({
    filePath,
    hasteImplModulePath: this._options.hasteImplModulePath,
  }).then(
    metadata => {
      // `1` for truthy values instead of `true` to save cache space.
      fileMetadata[H.VISITED] = 1;
      const metadataId = metadata.id;
      const metadataModule = metadata.module;
      if (metadataId && metadataModule) {
        fileMetadata[H.ID] = metadataId;
        setModule(metadataId, metadataModule);
      }
      fileMetadata[H.DEPENDENCIES] = metadata.dependencies || [];
    }
  );
}

```
