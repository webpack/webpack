## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,34] )[34,35] {[36,37] var[39,42] name[43,46] =[47,48] name[49,55] ([55,56] )[56,57] ;[57,58] return[60,66] name[67,73] .[73,74] for[74,77] ([77,78] name[78,81] )[81,82] ;[82,83] }[84,85] name[86,90] ([90,91] function[91,99] ([100,101] )[101,102] {[103,104] name[106,109] .[109,110] name[110,114] ([114,115] string[115,123|116,122]="record" )[123,124] ;[124,125] return[127,133] string[134,139|135,138]="key" ;[139,140] }[141,142] )[142,143] ;[143,144] name[145,152] .[152,153] name[153,156] ([156,157] name[157,160] .[160,161] name[161,165] ([165,166] )[166,167] )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,85]
    id: Identifier[23,27] name="read"
    params: Identifier[28,34] name="record"
    body: BlockStatement[36,85]
      body[0]: VariableDeclaration[39,58] kind="var"
        declarations: VariableDeclarator[43,57]
          id: Identifier[43,46] name="key"
          init: CallExpression[49,57]
            callee: Identifier[49,55] name="record"
      body[1]: ReturnStatement[60,83]
        argument: CallExpression[67,82]
          callee: MemberExpression[67,77]
            object: Identifier[67,73] name="Symbol"
            property: Identifier[74,77] name="for"
          arguments: Identifier[78,81] name="key"
  body[2]: ExpressionStatement[86,144]
    expression: CallExpression[86,143]
      callee: Identifier[86,90] name="read"
      arguments: FunctionExpression[91,142]
        body: BlockStatement[103,142]
          body[0]: ExpressionStatement[106,125]
            expression: CallExpression[106,124]
              callee: MemberExpression[106,114]
                object: Identifier[106,109] name="log"
                property: Identifier[110,114] name="push"
              arguments: Literal[115,123] value="record" raw="\"record\""
          body[1]: ReturnStatement[127,140]
            argument: Literal[134,139] value="key" raw="\"key\""
  body[3]: ExpressionStatement[145,169]
    expression: CallExpression[145,168]
      callee: MemberExpression[145,156]
        object: Identifier[145,152] name="console"
        property: Identifier[153,156] name="log"
      arguments: CallExpression[157,167]
        callee: MemberExpression[157,165]
          object: Identifier[157,160] name="log"
          property: Identifier[161,165] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function read(record) {
  var key = record();
  return Symbol.for(key);
}
read(function () {
  log.push("record");
  return "key";
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function read(record){var key=record();return Symbol.for(key)}read(function(){log.push("record");return"key"});console.log(log.join());
```

## prints {"mode":"minify","compress":{"builtinsEcma":5}}: code

```
var log=[];function read(r){var o=r();return Symbol.for(o)}read(function(){return log.push("record"),"key"}),console.log(log.join());
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015}}: code

```
var log=[];function read(r){return Symbol.for(r())}read(function(){return log.push("record"),"key"}),console.log(log.join());
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
var log=[];function read(record){var key=record();return Symbol.for(key)}read(function(){return log.push("record"),"key"}),console.log(log.join());
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
var log=[];function read(r){var o=r();return Symbol.for(o)}read(function(){return log.push("record"),"key"}),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
var log=[];function read(record){return Symbol.for(record())}read(function(){return log.push(`record`),`key`}),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
var log=[];function read(o){return Symbol.for(o())}read(function(){return log.push(`record`),`key`}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function read(record) {
	var key = record();
	return Symbol.for(key);
}
read(function () {
	log.push("record");
	return "key";
});
console.log(log.join());

```
