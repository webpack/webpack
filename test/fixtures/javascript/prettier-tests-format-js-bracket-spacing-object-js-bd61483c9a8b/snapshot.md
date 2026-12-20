## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] {[13,14] name[14,15] :[15,16] num[16,17] ,[17,18] name[19,20] :[20,21] num[21,22] ,[22,23] name[24,25] :[25,26] num[26,27] }[27,28] const[29,34] name[35,39] =[40,41] {[42,43] name[44,45] :[45,46] num[46,47] ,[47,48] name[49,50] :[50,51] num[51,52] ,[52,53] name[54,55] :[55,56] num[56,57] }[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,28]
      id: Identifier[6,10] name="obj1"
      init: ObjectExpression[13,28]
        properties[0]: Property[14,17] kind="init"
          key: Identifier[14,15] name="a"
          value: Literal[16,17] value=1 raw="1"
        properties[1]: Property[19,22] kind="init"
          key: Identifier[19,20] name="b"
          value: Literal[21,22] value=2 raw="2"
        properties[2]: Property[24,27] kind="init"
          key: Identifier[24,25] name="c"
          value: Literal[26,27] value=3 raw="3"
  body[1]: VariableDeclaration[29,60] kind="const"
    declarations: VariableDeclarator[35,59]
      id: Identifier[35,39] name="obj2"
      init: ObjectExpression[42,59]
        properties[0]: Property[44,47] kind="init"
          key: Identifier[44,45] name="a"
          value: Literal[46,47] value=1 raw="1"
        properties[1]: Property[49,52] kind="init"
          key: Identifier[49,50] name="b"
          value: Literal[51,52] value=2 raw="2"
        properties[2]: Property[54,57] kind="init"
          key: Identifier[54,55] name="c"
          value: Literal[56,57] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
const obj1 = { a: 1, b: 2, c: 3 };
const obj2 = { a: 1, b: 2, c: 3 };
```

## prints {"mode":"minify"}: code

```
const obj1={a:1,b:2,c:3};const obj2={a:1,b:2,c:3};
```

## prints {"mode":"copy"}: code

```
const obj1 = {a:1, b:2, c:3}
const obj2 = { a:1, b:2, c:3 };

```
