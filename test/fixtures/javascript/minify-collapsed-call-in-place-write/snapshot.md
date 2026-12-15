## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] {[15,16] }[16,17] ;[17,18] ([19,20] function[20,28] ([29,30] name[30,36] )[36,37] {[38,39] var[41,44] name[45,56] ,[56,57] name[58,65] ;[65,66] name[68,75] =[76,77] name[78,82] ([82,83] num[83,86] )[86,87] ;[87,88] name[90,101] =[102,103] ([104,105] function[105,113] ([114,115] )[115,116] {[117,118] function[121,129] name[130,141] ([141,142] name[142,146] )[146,147] {[148,149] this[153,157] .[157,158] name[158,162] =[163,164] name[165,172] ([172,173] name[173,177] )[177,178] ;[178,179] }[182,183] name[186,197] .[197,198] name[198,207] .[207,208] name[208,211] =[212,213] function[214,222] ([223,224] )[224,225] {[226,227] return[231,237] this[238,242] .[242,243] name[243,247] ;[247,248] }[251,252] ;[252,253] return[256,262] name[263,274] ;[274,275] }[277,278] )[278,279] ([279,280] )[280,281] ;[281,282] name[284,290] .[290,291] name[291,298] =[299,300] name[301,312] ;[312,313] }[314,315] )[315,316] ([316,317] name[317,325] )[325,326] ;[326,327] function[328,336] name[337,341] ([341,342] name[342,344] )[344,345] {[346,347] return[349,355] function[356,364] ([365,366] name[366,370] )[370,371] {[372,373] return[376,382] name[383,387] +/-[388,389] name[390,392] ;[392,393] }[395,396] ;[396,397] }[398,399] name[400,407] .[407,408] name[408,411] ([411,412] new[412,415] name[416,424] .[424,425] name[425,432] ([432,433] num[433,434] )[434,435] .[435,436] name[436,439] ([439,440] )[440,441] )[441,442] ;[442,443] end=444
```

## parses: tree

```
Program[0,444] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,12] name="exported"
      init: ObjectExpression[15,17]
  body[1]: ExpressionStatement[19,327]
    expression: CallExpression[19,326]
      callee: FunctionExpression[20,315]
        params: Identifier[30,36] name="module"
        body: BlockStatement[38,315]
          body[0]: VariableDeclaration[41,66] kind="var"
            declarations[0]: VariableDeclarator[45,56]
              id: Identifier[45,56] name="UnicodeTrie"
            declarations[1]: VariableDeclarator[58,65]
              id: Identifier[58,65] name="inflate"
          body[1]: ExpressionStatement[68,88]
            expression: AssignmentExpression[68,87] operator="="
              left: Identifier[68,75] name="inflate"
              right: CallExpression[78,87]
                callee: Identifier[78,82] name="load"
                arguments: Literal[83,86] value=311 raw="311"
          body[2]: ExpressionStatement[90,282]
            expression: AssignmentExpression[90,281] operator="="
              left: Identifier[90,101] name="UnicodeTrie"
              right: CallExpression[104,281]
                callee: FunctionExpression[105,278]
                  body: BlockStatement[117,278]
                    body[0]: FunctionDeclaration[121,183]
                      id: Identifier[130,141] name="UnicodeTrie"
                      params: Identifier[142,146] name="data"
                      body: BlockStatement[148,183]
                        body: ExpressionStatement[153,179]
                          expression: AssignmentExpression[153,178] operator="="
                            left: MemberExpression[153,162]
                              object: ThisExpression[153,157]
                              property: Identifier[158,162] name="data"
                            right: CallExpression[165,178]
                              callee: Identifier[165,172] name="inflate"
                              arguments: Identifier[173,177] name="data"
                    body[1]: ExpressionStatement[186,253]
                      expression: AssignmentExpression[186,252] operator="="
                        left: MemberExpression[186,211]
                          object: MemberExpression[186,207]
                            object: Identifier[186,197] name="UnicodeTrie"
                            property: Identifier[198,207] name="prototype"
                          property: Identifier[208,211] name="get"
                        right: FunctionExpression[214,252]
                          body: BlockStatement[226,252]
                            body: ReturnStatement[231,248]
                              argument: MemberExpression[238,247]
                                object: ThisExpression[238,242]
                                property: Identifier[243,247] name="data"
                    body[2]: ReturnStatement[256,275]
                      argument: Identifier[263,274] name="UnicodeTrie"
          body[3]: ExpressionStatement[284,313]
            expression: AssignmentExpression[284,312] operator="="
              left: MemberExpression[284,298]
                object: Identifier[284,290] name="module"
                property: Identifier[291,298] name="exports"
              right: Identifier[301,312] name="UnicodeTrie"
      arguments: Identifier[317,325] name="exported"
  body[2]: FunctionDeclaration[328,399]
    id: Identifier[337,341] name="load"
    params: Identifier[342,344] name="id"
    body: BlockStatement[346,399]
      body: ReturnStatement[349,397]
        argument: FunctionExpression[356,396]
          params: Identifier[366,370] name="data"
          body: BlockStatement[372,396]
            body: ReturnStatement[376,393]
              argument: BinaryExpression[383,392] operator="+"
                left: Identifier[383,387] name="data"
                right: Identifier[390,392] name="id"
  body[3]: ExpressionStatement[400,443]
    expression: CallExpression[400,442]
      callee: MemberExpression[400,411]
        object: Identifier[400,407] name="console"
        property: Identifier[408,411] name="log"
      arguments: CallExpression[412,441]
        callee: MemberExpression[412,439]
          object: NewExpression[412,435]
            callee: MemberExpression[416,432]
              object: Identifier[416,424] name="exported"
              property: Identifier[425,432] name="exports"
            arguments: Literal[433,434] value=1 raw="1"
          property: Identifier[436,439] name="get"
