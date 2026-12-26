## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] const[19,24] name[25,28] =[29,30] {[31,32] name[33,36] :[36,37] ([38,39] )[39,40] =>[41,43] name[44,53] .[53,54] name[54,60] }[61,62] ;[62,63] return[65,71] ([72,73] )[73,74] =>[75,77] name[78,81] .[81,82] name[82,85] ([85,86] )[86,87] ;[87,88] }[89,90] export[91,97] default[98,105] name[106,110] ([110,111] )[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: FunctionDeclaration[0,90]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,90]
      body[0]: VariableDeclaration[19,63] kind="const"
        declarations: VariableDeclarator[25,62]
          id: Identifier[25,28] name="api"
          init: ObjectExpression[31,62]
            properties: Property[33,60] kind="init"
              key: Identifier[33,36] name="run"
              value: ArrowFunctionExpression[38,60] expression
                body: MemberExpression[44,60]
                  object: Identifier[44,53] name="arguments"
                  property: Identifier[54,60] name="length"
      body[1]: ReturnStatement[65,88]
        argument: ArrowFunctionExpression[72,87] expression
          body: CallExpression[78,87]
            callee: MemberExpression[78,85]
              object: Identifier[78,81] name="api"
              property: Identifier[82,85] name="run"
  body[1]: ExportDefaultDeclaration[91,113]
    declaration: CallExpression[106,112]
      callee: Identifier[106,110] name="make"
```

## prints {"mode":"beautify"}: code

```
function make() {
  const api = { run: () => arguments.length };
  return () => api.run();
}
export default make();
```

## prints {"mode":"minify"}: code

```
function make(){const api={run:()=>arguments.length};return()=>api.run()}export default make();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":true}: code

```
export default(function(){let api={run:()=>arguments.length};return()=>api.run()}());
```

## prints {"mode":"copy"}: code

```
function make() {
	const api = { run: () => arguments.length };
	return () => api.run();
}
export default make();

```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
export default(function(){let api={run:()=>arguments.length};return()=>api.run()}());
```

## prints {"mode":"minify","compress":{"arrows":false,"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
export default(function(){let api={run:()=>arguments.length};return()=>api.run()}());
```
