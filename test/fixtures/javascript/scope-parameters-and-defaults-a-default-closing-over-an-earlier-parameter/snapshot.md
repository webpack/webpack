## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] =[16,17] ([18,19] )[19,20] =>[21,23] name[24,25] )[25,26] {[27,28] name[29,32] name[33,35] ;[35,36] return[37,43] name[44,45] ;[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: AssignmentPattern[14,25]
      left: Identifier[14,15] name="b"
      right: ArrowFunctionExpression[18,25] expression
        body: Identifier[24,25] name="a"
    body: BlockStatement[27,48]
      body[0]: VariableDeclaration[29,36] kind="let"
        declarations: VariableDeclarator[33,35]
          id: Identifier[33,35] name="a2"
      body[1]: ReturnStatement[37,46]
        argument: Identifier[44,45] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, b = () => a) {
  let a2;
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b=()=>a){let a2;return b}
```

## prints {"mode":"copy"}: code

```
function f(a, b = () => a) { let a2; return b; }
```
