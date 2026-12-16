## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[16,22] name[23,24] ;[24,25] }[26,27] const[28,33] name[34,35] =[36,37] ([38,39] name[39,40] )[40,41] =>[42,44] name[45,46] +/-[47,48] num[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,27]
      body: ReturnStatement[16,25]
        argument: Identifier[23,24] name="a"
  body[1]: VariableDeclaration[28,51] kind="const"
    declarations: VariableDeclarator[34,50]
      id: Identifier[34,35] name="g"
      init: ArrowFunctionExpression[38,50] expression
        params: Identifier[39,40] name="x"
        body: BinaryExpression[45,50] operator="+"
          left: Identifier[45,46] name="x"
          right: Literal[49,50] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return a;
}
const g = (x) => x + 1;
```

## prints {"mode":"minify"}: code

```
function f(a){return a}const g=x=>x+1;
```

## prints {"mode":"copy"}: code

```
function f(a) { return a; } const g = (x) => x + 1;
```
