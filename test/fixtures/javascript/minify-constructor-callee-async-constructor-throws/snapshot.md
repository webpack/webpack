## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] try[14,17] {[17,18] new[18,21] ([21,22] name[22,24] ([24,25] name[25,30] function[31,39] name[40,41] ([41,42] )[42,43] {[43,44] }[44,45] )[45,46] )[46,47] }[47,48] catch[48,53] ([53,54] name[54,55] )[55,56] {[56,57] name[57,64] .[64,65] name[65,68] ([68,69] name[69,70] .[70,71] name[71,75] )[75,76] }[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: TryStatement[14,77]
    block: BlockStatement[17,48]
      body: ExpressionStatement[18,47]
        expression: NewExpression[18,47]
          callee: CallExpression[22,46]
            callee: Identifier[22,24] name="id"
            arguments: FunctionExpression[25,45] async
              id: Identifier[40,41] name="C"
              body: BlockStatement[43,45]
    handler: CatchClause[48,77]
      param: Identifier[54,55] name="e"
      body: BlockStatement[56,77]
        body: ExpressionStatement[57,76]
          expression: CallExpression[57,76]
            callee: MemberExpression[57,68]
              object: Identifier[57,64] name="console"
              property: Identifier[65,68] name="log"
            arguments: MemberExpression[69,75]
              object: Identifier[69,70] name="e"
              property: Identifier[71,75] name="name"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
try {
  new (id(async function C() {}))();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
const id=x=>x;try{new(id(async function C(){}))}catch(e){console.log(e.name)}
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
try{new async function(){}}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const id=x=>x;try{new(id(async function C(){}))}catch(e){console.log(e.name)}

```
