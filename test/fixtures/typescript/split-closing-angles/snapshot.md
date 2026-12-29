## blanks: code

```
let a                      = [];
let b            = w;
let c                           = new Map();
let d      =1;

```

## tokenizes: tokens

```
name[0,3] name[4,5] =[27,28] [[29,30] ][30,31] ;[31,32] name[33,36] name[37,38] =[50,51] name[52,53] ;[53,54] name[55,58] name[59,60] =[87,88] new[89,92] name[93,96] ([96,97] )[97,98] ;[98,99] name[100,103] name[104,105] =[111,112] num[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="let"
    declarations: VariableDeclarator[4,31]
      id: Identifier[4,5] name="a"
      init: ArrayExpression[29,31]
  body[1]: VariableDeclaration[33,54] kind="let"
    declarations: VariableDeclarator[37,53]
      id: Identifier[37,38] name="b"
      init: Identifier[52,53] name="w"
  body[2]: VariableDeclaration[55,99] kind="let"
    declarations: VariableDeclarator[59,98]
      id: Identifier[59,60] name="c"
      init: NewExpression[89,98]
        callee: Identifier[93,96] name="Map"
  body[3]: VariableDeclaration[100,114] kind="let"
    declarations: VariableDeclarator[104,113]
      id: Identifier[104,105] name="d"
      init: Literal[112,113] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = [];
let b = w;
let c = new Map();
let d = 1;
```

## prints {"mode":"minify"}: code

```
let a=[];let b=w;let c=new Map;let d=1;
```

## prints {"mode":"copy"}: code

```
let a                      = [];
let b            = w;
let c                           = new Map();
let d      =1;

```