```

## prints {"mode":"beautify"}: code

```
var exported = {};
(
  function(module) {
    var UnicodeTrie, inflate;
    inflate = load(311);
    UnicodeTrie =
      function() {
        function UnicodeTrie(data) {
          this.data = inflate(data);
        }
        UnicodeTrie.prototype.get =
          function() {
            return this.data;
          };
        return UnicodeTrie;
      }();
    module.exports = UnicodeTrie;
  }
)(exported);
function load(id) {
  return function(data) {
    return data + id;
  };
}
console.log(new exported.exports(1).get());
```

## prints {"mode":"minify"}: code

```
var exported={};(function(module){var UnicodeTrie,inflate;inflate=load(311);UnicodeTrie=function(){function UnicodeTrie(data){this.data=inflate(data)}UnicodeTrie.prototype.get=function(){return this.data};return UnicodeTrie}();module.exports=UnicodeTrie})(exported);function load(id){return function(data){return data+id}}console.log(new exported.exports(1).get());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var exported={};(function(module){var inflate=load(311);module.exports=function(){function UnicodeTrie(data){this.data=inflate(data)}return UnicodeTrie.prototype.get=function(){return this.data},UnicodeTrie}()})(exported);function load(id){return function(data){return data+id}}console.log(new exported.exports(1).get());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var exported={};(function(module){var inflate=load(311);module.exports=function(){function UnicodeTrie(data){this.data=inflate(data)}return UnicodeTrie.prototype.get=function(){return this.data},UnicodeTrie}()})(exported);function load(id){return function(data){return data+id}}console.log(new exported.exports(1).get());
```

## prints {"mode":"copy"}: code

```
var exported = {};
(function (module) {
	var UnicodeTrie, inflate;
	inflate = load(311);
	UnicodeTrie = (function () {
		function UnicodeTrie(data) {
			this.data = inflate(data);
		}
		UnicodeTrie.prototype.get = function () {
			return this.data;
		};
		return UnicodeTrie;
	})();
	module.exports = UnicodeTrie;
})(exported);
function load(id) {
	return function (data) {
		return data + id;
	};
}
console.log(new exported.exports(1).get());

```
