## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] )[14,15] =>[16,18] num[19,20] ;[20,21] function[22,30] name[31,37] ([37,38] )[38,39] {[40,41] return[43,49] num[50,51] ;[51,52] }[53,54] export[55,61] default[62,69] name[70,74] ([74,75] )[75,76] ;[76,77] export[78,84] {[85,86] name[87,93] }[94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,10] name="make"
      init: ArrowFunctionExpression[13,20] expression
        body: Literal[19,20] value=1 raw="1"
  body[1]: FunctionDeclaration[22,54]
    id: Identifier[31,37] name="create"
    body: BlockStatement[40,54]
      body: ReturnStatement[43,52]
        argument: Literal[50,51] value=2 raw="2"
  body[2]: ExportDefaultDeclaration[55,77]
    declaration: CallExpression[70,76]
      callee: Identifier[70,74] name="make"
  body[3]: ExportNamedDeclaration[78,96]
    specifiers: ExportSpecifier[87,93]
      local: Identifier[87,93] name="create"
      exported: Identifier[87,93] name="create"
```

## prints {"mode":"beautify"}: code

```
const make = () => 1;
function create() {
  return 2;
}
export default make();
export { create };
```

## prints {"mode":"minify"}: code

```
const make=()=>1;function create(){return 2}export default make();export{create};
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"module":true}: code

```
function create(){return 2}export default 1;export{create};
```

## prints {"mode":"copy"}: code

```
const make = () => 1;
function create() {
	return 2;
}
export default make();
export { create };

```
