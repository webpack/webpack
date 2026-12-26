## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,28] =[29,30] {[31,32] name[35,38] :[38,39] function[40,48] ([49,50] name[50,55] )[55,56] {[57,58] return[62,68] name[69,74] ;[74,75] }[78,79] }[81,82] ;[82,83] return[85,91] ([92,93] )[93,94] =>[95,97] name[98,101] .[101,102] name[102,105] ([105,106] num[106,107] )[107,108] ;[108,109] }[110,111] export[112,118] default[119,126] name[127,131] ([131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: FunctionDeclaration[0,111]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,111]
      body[0]: VariableDeclaration[19,83] kind="const"
        declarations: VariableDeclarator[25,82]
          id: Identifier[25,28] name="api"
          init: ObjectExpression[31,82]
            properties: Property[35,79] kind="init"
              key: Identifier[35,38] name="run"
              value: FunctionExpression[40,79]
                params: Identifier[50,55] name="value"
                body: BlockStatement[57,79]
                  body: ReturnStatement[62,75]
                    argument: Identifier[69,74] name="value"
      body[1]: ReturnStatement[85,109]
        argument: ArrowFunctionExpression[92,108] expression
          body: CallExpression[98,108]
            callee: MemberExpression[98,105]
              object: Identifier[98,101] name="api"
              property: Identifier[102,105] name="run"
            arguments: Literal[106,107] value=1 raw="1"
  body[1]: ExportDefaultDeclaration[112,134]
    declaration: CallExpression[127,133]
      callee: Identifier[127,131] name="make"
```

## prints {"mode":"beautify"}: code

```
function make() {
  const api = {
    run: function (value) {
      return value;
    },
  };
  return () => api.run(1);
}
export default make();
```

## prints {"mode":"minify"}: code

```
function make(){const api={run:function(value){return value}};return()=>api.run(1)}export default make();
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"module":true}: code

```
export default()=>1;
```

## prints {"mode":"copy"}: code

```
function make() {
	const api = {
		run: function (value) {
			return value;
		}
	};
	return () => api.run(1);
}
export default make();

```
