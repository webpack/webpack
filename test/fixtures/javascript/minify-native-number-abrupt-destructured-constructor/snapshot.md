## tokenizes: tokens

```
const[0,5] {[6,7] name[8,19] :[19,20] name[21,22] }[23,24] =[25,26] function[27,35] ([36,37] )[37,38] {[39,40] }[40,41] ;[41,42] name[43,44] ([44,45] string[45,93|46,92]="Number.prototype.toFixed=function(){return 19}" )[93,94] ([94,95] )[95,96] ;[96,97] ([98,99] num[99,100] )[100,101] .[101,102] name[102,109] ([109,110] +/-[110,111] num[111,112] )[112,113] ;[113,114] name[115,122] .[122,123] name[123,126] ([126,127] string[127,133|128,132]="tail" )[133,134] ;[134,135] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: ObjectPattern[6,24]
        properties: Property[8,22] kind="init"
          key: Identifier[8,19] name="constructor"
          value: Identifier[21,22] name="C"
      init: FunctionExpression[27,41]
        body: BlockStatement[39,41]
  body[1]: ExpressionStatement[43,97]
    expression: CallExpression[43,96]
      callee: CallExpression[43,94]
        callee: Identifier[43,44] name="C"
        arguments: Literal[45,93] value="Number.prototype.toFixed=function(){return 19}" raw="\"Number.prototype.toFixed=function(){return 19}\""
  body[2]: ExpressionStatement[98,114]
    expression: CallExpression[98,113]
      callee: MemberExpression[98,109]
        object: Literal[99,100] value=1 raw="1"
        property: Identifier[102,109] name="toFixed"
      arguments: UnaryExpression[110,112] prefix operator="-"
        argument: Literal[111,112] value=1 raw="1"
  body[3]: ExpressionStatement[115,135]
    expression: CallExpression[115,134]
      callee: MemberExpression[115,126]
        object: Identifier[115,122] name="console"
        property: Identifier[123,126] name="log"
      arguments: Literal[127,133] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
const { constructor: C } = function () {};
C("Number.prototype.toFixed=function(){return 19}")();
1..toFixed(-1);
console.log("tail");
```

## prints {"mode":"minify"}: code

```
const{constructor:C}=function(){};C("Number.prototype.toFixed=function(){return 19}")();1..toFixed(-1);console.log("tail");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const{constructor:C}=function(){};C("Number.prototype.toFixed=function(){return 19}")(),1..toFixed(-1),console.log("tail");
```

## prints {"mode":"copy"}: code

```
const { constructor: C } = function () {};
C("Number.prototype.toFixed=function(){return 19}")();
(1).toFixed(-1);
console.log("tail");

```
