## tokenizes: tokens

```
function[0,8] *[8,9] name[10,17] ([17,18] )[18,19] {[20,21] name[24,29] name[30,37] .[37,38] name[38,47] ([47,48] name[53,61] .[61,62] name[62,73] .[73,74] name[74,87] ,[87,88] function[93,101] *[101,102] ([102,103] {[103,104] name[105,107] }[108,109] )[109,110] {[111,112] name[119,126] .[126,127] name[127,130] ([130,131] name[131,133] )[133,134] ;[134,135] name[142,147] name[148,156] .[156,157] name[157,164] ([164,165] name[165,170] )[170,171] .[171,172] name[172,181] ([181,182] name[182,184] ,[184,185] num[186,189] )[189,190] ;[190,191] name[198,203] name[204,212] .[212,213] name[213,220] ([220,221] name[221,226] )[226,227] .[227,228] name[228,231] ([231,232] name[232,234] ,[234,235] string[236,242|237,241]="pong" )[242,243] ;[243,244] name[251,258] .[258,259] name[259,262] ([262,263] string[263,269|264,268]="pong" )[269,270] ;[270,271] }[276,277] )[280,281] ;[281,282] }[283,284] function[286,294] name[295,303] ([303,304] )[304,305] {[306,307] return[310,316] name[317,324] .[324,325] name[325,334] ([334,335] name[340,348] .[348,349] name[349,360] .[360,361] name[361,374] ,[374,375] function[380,388] ([388,389] {[389,390] name[391,393] }[394,395] )[395,396] {[397,398] name[405,412] .[412,413] name[413,416] ([416,417] name[417,419] )[419,420] ;[420,421] }[426,427] )[430,431] ;[431,432] }[433,434] end=435
```

## parses: tree

```
Program[0,435] sourceType="module"
  body[0]: FunctionDeclaration[0,284] generator
    id: Identifier[10,17] name="mySagas"
    body: BlockStatement[20,284]
      body: ExpressionStatement[24,282]
        expression: YieldExpression[24,281]
          argument: CallExpression[30,281]
            callee: MemberExpression[30,47]
              object: Identifier[30,37] name="effects"
              property: Identifier[38,47] name="takeEvery"
            arguments[0]: MemberExpression[53,87]
              object: MemberExpression[53,73]
                object: Identifier[53,61] name="rexpress"
                property: Identifier[62,73] name="actionTypes"
              property: Identifier[74,87] name="REQUEST_START"
            arguments[1]: FunctionExpression[93,277] generator
              params: ObjectPattern[103,109]
                properties: Property[105,107] shorthand kind="init"
                  key: Identifier[105,107] name="id"
                  value: Identifier[105,107] name="id"
              body: BlockStatement[111,277]
                body[0]: ExpressionStatement[119,135]
                  expression: CallExpression[119,134]
                    callee: MemberExpression[119,130]
                      object: Identifier[119,126] name="console"
                      property: Identifier[127,130] name="log"
                    arguments: Identifier[131,133] name="id"
                body[1]: ExpressionStatement[142,191]
                  expression: YieldExpression[142,190]
                    argument: CallExpression[148,190]
                      callee: MemberExpression[148,181]
                        object: CallExpression[148,171]
                          callee: MemberExpression[148,164]
                            object: Identifier[148,156] name="rexpress"
                            property: Identifier[157,164] name="actions"
                          arguments: Identifier[165,170] name="store"
                        property: Identifier[172,181] name="writeHead"
                      arguments[0]: Identifier[182,184] name="id"
                      arguments[1]: Literal[186,189] value=400 raw="400"
                body[2]: ExpressionStatement[198,244]
                  expression: YieldExpression[198,243]
                    argument: CallExpression[204,243]
                      callee: MemberExpression[204,231]
                        object: CallExpression[204,227]
                          callee: MemberExpression[204,220]
                            object: Identifier[204,212] name="rexpress"
                            property: Identifier[213,220] name="actions"
                          arguments: Identifier[221,226] name="store"
                        property: Identifier[228,231] name="end"
                      arguments[0]: Identifier[232,234] name="id"
                      arguments[1]: Literal[236,242] value="pong" raw="'pong'"
                body[3]: ExpressionStatement[251,271]
                  expression: CallExpression[251,270]
                    callee: MemberExpression[251,262]
                      object: Identifier[251,258] name="console"
                      property: Identifier[259,262] name="log"
                    arguments: Literal[263,269] value="pong" raw="'pong'"
  body[1]: FunctionDeclaration[286,434]
    id: Identifier[295,303] name="mySagas2"
    body: BlockStatement[306,434]
      body: ReturnStatement[310,432]
        argument: CallExpression[317,431]
          callee: MemberExpression[317,334]
            object: Identifier[317,324] name="effects"
            property: Identifier[325,334] name="takeEvery"
          arguments[0]: MemberExpression[340,374]
            object: MemberExpression[340,360]
              object: Identifier[340,348] name="rexpress"
              property: Identifier[349,360] name="actionTypes"
            property: Identifier[361,374] name="REQUEST_START"
          arguments[1]: FunctionExpression[380,427]
            params: ObjectPattern[389,395]
              properties: Property[391,393] shorthand kind="init"
                key: Identifier[391,393] name="id"
                value: Identifier[391,393] name="id"
            body: BlockStatement[397,427]
              body: ExpressionStatement[405,421]
                expression: CallExpression[405,420]
                  callee: MemberExpression[405,416]
                    object: Identifier[405,412] name="console"
                    property: Identifier[413,416] name="log"
                  arguments: Identifier[417,419] name="id"
```

## prints {"mode":"beautify"}: code

```
function* mySagas() {
  yield effects.takeEvery(
    rexpress.actionTypes.REQUEST_START,
    function*({ id }) {
      console.log(id);
      yield rexpress.actions(store).writeHead(id, 400);
      yield rexpress.actions(store).end(id, "pong");
      console.log("pong");
    }
  );
}
function mySagas2() {
  return effects.takeEvery(
    rexpress.actionTypes.REQUEST_START,
    function({ id }) {
      console.log(id);
    }
  );
}
```

## prints {"mode":"minify"}: code

```
function*mySagas(){yield effects.takeEvery(rexpress.actionTypes.REQUEST_START,function*({id}){console.log(id);yield rexpress.actions(store).writeHead(id,400);yield rexpress.actions(store).end(id,"pong");console.log("pong")})}function mySagas2(){return effects.takeEvery(rexpress.actionTypes.REQUEST_START,function({id}){console.log(id)})}
```

## prints {"mode":"copy"}: code

```
function* mySagas() {
  yield effects.takeEvery(
    rexpress.actionTypes.REQUEST_START,
    function*({ id }) {
      console.log(id);
      yield rexpress.actions(store).writeHead(id, 400);
      yield rexpress.actions(store).end(id, 'pong');
      console.log('pong');
    }
  );
}

function mySagas2() {
  return effects.takeEvery(
    rexpress.actionTypes.REQUEST_START,
    function({ id }) {
      console.log(id);
    }
  );
}

```
