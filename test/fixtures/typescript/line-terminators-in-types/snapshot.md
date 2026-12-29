## blanks: code

```
let a   \r
           \r
  = { b: 1 };\r
;       \r
    \r
     \r
let d = 1;\r

```

## tokenizes: tokens

```
name[0,3] name[4,5] =[25,26] {[27,28] name[29,30] :[30,31] num[32,33] }[34,35] ;[35,36] ;[38,39] name[61,64] name[65,66] =[67,68] num[69,70] ;[70,71] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="let"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[27,35]
        properties: Property[29,33] kind="init"
          key: Identifier[29,30] name="b"
          value: Literal[32,33] value=1 raw="1"
  body[1]: VariableDeclaration[61,71] kind="let"
    declarations: VariableDeclarator[65,70]
      id: Identifier[65,66] name="d"
      init: Literal[69,70] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = { b: 1 };

let d = 1;
```

## prints {"mode":"minify"}: code

```
let a={b:1};let d=1;
```

## prints {"mode":"copy"}: code

```
let a   \r
           \r
  = { b: 1 };\r
;       \r
    \r
     \r
let d = 1;\r

```
