## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[19,22] name[23,32] =[33,34] function[35,43] ([44,45] )[45,46] {[47,48] var[57,60] name[61,62] =[63,64] function[65,73] name[74,75] ([75,76] name[76,77] )[77,78] {[79,80] }[81,82] ;[82,83] return[92,98] name[99,100] .[100,101] name[101,110] =[111,112] function[113,121] ([122,123] name[123,124] ,[124,125] name[126,127] ,[127,128] name[129,130] )[130,131] {[132,133] }[143,144] ,[144,145] name[146,147] .[147,148] name[148,155] =[156,157] [[158,159] ][159,160] ,[160,161] name[162,163] ;[163,164] }[169,170] ([170,171] )[171,172] ;[172,173] var[178,181] name[182,194] ;[194,195] !/~[200,201] function[201,209] ([210,211] name[211,212] )[212,213] {[214,215] name[224,225] [[225,226] name[226,227] .[227,228] name[228,231] =[232,233] num[234,235] ][235,236] =[237,238] string[239,244|240,243]="Var" ,[244,245] name[246,247] [[247,248] name[248,249] .[249,250] name[250,253] =[254,255] num[256,257] ][257,258] =[259,260] string[261,266|262,265]="All" ;[266,267] }[272,273] ([273,274] name[274,286] ||[287,289] ([290,291] name[291,303] =[304,305] {[306,307] }[307,308] )[308,309] )[309,310] ;[310,311] var[316,319] name[320,327] =[328,329] function[330,338] ([339,340] )[340,341] {[342,343] name[352,356] ([356,357] )[357,358] ;[358,359] }[364,365] ([365,366] )[366,367] ;[367,368] name[373,382] .[382,383] name[383,392] ([392,393] name[393,400] ,[400,401] string[402,407|403,406]="cep" )[407,408] ;[408,409] name[415,422] .[422,423] name[423,432] =[433,434] name[435,444] ;[444,445] }[446,447] )[447,448] ([448,449] )[449,450] end=450
```

## parses: tree

```
Program[0,450] sourceType="module"
  body: ExpressionStatement[0,450]
    expression: CallExpression[0,450]
      callee: FunctionExpression[1,447]
        body: BlockStatement[13,447]
          body[0]: VariableDeclaration[19,173] kind="var"
            declarations: VariableDeclarator[23,172]
              id: Identifier[23,32] name="Collector"
              init: CallExpression[35,172]
                callee: FunctionExpression[35,170]
                  body: BlockStatement[47,170]
                    body[0]: VariableDeclaration[57,83] kind="var"
                      declarations: VariableDeclarator[61,82]
                        id: Identifier[61,62] name="e"
                        init: FunctionExpression[65,82]
                          id: Identifier[74,75] name="e"
                          params: Identifier[76,77] name="e"
                          body: BlockStatement[79,82]
                    body[1]: ReturnStatement[92,164]
                      argument: SequenceExpression[99,163]
                        expressions[0]: AssignmentExpression[99,144] operator="="
                          left: MemberExpression[99,110]
                            object: Identifier[99,100] name="e"
                            property: Identifier[101,110] name="usePlugin"
                          right: FunctionExpression[113,144]
                            params[0]: Identifier[123,124] name="t"
                            params[1]: Identifier[126,127] name="i"
                            params[2]: Identifier[129,130] name="n"
                            body: BlockStatement[132,144]
                        expressions[1]: AssignmentExpression[146,160] operator="="
                          left: MemberExpression[146,155]
                            object: Identifier[146,147] name="e"
                            property: Identifier[148,155] name="plugins"
                          right: ArrayExpression[158,160]
                        expressions[2]: Identifier[162,163] name="e"
          body[1]: VariableDeclaration[178,195] kind="var"
            declarations: VariableDeclarator[182,194]
              id: Identifier[182,194] name="CallbackType"
          body[2]: ExpressionStatement[200,311]
            expression: UnaryExpression[200,310] prefix operator="!"
              argument: CallExpression[201,310]
                callee: FunctionExpression[201,273]
                  params: Identifier[211,212] name="e"
                  body: BlockStatement[214,273]
                    body: ExpressionStatement[224,267]
                      expression: SequenceExpression[224,266]
                        expressions[0]: AssignmentExpression[224,244] operator="="
                          left: MemberExpression[224,236] computed
                            object: Identifier[224,225] name="e"
                            property: AssignmentExpression[226,235] operator="="
                              left: MemberExpression[226,231]
                                object: Identifier[226,227] name="e"
                                property: Identifier[228,231] name="Var"
                              right: Literal[234,235] value=0 raw="0"
                          right: Literal[239,244] value="Var" raw="\"Var\""
                        expressions[1]: AssignmentExpression[246,266] operator="="
                          left: MemberExpression[246,258] computed
                            object: Identifier[246,247] name="e"
                            property: AssignmentExpression[248,257] operator="="
                              left: MemberExpression[248,253]
                                object: Identifier[248,249] name="e"
                                property: Identifier[250,253] name="All"
                              right: Literal[256,257] value=1 raw="1"
                          right: Literal[261,266] value="All" raw="\"All\""
                arguments: LogicalExpression[274,309] operator="||"
                  left: Identifier[274,286] name="CallbackType"
                  right: AssignmentExpression[291,308] operator="="
                    left: Identifier[291,303] name="CallbackType"
                    right: ObjectExpression[306,308]
          body[3]: VariableDeclaration[316,368] kind="var"
            declarations: VariableDeclarator[320,367]
              id: Identifier[320,327] name="CepRule"
              init: CallExpression[330,367]
                callee: FunctionExpression[330,365]
                  body: BlockStatement[342,365]
                    body: ExpressionStatement[352,359]
                      expression: CallExpression[352,358]
                        callee: Identifier[352,356] name="eval"
          body[4]: ExpressionStatement[373,409]
            expression: CallExpression[373,408]
              callee: MemberExpression[373,392]
                object: Identifier[373,382] name="Collector"
                property: Identifier[383,392] name="usePlugin"
              arguments[0]: Identifier[393,400] name="CepRule"
              arguments[1]: Literal[402,407] value="cep" raw="\"cep\""
          body[5]: ExpressionStatement[415,445]
            expression: AssignmentExpression[415,444] operator="="
              left: MemberExpression[415,432]
                object: Identifier[415,422] name="exports"
                property: Identifier[423,432] name="Collector"
              right: Identifier[435,444] name="Collector"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var Collector =
      function () {
        var e = function e(e) {};
        return e.usePlugin = function (t, i, n) {}, e.plugins = [], e;
      }();
    var CallbackType;
    !function (e) {
      e[e.Var = 0] = "Var", e[e.All = 1] = "All";
    }(CallbackType || (CallbackType = {}));
    var CepRule =
      function () {
        eval();
      }();
    Collector.usePlugin(CepRule, "cep");

    exports.Collector = Collector;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var Collector=function(){var e=function e(e){};return e.usePlugin=function(t,i,n){},e.plugins=[],e}();var CallbackType;!function(e){e[e.Var=0]="Var",e[e.All=1]="All"}(CallbackType||(CallbackType={}));var CepRule=function(){eval()}();Collector.usePlugin(CepRule,"cep");exports.Collector=Collector})();
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":{},"mode":"minify"}: code

