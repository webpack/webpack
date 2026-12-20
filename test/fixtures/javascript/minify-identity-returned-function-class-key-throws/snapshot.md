## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] try[14,17] {[17,18] name[18,20] ([20,21] class[21,26] {[26,27] name[27,33] [[33,34] name[34,41] ][41,42] ([42,43] )[43,44] {[44,45] }[45,46] }[46,47] )[47,48] ([48,49] )[49,50] }[50,51] catch[51,56] ([56,57] name[57,58] )[58,59] {[59,60] name[60,67] .[67,68] name[68,71] ([71,72] name[72,73] .[73,74] name[74,78] )[78,79] }[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: TryStatement[14,80]
    block: BlockStatement[17,51]
      body: ExpressionStatement[18,50]
        expression: CallExpression[18,50]
          callee: CallExpression[18,48]
            callee: Identifier[18,20] name="id"
            arguments: ClassExpression[21,47]
              body: ClassBody[26,47]
                body: MethodDefinition[27,46] computed static kind="method"
                  key: Identifier[34,41] name="missing"
                  value: FunctionExpression[42,46]
                    body: BlockStatement[44,46]
    handler: CatchClause[51,80]
      param: Identifier[57,58] name="e"
      body: BlockStatement[59,80]
        body: ExpressionStatement[60,79]
          expression: CallExpression[60,79]
            callee: MemberExpression[60,71]
              object: Identifier[60,67] name="console"
              property: Identifier[68,71] name="log"
            arguments: MemberExpression[72,78]
              object: Identifier[72,73] name="e"
              property: Identifier[74,78] name="name"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
try {
  id(
    class {
      static [missing]() {}
    }
  )();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
const id=x=>x;try{id(class{static[missing](){}})()}catch(e){console.log(e.name)}
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
try{(class{static[missing](){}})()}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
const id=x=>x;try{id(class{static[missing](){}})()}catch(e){console.log(e.name)}

```
