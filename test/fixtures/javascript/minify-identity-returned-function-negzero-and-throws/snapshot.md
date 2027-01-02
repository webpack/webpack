## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,32] .[32,33] name[33,35] ([35,36] name[36,38] ([38,39] name[39,40] =>[40,42] name[42,43] *[43,44] num[44,45] )[45,46] ([46,47] +/-[47,48] num[48,49] )[49,50] ,[50,51] +/-[51,52] num[52,53] )[53,54] )[54,55] ;[55,56] try[56,59] {[59,60] name[60,62] ([62,63] name[63,64] =>[64,66] name[66,67] +/-[67,68] num[68,69] )[69,70] ([70,71] num[71,73]=1n )[73,74] }[74,75] catch[75,80] ([80,81] name[81,82] )[82,83] {[83,84] name[84,91] .[91,92] name[92,95] ([95,96] name[96,97] .[97,98] name[98,102] )[102,103] }[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,56]
    expression: CallExpression[14,55]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: CallExpression[26,54]
        callee: MemberExpression[26,35]
          object: Identifier[26,32] name="Object"
          property: Identifier[33,35] name="is"
        arguments[0]: CallExpression[36,50]
          callee: CallExpression[36,46]
            callee: Identifier[36,38] name="id"
            arguments: ArrowFunctionExpression[39,45] expression
              params: Identifier[39,40] name="x"
              body: BinaryExpression[42,45] operator="*"
                left: Identifier[42,43] name="x"
                right: Literal[44,45] value=1 raw="1"
          arguments: UnaryExpression[47,49] prefix operator="-"
            argument: Literal[48,49] value=0 raw="0"
        arguments[1]: UnaryExpression[51,53] prefix operator="-"
          argument: Literal[52,53] value=0 raw="0"
  body[2]: TryStatement[56,104]
    block: BlockStatement[59,75]
      body: ExpressionStatement[60,74]
        expression: CallExpression[60,74]
          callee: CallExpression[60,70]
            callee: Identifier[60,62] name="id"
            arguments: ArrowFunctionExpression[63,69] expression
              params: Identifier[63,64] name="x"
              body: BinaryExpression[66,69] operator="+"
                left: Identifier[66,67] name="x"
                right: Literal[68,69] value=1 raw="1"
          arguments: Literal[71,73] value=1n raw="1n"
    handler: CatchClause[75,104]
      param: Identifier[81,82] name="e"
      body: BlockStatement[83,104]
        body: ExpressionStatement[84,103]
          expression: CallExpression[84,103]
            callee: MemberExpression[84,95]
              object: Identifier[84,91] name="console"
              property: Identifier[92,95] name="log"
            arguments: MemberExpression[96,102]
              object: Identifier[96,97] name="e"
              property: Identifier[98,102] name="name"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
console.log(Object.is(id((x) => x * 1)(-0), -0));
try {
  id((x) => x + 1)(1n);
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(Object.is(id(x=>x*1)(-0),-0));try{id(x=>x+1)(1n)}catch(e){console.log(e.name)}
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
let id=x=>x;console.log(Object.is(id(x=>x*1)(-0),-0));try{id(x=>x+1)(1n)}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(Object.is(id(x=>x*1)(-0),-0));try{id(x=>x+1)(1n)}catch(e){console.log(e.name)}

```
