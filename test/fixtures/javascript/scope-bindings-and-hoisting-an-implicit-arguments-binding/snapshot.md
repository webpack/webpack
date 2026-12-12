## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] name[22,31] ;[31,32] }[33,34] const[35,40] name[41,42] =[43,44] ([45,46] )[46,47] =>[48,50] name[51,60] ;[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,34]
      body: ReturnStatement[15,32]
        argument: Identifier[22,31] name="arguments"
  body[1]: VariableDeclaration[35,61] kind="const"
    declarations: VariableDeclarator[41,60]
      id: Identifier[41,42] name="g"
      init: ArrowFunctionExpression[45,60] expression
        body: Identifier[51,60] name="arguments"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return arguments;
}
const g = () => arguments;
```

## prints {"mode":"minify"}: code

```
function f(){return arguments}const g=()=>arguments;
```

## prints {"mode":"copy"}: code

```
function f() { return arguments; } const g = () => arguments;
```
