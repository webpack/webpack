## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] try[14,17] {[17,18] name[18,25] .[25,26] name[26,29] ([29,30] name[30,32] ([32,33] ([33,34] name[34,35] =[35,36] name[36,43] )[43,44] =>[44,46] name[46,47] )[47,48] ([48,49] )[49,50] )[50,51] }[51,52] catch[52,57] ([57,58] name[58,59] )[59,60] {[60,61] name[61,68] .[68,69] name[69,72] ([72,73] name[73,74] .[74,75] name[75,79] )[79,80] }[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: TryStatement[14,81]
    block: BlockStatement[17,52]
      body: ExpressionStatement[18,51]
        expression: CallExpression[18,51]
          callee: MemberExpression[18,29]
            object: Identifier[18,25] name="console"
            property: Identifier[26,29] name="log"
          arguments: CallExpression[30,50]
            callee: CallExpression[30,48]
              callee: Identifier[30,32] name="id"
              arguments: ArrowFunctionExpression[33,47] expression
                params: AssignmentPattern[34,43]
                  left: Identifier[34,35] name="x"
                  right: Identifier[36,43] name="missing"
                body: Identifier[46,47] name="x"
    handler: CatchClause[52,81]
      param: Identifier[58,59] name="e"
      body: BlockStatement[60,81]
        body: ExpressionStatement[61,80]
          expression: CallExpression[61,80]
            callee: MemberExpression[61,72]
              object: Identifier[61,68] name="console"
              property: Identifier[69,72] name="log"
            arguments: MemberExpression[73,79]
              object: Identifier[73,74] name="e"
              property: Identifier[75,79] name="name"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
try {
  console.log(id((x = missing) => x)());
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
const id=x=>x;try{console.log(id((x=missing)=>x)())}catch(e){console.log(e.name)}
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
try{console.log(((x=missing)=>x)())}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const id=x=>x;try{console.log(id((x=missing)=>x)())}catch(e){console.log(e.name)}

```
