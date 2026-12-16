## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] ([12,13] function[13,21] ([22,23] ...[23,26] name[26,30] )[30,31] {[32,33] return[35,41] {[42,43] name[44,58] :[58,59] name[60,64] }[65,66] ;[66,67] }[68,69] )[69,70] ([70,71] )[71,72] ;[72,73] name[74,81] .[81,82] name[82,85] ([85,86] name[86,90] .[90,91] name[91,100] ([100,101] name[101,106] )[106,107] )[107,108] ;[108,109] var[111,114] name[115,120] =[121,122] ([123,124] function[124,132] ([133,134] ...[134,137] name[137,144] )[144,145] {[146,147] return[149,155] {[156,157] name[158,165] :[165,166] name[167,174] }[175,176] ;[176,177] }[178,179] )[179,180] ([180,181] )[181,182] ;[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,200] .[200,201] name[201,210] ([210,211] name[211,216] )[216,217] )[217,218] ;[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,73] kind="var"
    declarations: VariableDeclarator[4,72]
      id: Identifier[4,9] name="empty"
      init: CallExpression[12,72]
        callee: FunctionExpression[13,69]
          params: RestElement[23,30]
            argument: Identifier[26,30] name="rest"
          body: BlockStatement[32,69]
            body: ReturnStatement[35,67]
              argument: ObjectExpression[42,66]
                properties: Property[44,64] kind="init"
                  key: Identifier[44,58] name="memoizeOptions"
                  value: Identifier[60,64] name="rest"
  body[1]: ExpressionStatement[74,109]
    expression: CallExpression[74,108]
      callee: MemberExpression[74,85]
        object: Identifier[74,81] name="console"
        property: Identifier[82,85] name="log"
      arguments: CallExpression[86,107]
        callee: MemberExpression[86,100]
          object: Identifier[86,90] name="JSON"
          property: Identifier[91,100] name="stringify"
        arguments: Identifier[101,106] name="empty"
  body[2]: VariableDeclaration[111,183] kind="var"
    declarations: VariableDeclarator[115,182]
      id: Identifier[115,120] name="named"
      init: CallExpression[123,182]
        callee: FunctionExpression[124,179]
          params: RestElement[134,144]
            argument: Identifier[137,144] name="options"
          body: BlockStatement[146,179]
            body: ReturnStatement[149,177]
              argument: ObjectExpression[156,176]
                properties: Property[158,174] kind="init"
                  key: Identifier[158,165] name="options"
                  value: Identifier[167,174] name="options"
  body[3]: ExpressionStatement[184,219]
    expression: CallExpression[184,218]
      callee: MemberExpression[184,195]
        object: Identifier[184,191] name="console"
        property: Identifier[192,195] name="log"
      arguments: CallExpression[196,217]
        callee: MemberExpression[196,210]
          object: Identifier[196,200] name="JSON"
          property: Identifier[201,210] name="stringify"
        arguments: Identifier[211,216] name="named"
```

## prints {"mode":"beautify"}: code

```
var empty =
  function (...rest) {
    return { memoizeOptions: rest };
  }();
console.log(JSON.stringify(empty));

var named =
  function (...options) {
    return { options: options };
  }();
console.log(JSON.stringify(named));
```

## prints {"mode":"minify"}: code

```
var empty=function(...rest){return{memoizeOptions:rest}}();console.log(JSON.stringify(empty));var named=function(...options){return{options:options}}();console.log(JSON.stringify(named));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
var empty={memoizeOptions:[]};console.log(JSON.stringify(empty));var named={options:[]};console.log(JSON.stringify(named));
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
var empty={memoizeOptions:[]};console.log(JSON.stringify(empty));var named={options:[]};console.log(JSON.stringify(named));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var empty={memoizeOptions:[]};console.log(JSON.stringify(empty));var named={options:[]};console.log(JSON.stringify(named));
```

## prints {"mode":"copy"}: code

```
var empty = (function (...rest) {
	return { memoizeOptions: rest };
})();
console.log(JSON.stringify(empty));

var named = (function (...options) {
	return { options: options };
})();
console.log(JSON.stringify(named));

```
