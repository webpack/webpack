## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] try[14,17] {[17,18] new[18,21] ([21,22] name[22,24] ([24,25] function[25,33] *[33,34] name[35,36] ([36,37] )[37,38] {[38,39] }[39,40] )[40,41] )[41,42] }[42,43] catch[43,48] ([48,49] name[49,50] )[50,51] {[51,52] name[52,59] .[59,60] name[60,63] ([63,64] name[64,65] .[65,66] name[66,70] )[70,71] }[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: TryStatement[14,72]
    block: BlockStatement[17,43]
      body: ExpressionStatement[18,42]
        expression: NewExpression[18,42]
          callee: CallExpression[22,41]
            callee: Identifier[22,24] name="id"
            arguments: FunctionExpression[25,40] generator
              id: Identifier[35,36] name="C"
              body: BlockStatement[38,40]
    handler: CatchClause[43,72]
      param: Identifier[49,50] name="e"
      body: BlockStatement[51,72]
        body: ExpressionStatement[52,71]
          expression: CallExpression[52,71]
            callee: MemberExpression[52,63]
              object: Identifier[52,59] name="console"
              property: Identifier[60,63] name="log"
            arguments: MemberExpression[64,70]
              object: Identifier[64,65] name="e"
              property: Identifier[66,70] name="name"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
try {
  new (id(function* C() {}))();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
const id=x=>x;try{new(id(function*C(){}))}catch(e){console.log(e.name)}
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
try{new function*(){}}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const id=x=>x;try{new(id(function* C(){}))}catch(e){console.log(e.name)}

```
