## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,22] ,[22,23] name[24,30] )[30,31] {[32,33] return[35,41] [[42,43] name[43,49] &&[50,52] name[53,59] .[59,60] name[60,64] ,[64,65] name[66,70] .[70,71] name[71,75] ][75,76] .[76,77] name[77,83] ([83,84] name[84,88] .[88,89] name[89,95] )[95,96] ;[96,97] }[98,99] function[100,108] name[109,113] ([113,114] )[114,115] {[116,117] const[119,124] name[125,129] =[130,131] {[132,133] name[134,138] :[138,139] string[140,147|141,146]="items" ,[147,148] name[149,155] :[155,156] [[157,158] ][158,159] }[160,161] ;[161,162] const[164,169] name[170,176] =[177,178] null[179,183] ;[183,184] const[186,191] name[192,198] =[199,200] name[201,209] ([209,210] name[210,214] ,[214,215] name[216,222] )[222,223] ;[223,224] name[226,233] .[233,234] name[234,237] ([237,238] name[238,244] )[244,245] ;[245,246] }[247,248] name[249,253] ([253,254] )[254,255] ;[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,17] name="describe"
    params[0]: Identifier[18,22] name="item"
    params[1]: Identifier[24,30] name="parent"
    body: BlockStatement[32,99]
      body: ReturnStatement[35,97]
        argument: CallExpression[42,96]
          callee: MemberExpression[42,83]
            object: ArrayExpression[42,76]
              elements[0]: LogicalExpression[43,64] operator="&&"
                left: Identifier[43,49] name="parent"
                right: MemberExpression[53,64]
                  object: Identifier[53,59] name="parent"
                  property: Identifier[60,64] name="name"
              elements[1]: MemberExpression[66,75]
                object: Identifier[66,70] name="item"
                property: Identifier[71,75] name="name"
            property: Identifier[77,83] name="concat"
          arguments: MemberExpression[84,95]
            object: Identifier[84,88] name="item"
            property: Identifier[89,95] name="values"
  body[1]: FunctionDeclaration[100,248]
    id: Identifier[109,113] name="show"
    body: BlockStatement[116,248]
      body[0]: VariableDeclaration[119,162] kind="const"
        declarations: VariableDeclarator[125,161]
          id: Identifier[125,129] name="item"
          init: ObjectExpression[132,161]
            properties[0]: Property[134,147] kind="init"
              key: Identifier[134,138] name="name"
              value: Literal[140,147] value="items" raw="\"items\""
            properties[1]: Property[149,159] kind="init"
              key: Identifier[149,155] name="values"
              value: ArrayExpression[157,159]
      body[1]: VariableDeclaration[164,184] kind="const"
        declarations: VariableDeclarator[170,183]
          id: Identifier[170,176] name="parent"
          init: Literal[179,183] raw="null"
      body[2]: VariableDeclaration[186,224] kind="const"
        declarations: VariableDeclarator[192,223]
          id: Identifier[192,198] name="result"
          init: CallExpression[201,223]
            callee: Identifier[201,209] name="describe"
            arguments[0]: Identifier[210,214] name="item"
            arguments[1]: Identifier[216,222] name="parent"
      body[3]: ExpressionStatement[226,246]
        expression: CallExpression[226,245]
          callee: MemberExpression[226,237]
            object: Identifier[226,233] name="console"
            property: Identifier[234,237] name="log"
          arguments: Identifier[238,244] name="result"
  body[2]: ExpressionStatement[249,256]
    expression: CallExpression[249,255]
      callee: Identifier[249,253] name="show"
```

## prints {"mode":"beautify"}: code

```
function describe(item, parent) {
  return [parent && parent.name, item.name].concat(item.values);
}
function show() {
  const item = { name: "items", values: [] };
  const parent = null;
  const result = describe(item, parent);
  console.log(result);
}
show();
```

## prints {"mode":"minify"}: code

```
function describe(item,parent){return[parent&&parent.name,item.name].concat(item.values)}function show(){const item={name:"items",values:[]};const parent=null;const result=describe(item,parent);console.log(result)}show();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log([null,"items"]);
```

## prints {"mode":"copy"}: code

```
function describe(item, parent) {
	return [parent && parent.name, item.name].concat(item.values);
}
function show() {
	const item = { name: "items", values: [] };
	const parent = null;
	const result = describe(item, parent);
	console.log(result);
}
show();

```
