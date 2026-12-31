## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] {[20,21] }[21,22] ;[22,23] function[24,32] name[33,36] ([36,37] )[37,38] {[39,40] name[41,48] .[48,49] name[49,52] ([52,53] string[53,58|54,57]="key" )[58,59] ;[59,60] return[61,67] string[68,76|69,75]="holder" ;[76,77] }[78,79] name[80,90] [[90,91] name[91,94] ([94,95] )[95,96] ][96,97] .[97,98] name[98,101] =[102,103] function[104,112] ([113,114] )[114,115] {[116,117] return[118,124] num[125,127] ;[127,128] }[129,130] ;[130,131] name[132,139] .[139,140] name[140,143] ([143,144] name[144,148] .[148,149] name[149,152] ([152,153] +/-[153,154] num[154,155] )[155,156] )[156,157] ;[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="holder"
      right: ObjectExpression[20,22]
  body[1]: FunctionDeclaration[24,79]
    id: Identifier[33,36] name="key"
    body: BlockStatement[39,79]
      body[0]: ExpressionStatement[41,60]
        expression: CallExpression[41,59]
          callee: MemberExpression[41,52]
            object: Identifier[41,48] name="console"
            property: Identifier[49,52] name="log"
          arguments: Literal[53,58] value="key" raw="'key'"
      body[1]: ReturnStatement[61,77]
        argument: Literal[68,76] value="holder" raw="'holder'"
  body[2]: ExpressionStatement[80,131]
    expression: AssignmentExpression[80,130] operator="="
      left: MemberExpression[80,101]
        object: MemberExpression[80,97] computed
          object: Identifier[80,90] name="globalThis"
          property: CallExpression[91,96]
            callee: Identifier[91,94] name="key"
        property: Identifier[98,101] name="abs"
      right: FunctionExpression[104,130]
        body: BlockStatement[116,130]
          body: ReturnStatement[118,128]
            argument: Literal[125,127] value=99 raw="99"
  body[3]: ExpressionStatement[132,158]
    expression: CallExpression[132,157]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments: CallExpression[144,156]
        callee: MemberExpression[144,152]
          object: Identifier[144,148] name="Math"
          property: Identifier[149,152] name="abs"
        arguments: UnaryExpression[153,155] prefix operator="-"
          argument: Literal[154,155] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis.holder = {};
function key() {
  console.log("key");
  return "holder";
}
globalThis[key()].abs = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis.holder={};function key(){console.log("key");return"holder"}globalThis[key()].abs=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.holder={};function key(){return console.log("key"),"holder"}globalThis[key()].abs=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.holder={};function key(){return console.log("key"),"holder"}globalThis[key()].abs=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.holder={};function key(){return console.log(`key`),`holder`}globalThis[key()].abs=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.holder={};function key(){return console.log(`key`),`holder`}globalThis[key()].abs=function(){return 99},console.log(1);
```

## prints {"mode":"copy"}: code

```
globalThis.holder = {}; function key() { console.log('key'); return 'holder'; } globalThis[key()].abs = function () { return 99; }; console.log(Math.abs(-1));

```
