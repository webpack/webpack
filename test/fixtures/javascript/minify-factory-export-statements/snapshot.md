## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="make" )[37,38] ;[38,39] const[41,46] name[47,50] =[51,52] {[53,54] name[57,60] :[60,61] function[62,70] ([71,72] )[72,73] {[74,75] return[79,85] num[86,87] ;[87,88] }[91,92] }[94,95] ;[95,96] return[98,104] ([105,106] )[106,107] =>[108,110] name[111,114] .[114,115] name[115,118] ([118,119] )[119,120] ;[120,121] }[122,123] export[124,130] default[131,138] name[139,143] ([143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: FunctionDeclaration[0,123]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,123]
      body[0]: ExpressionStatement[19,39]
        expression: CallExpression[19,38]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,37] value="make" raw="\"make\""
      body[1]: VariableDeclaration[41,96] kind="const"
        declarations: VariableDeclarator[47,95]
          id: Identifier[47,50] name="api"
          init: ObjectExpression[53,95]
            properties: Property[57,92] kind="init"
              key: Identifier[57,60] name="run"
              value: FunctionExpression[62,92]
                body: BlockStatement[74,92]
                  body: ReturnStatement[79,88]
                    argument: Literal[86,87] value=1 raw="1"
      body[2]: ReturnStatement[98,121]
        argument: ArrowFunctionExpression[105,120] expression
          body: CallExpression[111,120]
            callee: MemberExpression[111,118]
              object: Identifier[111,114] name="api"
              property: Identifier[115,118] name="run"
  body[1]: ExportDefaultDeclaration[124,146]
    declaration: CallExpression[139,145]
      callee: Identifier[139,143] name="make"
```

## prints {"mode":"beautify"}: code

```
function make() {
  console.log("make");
  const api = {
    run: function () {
      return 1;
    },
  };
  return () => api.run();
}
export default make();
```

## prints {"mode":"minify"}: code

```
function make(){console.log("make");const api={run:function(){return 1}};return()=>api.run()}export default make();
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"module":true}: code

```
export default(function(){console.log("make");return()=>1}());
```

## prints {"mode":"copy"}: code

```
function make() {
	console.log("make");
	const api = {
		run: function () {
			return 1;
		}
	};
	return () => api.run();
}
export default make();

```