```
!function(){var Collector=function(){var e=function(e){};return e.usePlugin=function(e,e,e){},e.plugins=[],e}(),CallbackType;!function(e){e[e.Var=0]="Var",e[e.All=1]="All"}(CallbackType||(CallbackType={}));var CepRule=function(){eval()}();Collector.usePlugin(CepRule,"cep"),exports.Collector=Collector}();
```

## prints {"mode":"copy"}: code

```
(function () {
    var Collector = function () {
        var e = function e(e) { };
        return e.usePlugin = function (t, i, n) {

        }, e.plugins = [], e;
    }();
    var CallbackType;
    !function (e) {
        e[e.Var = 0] = "Var", e[e.All = 1] = "All";
    }(CallbackType || (CallbackType = {}));
    var CepRule = function () {
        eval();
    }();
    Collector.usePlugin(CepRule, "cep");

    exports.Collector = Collector;
})()
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":true}: code

```
!function(){var Collector=function(){var e=function(e){};return e.usePlugin=function(e,e,e){},e.plugins=[],e}(),CallbackType;!function(e){e[e.Var=0]="Var",e[e.All=1]="All"}(CallbackType||(CallbackType={}));var CepRule=function(){eval()}();Collector.usePlugin(CepRule,"cep"),exports.Collector=Collector}();
```
