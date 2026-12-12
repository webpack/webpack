## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] {[16,17] name[18,21] :[21,22] num[23,25] }[26,27] ;[27,28] name[29,36] .[36,37] name[37,40] ([40,41] name[41,48] ?.[48,50] [[50,51] null[51,55] ||[56,58] string[59,64|60,63]="key" ][64,65] )[65,66] ;[66,67] function[68,76] name[77,81] ([81,82] name[82,88] )[88,89] {[90,91] return[93,99] name[100,106] ?.[106,108] [[108,109] ([109,110] name[110,117] .[117,118] name[118,121] ([121,122] string[122,127|123,126]="key" )[127,128] ,[128,129] string[130,135|131,134]="key" )[135,136] ][136,137] ;[137,138] }[139,140] name[141,148] .[148,149] name[149,152] ([152,153] name[153,157] ([157,158] null[158,162] )[162,163] ,[163,164] name[165,169] ([169,170] {[170,171] name[172,175] :[175,176] num[177,178] }[179,180] )[180,181] )[181,182] ;[182,183] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,13] name="options"
      init: ObjectExpression[16,27]
        properties: Property[18,25] kind="init"
          key: Identifier[18,21] name="key"
          value: Literal[23,25] value=42 raw="42"
  body[1]: ExpressionStatement[29,67]
    expression: CallExpression[29,66]
      callee: MemberExpression[29,40]
        object: Identifier[29,36] name="console"
        property: Identifier[37,40] name="log"
      arguments: ChainExpression[41,65]
        expression: MemberExpression[41,65] computed optional
          object: Identifier[41,48] name="options"
          property: LogicalExpression[51,64] operator="||"
            left: Literal[51,55] raw="null"
            right: Literal[59,64] value="key" raw="\"key\""
  body[2]: FunctionDeclaration[68,140]
    id: Identifier[77,81] name="read"
    params: Identifier[82,88] name="object"
    body: BlockStatement[90,140]
      body: ReturnStatement[93,138]
        argument: ChainExpression[100,137]
          expression: MemberExpression[100,137] computed optional
            object: Identifier[100,106] name="object"
            property: SequenceExpression[110,135]
              expressions[0]: CallExpression[110,128]
                callee: MemberExpression[110,121]
                  object: Identifier[110,117] name="console"
                  property: Identifier[118,121] name="log"
                arguments: Literal[122,127] value="key" raw="\"key\""
              expressions[1]: Literal[130,135] value="key" raw="\"key\""
  body[3]: ExpressionStatement[141,183]
    expression: CallExpression[141,182]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: CallExpression[153,163]
        callee: Identifier[153,157] name="read"
        arguments: Literal[158,162] raw="null"
      arguments[1]: CallExpression[165,181]
        callee: Identifier[165,169] name="read"
        arguments: ObjectExpression[170,180]
          properties: Property[172,178] kind="init"
            key: Identifier[172,175] name="key"
            value: Literal[177,178] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
const options = { key: 42 };
console.log(options?.[null || "key"]);
function read(object) {
  return object?.[console.log("key"), "key"];
}
console.log(read(null), read({ key: 7 }));
```

## prints {"mode":"minify"}: code

```
const options={key:42};console.log(options?.[null||"key"]);function read(object){return object?.[console.log("key"),"key"]}console.log(read(null),read({key:7}));
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
console.log(42);function read(object){return object?.[console.log("key"),"key"]}console.log(read(null),read({key:7}));
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":true}: code

```
console.log(42);function read(o){return o?.[console.log("key"),"key"]}console.log(read(null),read({key:7}));
```

## prints {"mode":"copy"}: code

```
const options = { key: 42 };
console.log(options?.[null || "key"]);
function read(object) {
	return object?.[(console.log("key"), "key")];
}
console.log(read(null), read({ key: 7 }));

```
