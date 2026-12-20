## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] )[8,9] {[10,11] name[12,15] name[16,17] =[18,19] name[20,21] ;[21,22] }[23,24] do[25,27] {[28,29] name[30,33] name[34,35] ;[35,36] }[37,38] while[39,44] ([45,46] name[46,47] )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: WhileStatement[0,24]
    test: Identifier[7,8] name="a"
    body: BlockStatement[10,24]
      body: VariableDeclaration[12,22] kind="let"
        declarations: VariableDeclarator[16,21]
          id: Identifier[16,17] name="b"
          init: Identifier[20,21] name="a"
  body[1]: DoWhileStatement[25,49]
    body: BlockStatement[28,38]
      body: VariableDeclaration[30,36] kind="let"
        declarations: VariableDeclarator[34,35]
          id: Identifier[34,35] name="c"
    test: Identifier[46,47] name="c"
```

## prints {"mode":"beautify"}: code

```
while (a) {
  let b = a;
}
do {
  let c;
} while (c);
```

## prints {"mode":"minify"}: code

```
while(a){let b=a}do{let c}while(c);
```

## prints {"mode":"copy"}: code

```
while (a) { let b = a; } do { let c; } while (c);
```
