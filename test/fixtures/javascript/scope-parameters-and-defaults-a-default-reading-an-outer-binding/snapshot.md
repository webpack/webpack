## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] function[7,15] name[16,19] ([19,20] name[20,21] =[22,23] name[24,25] )[25,26] {[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: FunctionDeclaration[7,29]
    id: Identifier[16,19] name="foo"
    params: AssignmentPattern[20,25]
      left: Identifier[20,21] name="b"
      right: Identifier[24,25] name="a"
    body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
let a;
function foo(b = a) {}
```

## prints {"mode":"minify"}: code

```
let a;function foo(b=a){}
```

## prints {"mode":"copy"}: code

```
let a; function foo(b = a) {}
```
