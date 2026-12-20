## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,35] ([35,36] name[36,43] )[43,44] {[45,46] return[49,55] name[56,63] .[63,64] name[64,70] ([70,71] name[71,82] .[82,83] name[83,97] )[97,98] .[103,104] name[104,107] ([107,108] name[108,114] =>[115,117] name[118,124] .[124,125] name[125,132] .[132,133] name[133,138] )[138,139] .[144,145] name[145,151] ([151,152] name[152,153] =>[154,156] !/~[157,158] !/~[158,159] name[159,160] )[160,161] .[166,167] name[167,176] ([176,177] name[177,178] =>[179,181] name[188,198] .[198,199] name[199,204] ([204,205] num[205,208] )[208,209] comment[210,221|212,221|210,212]// .[230,231] name[231,240] ([240,241] name[241,248] .[248,249] name[249,255] ([255,256] name[256,267] .[267,268] name[268,290] )[290,291] )[291,292] .[301,302] name[302,310] ([310,311] ([311,312] )[312,313] =>[314,316] name[317,327] .[327,328] name[328,333] ([333,334] name[345,355] .[355,356] name[356,358] ([358,359] name[359,366] ([366,367] `[367,368] template[368,371] ${[371,373] name[373,374] }[374,375] template[375,375] `[375,376] )[376,377] )[377,378] ,[378,379] name[390,394] .[394,395] name[395,402] ([402,403] `[403,404] template[404,442] ${[442,444] name[444,445] }[445,446] template[446,446] `[446,447] )[447,448] .[461,462] name[462,465] ([465,466] name[466,469] =>[470,472] name[473,476] .[476,477] name[477,482] )[482,483] .[496,497] name[497,500] ([500,501] name[501,513] )[513,514] )[523,524] )[524,525] )[530,531] ;[531,532] }[533,534] ;[534,535] end=536
```

## parses: tree

```
Program[0,536] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,534]
    declaration: FunctionDeclaration[15,534]
      id: Identifier[24,35] name="searchUsers"
      params: Identifier[36,43] name="action$"
      body: BlockStatement[45,534]
        body: ReturnStatement[49,532]
          argument: CallExpression[56,531]
            callee: MemberExpression[56,176]
              object: CallExpression[56,161]
                callee: MemberExpression[56,151]
                  object: CallExpression[56,139]
                    callee: MemberExpression[56,107]
                      object: CallExpression[56,98]
                        callee: MemberExpression[56,70]
                          object: Identifier[56,63] name="action$"
                          property: Identifier[64,70] name="ofType"
                        arguments: MemberExpression[71,97]
                          object: Identifier[71,82] name="ActionTypes"
                          property: Identifier[83,97] name="SEARCHED_USERS"
                      property: Identifier[104,107] name="map"
                    arguments: ArrowFunctionExpression[108,138] expression
                      params: Identifier[108,114] name="action"
                      body: MemberExpression[118,138]
                        object: MemberExpression[118,132]
                          object: Identifier[118,124] name="action"
                          property: Identifier[125,132] name="payload"
                        property: Identifier[133,138] name="query"
                  property: Identifier[145,151] name="filter"
                arguments: ArrowFunctionExpression[152,160] expression
                  params: Identifier[152,153] name="q"
                  body: UnaryExpression[157,160] prefix operator="!"
                    argument: UnaryExpression[158,160] prefix operator="!"
                      argument: Identifier[159,160] name="q"
              property: Identifier[167,176] name="switchMap"
            arguments: ArrowFunctionExpression[177,525] expression
              params: Identifier[177,178] name="q"
              body: CallExpression[188,525]
                callee: MemberExpression[188,310]
                  object: CallExpression[188,292]
                    callee: MemberExpression[188,240]
                      object: CallExpression[188,209]
                        callee: MemberExpression[188,204]
                          object: Identifier[188,198] name="Observable"
                          property: Identifier[199,204] name="timer"
                        arguments: Literal[205,208] value=800 raw="800"
                      property: Identifier[231,240] name="takeUntil"
                    arguments: CallExpression[241,291]
                      callee: MemberExpression[241,255]
                        object: Identifier[241,248] name="action$"
                        property: Identifier[249,255] name="ofType"
                      arguments: MemberExpression[256,290]
                        object: Identifier[256,267] name="ActionTypes"
                        property: Identifier[268,290] name="CLEARED_SEARCH_RESULTS"
                  property: Identifier[302,310] name="mergeMap"
                arguments: ArrowFunctionExpression[311,524] expression
                  body: CallExpression[317,524]
                    callee: MemberExpression[317,333]
                      object: Identifier[317,327] name="Observable"
                      property: Identifier[328,333] name="merge"
                    arguments[0]: CallExpression[345,378]
                      callee: MemberExpression[345,358]
                        object: Identifier[345,355] name="Observable"
                        property: Identifier[356,358] name="of"
                      arguments: CallExpression[359,377]
                        callee: Identifier[359,366] name="replace"
                        arguments: TemplateLiteral[367,376]
                          quasis[0]: TemplateElement[368,371] value={"raw":"?q=","cooked":"?q="}
                          quasis[1]: TemplateElement[375,375] value={"raw":"","cooked":""} tail
                          expressions: Identifier[373,374] name="q"
                    arguments[1]: CallExpression[390,514]
                      callee: MemberExpression[390,500]
                        object: CallExpression[390,483]
                          callee: MemberExpression[390,465]
                            object: CallExpression[390,448]
                              callee: MemberExpression[390,402]
                                object: Identifier[390,394] name="ajax"
                                property: Identifier[395,402] name="getJSON"
                              arguments: TemplateLiteral[403,447]
                                quasis[0]: TemplateElement[404,442] value={"raw":"https://api.github.com/search/users?q=","cooked":"https://api.github.com/search/users?q="}
                                quasis[1]: TemplateElement[446,446] value={"raw":"","cooked":""} tail
                                expressions: Identifier[444,445] name="q"
                            property: Identifier[462,465] name="map"
                          arguments: ArrowFunctionExpression[466,482] expression
                            params: Identifier[466,469] name="res"
                            body: MemberExpression[473,482]
                              object: Identifier[473,476] name="res"
                              property: Identifier[477,482] name="items"
                        property: Identifier[497,500] name="map"
                      arguments: Identifier[501,513] name="receiveUsers"
  body[1]: EmptyStatement[534,535]
