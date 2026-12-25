## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] {[15,16] }[16,17] ;[17,18] !/~[19,20] ([20,21] function[21,29] ([30,31] name[31,38] )[38,39] {[40,41] name[43,51] .[51,52] name[52,57] =[58,59] name[60,67] ([67,68] )[68,69] ;[69,70] }[71,72] )[72,73] ([73,74] function[74,82] ([83,84] )[84,85] {[86,87] var[89,92] name[93,100] =[101,102] {[103,104] name[107,110] :[110,111] function[112,120] ([121,122] )[122,123] {[124,125] var[129,132] name[133,138] =[139,140] name[145,154] .[154,155] name[155,161] </>/<=/>=[162,163] num[164,165] &&[166,168] void[169,173] num[174,175] ==/!=/===/!==[176,179] name[180,189] [[189,190] num[190,191] ][191,192] ?[193,194] name[195,204] [[204,205] num[205,206] ][206,207] :[208,209] num[210,211] ;[211,212] return[216,222] name[223,228] ;[228,229] }[232,233] }[235,236] ;[236,237] return[239,245] name[246,253] ;[253,254] }[255,256] )[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,279] .[279,280] name[280,285] .[285,286] name[286,289] ([289,290] )[290,291] ,[291,292] name[293,301] .[301,302] name[302,307] .[307,308] name[308,311] ([311,312] num[312,313] )[313,314] ,[314,315] name[316,324] .[324,325] name[325,330] .[330,331] name[331,334] .[334,335] name[335,341] )[341,342] ;[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,12] name="exported"
      init: ObjectExpression[15,17]
  body[1]: ExpressionStatement[19,258]
    expression: UnaryExpression[19,257] prefix operator="!"
      argument: CallExpression[20,257]
        callee: FunctionExpression[21,72]
          params: Identifier[31,38] name="factory"
          body: BlockStatement[40,72]
            body: ExpressionStatement[43,70]
              expression: AssignmentExpression[43,69] operator="="
                left: MemberExpression[43,57]
                  object: Identifier[43,51] name="exported"
                  property: Identifier[52,57] name="value"
                right: CallExpression[60,69]
                  callee: Identifier[60,67] name="factory"
        arguments: FunctionExpression[74,256]
          body: BlockStatement[86,256]
            body[0]: VariableDeclaration[89,237] kind="var"
              declarations: VariableDeclarator[93,236]
                id: Identifier[93,100] name="helpers"
                init: ObjectExpression[103,236]
                  properties: Property[107,233] kind="init"
                    key: Identifier[107,110] name="get"
                    value: FunctionExpression[112,233]
                      body: BlockStatement[124,233]
                        body[0]: VariableDeclaration[129,212] kind="var"
                          declarations: VariableDeclarator[133,211]
                            id: Identifier[133,138] name="value"
                            init: ConditionalExpression[145,211]
                              test: LogicalExpression[145,192] operator="&&"
                                left: BinaryExpression[145,165] operator=">"
                                  left: MemberExpression[145,161]
                                    object: Identifier[145,154] name="arguments"
                                    property: Identifier[155,161] name="length"
                                  right: Literal[164,165] value=0 raw="0"
                                right: BinaryExpression[169,192] operator="!=="
                                  left: UnaryExpression[169,175] prefix operator="void"
                                    argument: Literal[174,175] value=0 raw="0"
                                  right: MemberExpression[180,192] computed
                                    object: Identifier[180,189] name="arguments"
                                    property: Literal[190,191] value=0 raw="0"
                              consequent: MemberExpression[195,207] computed
                                object: Identifier[195,204] name="arguments"
                                property: Literal[205,206] value=0 raw="0"
                              alternate: Literal[210,211] value=0 raw="0"
                        body[1]: ReturnStatement[216,229]
                          argument: Identifier[223,228] name="value"
            body[1]: ReturnStatement[239,254]
              argument: Identifier[246,253] name="helpers"
  body[2]: ExpressionStatement[259,343]
    expression: CallExpression[259,342]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments[0]: CallExpression[271,291]
        callee: MemberExpression[271,289]
          object: MemberExpression[271,285]
            object: Identifier[271,279] name="exported"
            property: Identifier[280,285] name="value"
          property: Identifier[286,289] name="get"
      arguments[1]: CallExpression[293,314]
        callee: MemberExpression[293,311]
          object: MemberExpression[293,307]
            object: Identifier[293,301] name="exported"
            property: Identifier[302,307] name="value"
          property: Identifier[308,311] name="get"
        arguments: Literal[312,313] value=5 raw="5"
      arguments[2]: MemberExpression[316,341]
        object: MemberExpression[316,334]
          object: MemberExpression[316,330]
            object: Identifier[316,324] name="exported"
            property: Identifier[325,330] name="value"
          property: Identifier[331,334] name="get"
        property: Identifier[335,341] name="length"
```

## prints {"mode":"beautify"}: code

```
var exported = {};
!function (factory) {
  exported.value = factory();
}(function () {
  var helpers = {
    get: function () {
      var value =
        arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return value;
    },
  };
  return helpers;
});
console.log(
  exported.value.get(),
  exported.value.get(5),
  exported.value.get.length
);
```

## prints {"mode":"minify"}: code

```
var exported={};!function(factory){exported.value=factory()}(function(){var helpers={get:function(){var value=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return value}};return helpers});console.log(exported.value.get(),exported.value.get(5),exported.value.get.length);
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":{},"ecma":2020}: code

```
var exported={};exported.value={get:function(e=0){return e}},console.log(exported.value.get(),exported.value.get(5),exported.value.get.length);
```

## prints {"mode":"copy"}: code

```
var exported = {};
!(function (factory) {
	exported.value = factory();
})(function () {
	var helpers = {
		get: function () {
			var value =
				arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
			return value;
		}
	};
	return helpers;
});
console.log(exported.value.get(), exported.value.get(5), exported.value.get.length);

```
