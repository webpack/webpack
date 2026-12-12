## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] function[7,15] name[16,19] ([19,20] name[20,21] =[22,23] name[24,25] ,[25,26] name[27,28] )[28,29] {[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: FunctionDeclaration[7,32]
    id: Identifier[16,19] name="foo"
    params[0]: AssignmentPattern[20,25]
      left: Identifier[20,21] name="b"
      right: Identifier[24,25] name="a"
    params[1]: Identifier[27,28] name="a"
    body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
let a;
function foo(b = a, a) {}
```

## prints {"mode":"minify"}: code

```
let a;function foo(b=a,a){}
```

## prints {"mode":"copy"}: code

```
let a; function foo(b = a, a) {}
```