```

## prints {"mode":"beautify"}: code

```
export default function searchUsers(action$) {
  return action$.ofType(ActionTypes.SEARCHED_USERS).map(
    (action) => action.payload.query
  )
    .filter((q) => !!q)
    .switchMap(
    (q) => Observable.timer(800).takeUntil(
      action$.ofType(ActionTypes.CLEARED_SEARCH_RESULTS)
    )
      .mergeMap(
      () => Observable.merge(
        Observable.of(replace(`?q=${q}`)),
        ajax.getJSON(`https://api.github.com/search/users?q=${q}`).map(
          (res) => res.items
        )
          .map(receiveUsers)
      )
    )
  );
}
```

## prints {"mode":"minify"}: code

```
export default function searchUsers(action$){return action$.ofType(ActionTypes.SEARCHED_USERS).map(action=>action.payload.query).filter(q=>!!q).switchMap(q=>Observable.timer(800).takeUntil(action$.ofType(ActionTypes.CLEARED_SEARCH_RESULTS)).mergeMap(()=>Observable.merge(Observable.of(replace(`?q=${q}`)),ajax.getJSON(`https://api.github.com/search/users?q=${q}`).map(res=>res.items).map(receiveUsers))))}
```

## prints {"mode":"copy"}: code

```
export default function searchUsers(action$) {
  return action$.ofType(ActionTypes.SEARCHED_USERS)
    .map(action => action.payload.query)
    .filter(q => !!q)
    .switchMap(q =>
      Observable.timer(800) // debounce
        .takeUntil(action$.ofType(ActionTypes.CLEARED_SEARCH_RESULTS))
        .mergeMap(() => Observable.merge(
          Observable.of(replace(`?q=${q}`)),
          ajax.getJSON(`https://api.github.com/search/users?q=${q}`)
            .map(res => res.items)
            .map(receiveUsers)
        ))
    );
};

```
