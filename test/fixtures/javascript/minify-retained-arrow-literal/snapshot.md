## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] name[16,17] ;[17,18] name[19,29] .[29,30] name[30,38] =[39,40] name[41,42] ;[42,43] try[44,47] {[48,49] name[51,58] .[58,59] name[59,62] ([62,63] name[63,64] ([64,65] )[65,66] )[66,67] ;[67,68] }[69,70] catch[71,76] ([77,78] name[78,83] )[83,84] {[85,86] name[88,95] .[95,96] name[96,99] ([99,100] name[100,105] .[105,106] name[106,110] )[110,111] ;[111,112] }[113,114] const[115,120] name[121,122] =[123,124] num[125,126] ;[126,127] name[128,135] .[135,136] name[136,139] ([139,140] name[140,141] ,[141,142] name[143,144] ([144,145] )[145,146] )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,7] name="g"
      init: ArrowFunctionExpression[10,17] expression
        body: Identifier[16,17] name="y"
  body[1]: ExpressionStatement[19,43]
    expression: AssignmentExpression[19,42] operator="="
      left: MemberExpression[19,38]
        object: Identifier[19,29] name="globalThis"
        property: Identifier[30,38] name="evaluate"
      right: Identifier[41,42] name="g"
  body[2]: TryStatement[44,114]
    block: BlockStatement[48,70]
      body: ExpressionStatement[51,68]
        expression: CallExpression[51,67]
          callee: MemberExpression[51,62]
            object: Identifier[51,58] name="console"
            property: Identifier[59,62] name="log"
          arguments: CallExpression[63,66]
            callee: Identifier[63,64] name="g"
    handler: CatchClause[71,114]
      param: Identifier[78,83] name="error"
      body: BlockStatement[85,114]
        body: ExpressionStatement[88,112]
          expression: CallExpression[88,111]
            callee: MemberExpression[88,99]
              object: Identifier[88,95] name="console"
              property: Identifier[96,99] name="log"
            arguments: MemberExpression[100,110]
              object: Identifier[100,105] name="error"
              property: Identifier[106,110] name="name"
  body[3]: VariableDeclaration[115,127] kind="const"
    declarations: VariableDeclarator[121,126]
      id: Identifier[121,122] name="y"
      init: Literal[125,126] value=3 raw="3"
  body[4]: ExpressionStatement[128,148]
    expression: CallExpression[128,147]
      callee: MemberExpression[128,139]
        object: Identifier[128,135] name="console"
        property: Identifier[136,139] name="log"
      arguments[0]: Identifier[140,141] name="y"
      arguments[1]: CallExpression[143,146]
        callee: Identifier[143,144] name="g"
```

## prints {"mode":"beautify"}: code

```
const g = () => y;
globalThis.evaluate = g;
try {
  console.log(g());
} catch (error) {
  console.log(error.name);
}
const y = 3;
console.log(y, g());
```

## prints {"mode":"minify"}: code

```
const g=()=>y;globalThis.evaluate=g;try{console.log(g())}catch(error){console.log(error.name)}const y=3;console.log(y,g());
```

## prints {"mode":"minify","compress":{"inline":3,"top_retain":"g"},"mangle":false}: code

```
let g=()=>y;globalThis.evaluate=g;try{console.log(g())}catch(error){console.log(error.name)}let y=3;console.log(3,3);
```

## prints {"mode":"copy"}: code

```
const g = () => y;
globalThis.evaluate = g;
try {
	console.log(g());
} catch (error) {
	console.log(error.name);
}
const y = 3;
console.log(y, g());

```
