## tokenizes: tokens

```
name[0,3] name[4,11] =[12,13] num[14,15] ;[15,16] const[17,22] name[23,27] =[28,29] ([30,31] )[31,32] =>[33,35] ([36,37] name[37,44] ++/--[44,46] ,[46,47] name[48,55] )[55,56] ;[56,57] const[58,63] name[64,67] =[68,69] ([70,71] name[71,75] )[75,76] =>[77,79] ([80,81] name[81,88] _=[89,91] name[92,96] ,[96,97] name[98,105] )[105,106] ;[106,107] function[108,116] name[117,121] ([121,122] name[122,127] )[127,128] {[129,130] return[132,138] [[139,140] ([140,141] name[141,146] ++/--[146,148] ,[148,149] name[150,155] )[155,156] ,[156,157] ([158,159] name[159,164] _=[165,167] num[168,169] ,[169,170] name[171,176] )[176,177] ][177,178] ;[178,179] }[180,181] name[182,189] .[189,190] name[190,193] ([193,194] name[194,198] ([198,199] )[199,200] ,[200,201] name[202,205] ([205,206] num[206,207] )[207,208] ,[208,209] name[210,214] ([214,215] num[215,216] )[216,217] )[217,218] ;[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,11] name="counter"
      init: Literal[14,15] value=0 raw="0"
  body[1]: VariableDeclaration[17,57] kind="const"
    declarations: VariableDeclarator[23,56]
      id: Identifier[23,27] name="next"
      init: ArrowFunctionExpression[30,56] expression
        body: SequenceExpression[37,55]
          expressions[0]: UpdateExpression[37,46] operator="++"
            argument: Identifier[37,44] name="counter"
          expressions[1]: Identifier[48,55] name="counter"
  body[2]: VariableDeclaration[58,107] kind="const"
    declarations: VariableDeclarator[64,106]
      id: Identifier[64,67] name="add"
      init: ArrowFunctionExpression[70,106] expression
        params: Identifier[71,75] name="step"
        body: SequenceExpression[81,105]
          expressions[0]: AssignmentExpression[81,96] operator="+="
            left: Identifier[81,88] name="counter"
            right: Identifier[92,96] name="step"
          expressions[1]: Identifier[98,105] name="counter"
  body[3]: FunctionDeclaration[108,181]
    id: Identifier[117,121] name="both"
    params: Identifier[122,127] name="value"
    body: BlockStatement[129,181]
      body: ReturnStatement[132,179]
        argument: ArrayExpression[139,178]
          elements[0]: SequenceExpression[141,155]
            expressions[0]: UpdateExpression[141,148] operator="--"
              argument: Identifier[141,146] name="value"
            expressions[1]: Identifier[150,155] name="value"
          elements[1]: SequenceExpression[159,176]
            expressions[0]: AssignmentExpression[159,169] operator="*="
              left: Identifier[159,164] name="value"
              right: Literal[168,169] value=2 raw="2"
            expressions[1]: Identifier[171,176] name="value"
  body[4]: ExpressionStatement[182,219]
    expression: CallExpression[182,218]
      callee: MemberExpression[182,193]
        object: Identifier[182,189] name="console"
        property: Identifier[190,193] name="log"
      arguments[0]: CallExpression[194,200]
        callee: Identifier[194,198] name="next"
      arguments[1]: CallExpression[202,208]
        callee: Identifier[202,205] name="add"
        arguments: Literal[206,207] value=3 raw="3"
      arguments[2]: CallExpression[210,217]
        callee: Identifier[210,214] name="both"
        arguments: Literal[215,216] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
let counter = 0;
const next = () => (counter++, counter);
const add = (step) => (counter += step, counter);
function both(value) {
  return [(value--, value), (value *= 2, value)];
}
console.log(next(), add(3), both(5));
```

## prints {"mode":"minify"}: code

```
let counter=0;const next=()=>(counter++,counter);const add=step=>(counter+=step,counter);function both(value){return[(value--,value),(value*=2,value)]}console.log(next(),add(3),both(5));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let counter=0;const next=()=>++counter,add=step=>counter+=step;function both(value){return[--value,value*=2]}console.log(next(),add(3),both(5));
```

## prints {"mode":"copy"}: code

```
let counter = 0;
const next = () => (counter++, counter);
const add = (step) => (counter += step, counter);
function both(value) {
	return [(value--, value), (value *= 2, value)];
}
console.log(next(), add(3), both(5));

```
