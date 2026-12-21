## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] const[21,26] name[27,31] =[32,33] name[34,37] =>[38,40] name[41,45] =>[46,48] name[49,53] [[53,54] name[54,57] ][57,58] ;[58,59] const[61,66] name[67,71] =[72,73] name[74,78] ([78,79] string[79,85|80,84]="item" )[85,86] ;[86,87] const[89,94] name[95,100] =[101,102] name[103,107] ([107,108] {[108,109] name[110,114] :[114,115] num[116,119] }[120,121] )[121,122] ;[122,123] name[125,132] .[132,133] name[133,136] ([136,137] name[137,142] )[142,143] ;[143,144] }[145,146] name[147,153] ([153,154] )[154,155] ;[155,156] name[157,163] ([163,164] )[164,165] ;[165,166] end=167
```

## parses: tree

```
Program[0,167] sourceType="module"
  body[0]: FunctionDeclaration[0,146]
    id: Identifier[9,15] name="select"
    body: BlockStatement[18,146]
      body[0]: VariableDeclaration[21,59] kind="const"
        declarations: VariableDeclarator[27,58]
          id: Identifier[27,31] name="make"
          init: ArrowFunctionExpression[34,58] expression
            params: Identifier[34,37] name="key"
            body: ArrowFunctionExpression[41,58] expression
              params: Identifier[41,45] name="data"
              body: MemberExpression[49,58] computed
                object: Identifier[49,53] name="data"
                property: Identifier[54,57] name="key"
      body[1]: VariableDeclaration[61,87] kind="const"
        declarations: VariableDeclarator[67,86]
          id: Identifier[67,71] name="read"
          init: CallExpression[74,86]
            callee: Identifier[74,78] name="make"
            arguments: Literal[79,85] value="item" raw="\"item\""
      body[2]: VariableDeclaration[89,123] kind="const"
        declarations: VariableDeclarator[95,122]
          id: Identifier[95,100] name="value"
          init: CallExpression[103,122]
            callee: Identifier[103,107] name="read"
            arguments: ObjectExpression[108,121]
              properties: Property[110,119] kind="init"
                key: Identifier[110,114] name="item"
                value: Literal[116,119] value=100 raw="100"
      body[3]: ExpressionStatement[125,144]
        expression: CallExpression[125,143]
          callee: MemberExpression[125,136]
            object: Identifier[125,132] name="console"
            property: Identifier[133,136] name="log"
          arguments: Identifier[137,142] name="value"
  body[1]: ExpressionStatement[147,156]
    expression: CallExpression[147,155]
      callee: Identifier[147,153] name="select"
  body[2]: ExpressionStatement[157,166]
    expression: CallExpression[157,165]
      callee: Identifier[157,163] name="select"
```

## prints {"mode":"beautify"}: code

```
function select() {
  const make = (key) => (data) => data[key];
  const read = make("item");
  const value = read({ item: 100 });
  console.log(value);
}
select();
select();
```

## prints {"mode":"minify"}: code

```
function select(){const make=key=>data=>data[key];const read=make("item");const value=read({item:100});console.log(value)}select();select();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function select(){console.log(100)}select();select();
```

## prints {"mode":"copy"}: code

```
function select() {
	const make = key => data => data[key];
	const read = make("item");
	const value = read({ item: 100 });
	console.log(value);
}
select();
select();

```
