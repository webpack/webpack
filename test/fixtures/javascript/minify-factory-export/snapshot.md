## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,28] =[29,30] {[31,32] name[35,38] :[38,39] function[40,48] ([49,50] )[50,51] {[52,53] return[57,63] this[64,68] .[68,69] name[69,74] ([74,75] )[75,76] ;[76,77] }[80,81] ,[81,82] name[85,90] :[90,91] function[92,100] ([101,102] )[102,103] {[104,105] return[109,115] num[116,118] ;[118,119] }[122,123] }[125,126] ;[126,127] return[129,135] ([136,137] )[137,138] =>[139,141] name[142,145] .[145,146] name[146,149] ([149,150] )[150,151] ;[151,152] }[153,154] export[155,161] default[162,169] name[170,174] ([174,175] )[175,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: FunctionDeclaration[0,154]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,154]
      body[0]: VariableDeclaration[19,127] kind="const"
        declarations: VariableDeclarator[25,126]
          id: Identifier[25,28] name="api"
          init: ObjectExpression[31,126]
            properties[0]: Property[35,81] kind="init"
              key: Identifier[35,38] name="run"
              value: FunctionExpression[40,81]
                body: BlockStatement[52,81]
                  body: ReturnStatement[57,77]
                    argument: CallExpression[64,76]
                      callee: MemberExpression[64,74]
                        object: ThisExpression[64,68]
                        property: Identifier[69,74] name="value"
            properties[1]: Property[85,123] kind="init"
              key: Identifier[85,90] name="value"
              value: FunctionExpression[92,123]
                body: BlockStatement[104,123]
                  body: ReturnStatement[109,119]
                    argument: Literal[116,118] value=42 raw="42"
      body[1]: ReturnStatement[129,152]
        argument: ArrowFunctionExpression[136,151] expression
          body: CallExpression[142,151]
            callee: MemberExpression[142,149]
              object: Identifier[142,145] name="api"
              property: Identifier[146,149] name="run"
  body[1]: ExportDefaultDeclaration[155,177]
    declaration: CallExpression[170,176]
      callee: Identifier[170,174] name="make"
```

## prints {"mode":"beautify"}: code

```
function make() {
  const api = {
    run: function () {
      return this.value();
    },
    value: function () {
      return 42;
    },
  };
  return () => api.run();
}
export default make();
```

## prints {"mode":"minify"}: code

```
function make(){const api={run:function(){return this.value()},value:function(){return 42}};return()=>api.run()}export default make();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":true}: code

```
let api;export default(api={run:function(){return this.value()},value:function(){return 42}},()=>api.run());
```

## prints {"mode":"copy"}: code

```
function make() {
	const api = {
		run: function () {
			return this.value();
		},
		value: function () {
			return 42;
		}
	};
	return () => api.run();
}
export default make();

```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
export default(api=>()=>api.run())({run:function(){return this.value()},value:function(){return 42}});
```

## prints {"mode":"minify","compress":{"arrows":false,"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
let api;export default(api={run:function(){return this.value()},value:function(){return 42}},()=>api.run());
```
