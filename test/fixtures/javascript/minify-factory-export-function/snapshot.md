## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,28] =[29,30] {[31,32] name[35,38] :[38,39] function[40,48] ([49,50] )[50,51] {[52,53] return[57,63] this[64,68] ==/!=/===/!==[69,72] name[73,76] ;[76,77] }[80,81] }[83,84] ;[84,85] return[87,93] function[94,102] ([103,104] )[104,105] {[106,107] return[110,116] name[117,120] .[120,121] name[121,124] ([124,125] )[125,126] ;[126,127] }[129,130] ;[130,131] }[132,133] export[134,140] default[141,148] name[149,153] ([153,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: FunctionDeclaration[0,133]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,133]
      body[0]: VariableDeclaration[19,85] kind="const"
        declarations: VariableDeclarator[25,84]
          id: Identifier[25,28] name="api"
          init: ObjectExpression[31,84]
            properties: Property[35,81] kind="init"
              key: Identifier[35,38] name="run"
              value: FunctionExpression[40,81]
                body: BlockStatement[52,81]
                  body: ReturnStatement[57,77]
                    argument: BinaryExpression[64,76] operator="==="
                      left: ThisExpression[64,68]
                      right: Identifier[73,76] name="api"
      body[1]: ReturnStatement[87,131]
        argument: FunctionExpression[94,130]
          body: BlockStatement[106,130]
            body: ReturnStatement[110,127]
              argument: CallExpression[117,126]
                callee: MemberExpression[117,124]
                  object: Identifier[117,120] name="api"
                  property: Identifier[121,124] name="run"
  body[1]: ExportDefaultDeclaration[134,156]
    declaration: CallExpression[149,155]
      callee: Identifier[149,153] name="make"
```

## prints {"mode":"beautify"}: code

```
function make() {
  const api = {
    run: function () {
      return this === api;
    },
  };
  return function () {
    return api.run();
  };
}
export default make();
```

## prints {"mode":"minify"}: code

```
function make(){const api={run:function(){return this===api}};return function(){return api.run()}}export default make();
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"module":true}: code

```
export default(function(){let api={run:function(){return this===api}};return function(){return api.run()}}());
```

## prints {"mode":"copy"}: code

```
function make() {
	const api = {
		run: function () {
			return this === api;
		}
	};
	return function () {
		return api.run();
	};
}
export default make();

```
