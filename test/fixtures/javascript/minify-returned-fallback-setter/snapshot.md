## tokenizes: tokens

```
var[0,3] name[4,10] ;[10,11] var[12,15] name[16,20] =[21,22] ([23,24] function[24,32] ([33,34] )[34,35] {[36,37] return[39,45] name[46,49] ;[49,50] function[52,60] name[61,65] ([65,66] name[66,71] )[71,72] {[73,74] var[77,80] name[81,89] =[90,91] name[92,97] .[97,98] name[98,103] ;[103,104] if[107,109] ([110,111] name[111,119] )[119,120] return[121,127] name[128,136] ;[136,137] return[140,146] name[147,152] ;[152,153] }[155,156] function[158,166] name[167,170] ([170,171] name[171,176] )[176,177] {[178,179] name[182,188] =[189,190] ([191,192] )[192,193] =>[194,196] name[197,202] =[203,204] null[205,209] ;[209,210] return[213,219] name[220,224] ([224,225] name[225,230] )[230,231] ;[231,232] }[234,235] }[236,237] )[237,238] ([238,239] )[239,240] ;[240,241] name[242,249] .[249,250] name[250,253] ([253,254] name[254,258] ([258,259] {[259,260] name[261,264] name[265,270] ([270,271] )[271,272] {[273,274] name[275,281] ([281,282] )[282,283] ;[283,284] return[285,291] false[292,297] ;[297,298] }[299,300] ,[300,301] name[302,304] :[304,305] num[306,307] }[308,309] )[309,310] .[310,311] name[311,313] )[313,314] ;[314,315] end=316
```

## parses: tree

```
Program[0,316] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,10] name="change"
  body[1]: VariableDeclaration[12,241] kind="var"
    declarations: VariableDeclarator[16,240]
      id: Identifier[16,20] name="show"
      init: CallExpression[23,240]
        callee: FunctionExpression[24,237]
          body: BlockStatement[36,237]
            body[0]: ReturnStatement[39,50]
              argument: Identifier[46,49] name="run"
            body[1]: FunctionDeclaration[52,156]
              id: Identifier[61,65] name="pick"
              params: Identifier[66,71] name="value"
              body: BlockStatement[73,156]
                body[0]: VariableDeclaration[77,104] kind="var"
                  declarations: VariableDeclarator[81,103]
                    id: Identifier[81,89] name="property"
                    init: MemberExpression[92,103]
                      object: Identifier[92,97] name="value"
                      property: Identifier[98,103] name="label"
                body[1]: IfStatement[107,137]
                  test: Identifier[111,119] name="property"
                  consequent: ReturnStatement[121,137]
                    argument: Identifier[128,136] name="property"
                body[2]: ReturnStatement[140,153]
                  argument: Identifier[147,152] name="value"
            body[2]: FunctionDeclaration[158,235]
              id: Identifier[167,170] name="run"
              params: Identifier[171,176] name="input"
              body: BlockStatement[178,235]
                body[0]: ExpressionStatement[182,210]
                  expression: AssignmentExpression[182,209] operator="="
                    left: Identifier[182,188] name="change"
                    right: ArrowFunctionExpression[191,209] expression
                      body: AssignmentExpression[197,209] operator="="
                        left: Identifier[197,202] name="input"
                        right: Literal[205,209] raw="null"
                body[1]: ReturnStatement[213,232]
                  argument: CallExpression[220,231]
                    callee: Identifier[220,224] name="pick"
                    arguments: Identifier[225,230] name="input"
  body[2]: ExpressionStatement[242,315]
    expression: CallExpression[242,314]
      callee: MemberExpression[242,253]
        object: Identifier[242,249] name="console"
        property: Identifier[250,253] name="log"
      arguments: MemberExpression[254,313]
        object: CallExpression[254,310]
          callee: Identifier[254,258] name="show"
          arguments: ObjectExpression[259,309]
            properties[0]: Property[261,300] kind="get"
              key: Identifier[265,270] name="label"
              value: FunctionExpression[270,300]
                body: BlockStatement[273,300]
                  body[0]: ExpressionStatement[275,284]
                    expression: CallExpression[275,283]
                      callee: Identifier[275,281] name="change"
                  body[1]: ReturnStatement[285,298]
                    argument: Literal[292,297] value=false raw="false"
            properties[1]: Property[302,307] kind="init"
              key: Identifier[302,304] name="id"
              value: Literal[306,307] value=3 raw="3"
        property: Identifier[311,313] name="id"
```

## prints {"mode":"beautify"}: code

```
var change;
var show =
  function () {
    return run;
    function pick(value) {
      var property = value.label;
      if (property) return property;
      return value;
    }
    function run(input) {
      change = () => input = null;
      return pick(input);
    }
  }();
console.log(
  show({
    get label() {
      change();
      return false;
    },
    id: 3,
  })
    .id
);
```

## prints {"mode":"minify"}: code

```
var change;var show=function(){return run;function pick(value){var property=value.label;if(property)return property;return value}function run(input){change=()=>input=null;return pick(input)}}();console.log(show({get label(){change();return false},id:3}).id);
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
var change,show=function(n){return change=()=>n=null,function(n){return n.label||n}(n)};console.log(show({get label(){return change(),!1},id:3}).id);
```

## prints {"mode":"copy"}: code

```
var change;
var show = (function () {
	return run;
	function pick(value) {
		var property = value.label;
		if (property) return property;
		return value;
	}
	function run(input) {
		change = () => input = null;
		return pick(input);
	}
})();
console.log(show({ get label() { change(); return false; }, id: 3 }).id);

```
