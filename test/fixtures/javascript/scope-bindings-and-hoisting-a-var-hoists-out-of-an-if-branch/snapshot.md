## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] {[22,23] name[24,27] name[28,29] ;[29,30] var[31,34] name[35,36] =[37,38] num[39,40] ;[40,41] }[42,43] return[44,50] name[51,52] ;[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,55]
      body[0]: IfStatement[15,43]
        test: Identifier[19,20] name="x"
        consequent: BlockStatement[22,43]
          body[0]: VariableDeclaration[24,30] kind="let"
            declarations: VariableDeclarator[28,29]
              id: Identifier[28,29] name="a"
          body[1]: VariableDeclaration[31,41] kind="var"
            declarations: VariableDeclarator[35,40]
              id: Identifier[35,36] name="b"
              init: Literal[39,40] value=1 raw="1"
      body[1]: ReturnStatement[44,53]
        argument: Identifier[51,52] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) {
    let a;
    var b = 1;
  }
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x){let a;var b=1}return b}
```

## prints {"mode":"copy"}: code

```
function f() { if (x) { let a; var b = 1; } return b; }
```
