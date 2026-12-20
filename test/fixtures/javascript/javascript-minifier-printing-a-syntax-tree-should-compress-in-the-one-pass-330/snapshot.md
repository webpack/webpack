## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] ([19,20] name[20,21] =>[21,23] name[23,24] )[24,25] ([25,26] {[26,27] name[27,28] :[28,29] num[29,30] }[30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,33]
      body: ReturnStatement[13,32]
        argument: CallExpression[19,32]
          callee: ArrowFunctionExpression[20,24] expression
            params: Identifier[20,21] name="o"
            body: Identifier[23,24] name="o"
          arguments: ObjectExpression[26,31]
            properties: Property[27,30] kind="init"
              key: Identifier[27,28] name="a"
              value: Literal[29,30] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return ((o) => o)({ a: 1 });
}
```

## prints {"mode":"minify"}: code

```
function f(){return(o=>o)({a:1})}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return{a:1}}
```

## prints {"mode":"copy"}: code

```
function f(){return(o=>o)({a:1})}
```
