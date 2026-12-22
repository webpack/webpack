## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] }[43,44] const[45,50] name[51,54] =[55,56] name[57,66] ;[66,67] name[68,71] ([71,72] name[72,75] )[75,76] ,[76,77] name[78,81] ([81,82] name[82,85] )[85,86] ;[86,87] const[88,93] name[94,97] =[98,99] null[100,104] ;[104,105] name[106,109] ([109,110] name[110,113] )[113,114] ,[114,115] name[116,119] ([119,120] name[120,123] )[123,124] ;[124,125] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,12] name="log"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,44]
      body: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
  body[1]: VariableDeclaration[45,67] kind="const"
    declarations: VariableDeclarator[51,66]
      id: Identifier[51,54] name="foo"
      init: Identifier[57,66] name="undefined"
  body[2]: ExpressionStatement[68,87]
    expression: SequenceExpression[68,86]
      expressions[0]: CallExpression[68,76]
        callee: Identifier[68,71] name="log"
        arguments: Identifier[72,75] name="foo"
      expressions[1]: CallExpression[78,86]
        callee: Identifier[78,81] name="log"
        arguments: Identifier[82,85] name="foo"
  body[3]: VariableDeclaration[88,105] kind="const"
    declarations: VariableDeclarator[94,104]
      id: Identifier[94,97] name="bar"
      init: Literal[100,104] raw="null"
  body[4]: ExpressionStatement[106,125]
    expression: SequenceExpression[106,124]
      expressions[0]: CallExpression[106,114]
        callee: Identifier[106,109] name="log"
        arguments: Identifier[110,113] name="bar"
      expressions[1]: CallExpression[116,124]
        callee: Identifier[116,119] name="log"
        arguments: Identifier[120,123] name="bar"
```

## prints {"mode":"beautify"}: code

```
function log(value) {
  console.log(value);
}
const foo = undefined;
log(foo), log(foo);
const bar = null;
log(bar), log(bar);
```

## prints {"mode":"minify"}: code

```
function log(value){console.log(value)}const foo=undefined;log(foo),log(foo);const bar=null;log(bar),log(bar);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function log(value){console.log(value)}const foo=void 0;log(void 0),log(void 0);const bar=null;log(null),log(null);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function log(o){console.log(o)}const foo=void 0;log(void 0),log(void 0);const bar=null;log(null),log(null);
```

## prints {"mode":"copy"}: code

```
function log(value) {
	console.log(value);
}
const foo = undefined;
log(foo), log(foo);
const bar = null;
log(bar), log(bar);

```
