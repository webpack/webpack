## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] name[11,12] =[13,14] name[15,16] )[16,17] =>[18,20] {[21,22] name[23,26] name[27,28] ;[28,29] return[30,36] name[37,38] ;[38,39] }[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,7] name="g"
      init: ArrowFunctionExpression[10,41]
        params: AssignmentPattern[11,16]
          left: Identifier[11,12] name="a"
          right: Identifier[15,16] name="b"
        body: BlockStatement[21,41]
          body[0]: VariableDeclaration[23,29] kind="let"
            declarations: VariableDeclarator[27,28]
              id: Identifier[27,28] name="b"
          body[1]: ReturnStatement[30,39]
            argument: Identifier[37,38] name="a"
```

## prints {"mode":"beautify"}: code

```
const g =
  (a = b) => {
    let b;
    return a;
  };
```

## prints {"mode":"minify"}: code

```
const g=(a=b)=>{let b;return a};
```

## prints {"mode":"copy"}: code

```
const g = (a = b) => { let b; return a; };
```
