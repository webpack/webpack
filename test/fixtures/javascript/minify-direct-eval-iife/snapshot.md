## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] ([22,23] function[23,31] ([32,33] name[33,39] )[39,40] {[41,42] function[51,59] name[60,74] ([74,75] name[75,79] )[79,80] {[81,82] }[82,83] name[92,96] ([96,97] )[97,98] ;[98,99] }[104,105] )[105,106] ([106,107] )[107,108] ;[108,109] function[115,123] name[124,125] ([125,126] name[126,127] )[127,128] {[129,130] var[139,142] name[143,145] =[146,147] name[148,149] [[149,150] name[150,151] ][151,152] ;[152,153] if[162,164] ([165,166] void[166,170] num[171,172] ==/!=/===/!==[173,176] name[177,179] )[179,180] return[181,187] name[188,190] .[190,191] name[191,198] ;[198,199] var[208,211] name[212,214] =[215,216] ([217,218] name[218,219] [[219,220] name[220,221] ][221,222] =[223,224] {[225,226] name[239,246] :[246,247] {[248,249] }[249,250] ,[250,251] }[260,261] )[261,262] ;[262,263] return[272,278] name[279,280] [[280,281] name[281,282] ][282,283] ([283,284] name[284,286] ,[286,287] name[288,290] .[290,291] name[291,298] ,[298,299] name[300,301] )[301,302] ,[302,303] name[304,306] .[306,307] name[307,314] ;[314,315] }[320,321] }[322,323] name[324,328] ([328,329] )[329,330] ;[330,331] end=332
```

## parses: tree

```
Program[0,332] sourceType="module"
  body[0]: FunctionDeclaration[0,323]
    id: Identifier[9,13] name="test"
    body: BlockStatement[16,323]
      body[0]: ExpressionStatement[22,109]
        expression: CallExpression[22,108]
          callee: FunctionExpression[23,105]
            params: Identifier[33,39] name="module"
            body: BlockStatement[41,105]
              body[0]: FunctionDeclaration[51,83]
                id: Identifier[60,74] name="FormatSendData"
                params: Identifier[75,79] name="data"
                body: BlockStatement[81,83]
              body[1]: ExpressionStatement[92,99]
                expression: CallExpression[92,98]
                  callee: Identifier[92,96] name="eval"
      body[1]: FunctionDeclaration[115,321]
        id: Identifier[124,125] name="n"
        params: Identifier[126,127] name="i"
        body: BlockStatement[129,321]
          body[0]: VariableDeclaration[139,153] kind="var"
            declarations: VariableDeclarator[143,152]
              id: Identifier[143,145] name="r1"
              init: MemberExpression[148,152] computed
                object: Identifier[148,149] name="t"
                property: Identifier[150,151] name="i"
          body[1]: IfStatement[162,199]
            test: BinaryExpression[166,179] operator="!=="
              left: UnaryExpression[166,172] prefix operator="void"
                argument: Literal[171,172] value=0 raw="0"
              right: Identifier[177,179] name="r1"
            consequent: ReturnStatement[181,199]
              argument: MemberExpression[188,198]
                object: Identifier[188,190] name="r1"
                property: Identifier[191,198] name="exports"
          body[2]: VariableDeclaration[208,263] kind="var"
            declarations: VariableDeclarator[212,262]
              id: Identifier[212,214] name="o1"
              init: AssignmentExpression[218,261] operator="="
                left: MemberExpression[218,222] computed
                  object: Identifier[218,219] name="t"
                  property: Identifier[220,221] name="i"
                right: ObjectExpression[225,261]
                  properties: Property[239,250] kind="init"
                    key: Identifier[239,246] name="exports"
                    value: ObjectExpression[248,250]
          body[3]: ReturnStatement[272,315]
            argument: SequenceExpression[279,314]
              expressions[0]: CallExpression[279,302]
                callee: MemberExpression[279,283] computed
                  object: Identifier[279,280] name="e"
                  property: Identifier[281,282] name="i"
                arguments[0]: Identifier[284,286] name="o1"
                arguments[1]: MemberExpression[288,298]
                  object: Identifier[288,290] name="o1"
                  property: Identifier[291,298] name="exports"
                arguments[2]: Identifier[300,301] name="n"
              expressions[1]: MemberExpression[304,314]
                object: Identifier[304,306] name="o1"
                property: Identifier[307,314] name="exports"
  body[1]: ExpressionStatement[324,331]
    expression: CallExpression[324,330]
      callee: Identifier[324,328] name="test"
```

## prints {"mode":"beautify"}: code

```
function test() {
  (
    function (module) {
      function FormatSendData(data) {}
      eval();
    }
  )();

  function n(i) {
    var r1 = t[i];
    if (void 0 !== r1) return r1.exports;
    var o1 =
      t[i] = {
        exports: {},
      };
    return e[i](o1, o1.exports, n), o1.exports;
  }
}
test();
```

## prints {"mode":"minify"}: code

```
function test(){(function(module){function FormatSendData(data){}eval()})();function n(i){var r1=t[i];if(void 0!==r1)return r1.exports;var o1=t[i]={exports:{}};return e[i](o1,o1.exports,n),o1.exports}}test();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function test(){(function(module){function FormatSendData(t){}eval()})();function n(o){var r=t[o];if(r!==void 0)return r.exports;var u=t[o]={exports:{}};return e[o](u,u.exports,n),u.exports}}test();
```

## prints {"mode":"copy"}: code

```
function test() {
    (function (module) {
        function FormatSendData(data) {}
        eval();
    })();

    function n(i) {
        var r1 = t[i];
        if (void 0 !== r1) return r1.exports;
        var o1 = (t[i] = {
            exports: {},
        });
        return e[i](o1, o1.exports, n), o1.exports;
    }
}
test();

```
