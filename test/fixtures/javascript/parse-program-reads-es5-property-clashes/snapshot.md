## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] ,[14,15] name[16,17] :[17,18] num[19,20] ,[20,21] name[22,25] name[26,27] ([27,28] )[28,29] {[30,31] return[32,38] num[39,40] ;[40,41] }[42,43] ,[43,44] name[45,48] name[49,50] ([50,51] name[51,52] )[52,53] {[54,55] }[55,56] ,[56,57] name[58,61] name[62,63] ([63,64] )[64,65] {[66,67] return[68,74] num[75,76] ;[76,77] }[78,79] ,[79,80] name[81,82] :[82,83] num[84,85] }[86,87] ;[87,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: VariableDeclaration[0,88] kind="var"
    declarations: VariableDeclarator[4,87]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,87]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,20] kind="init"
          key: Identifier[16,17] name="a"
          value: Literal[19,20] value=2 raw="2"
        properties[2]: Property[22,43] kind="get"
          key: Identifier[26,27] name="b"
          value: FunctionExpression[27,43]
            body: BlockStatement[30,43]
              body: ReturnStatement[32,41]
                argument: Literal[39,40] value=1 raw="1"
        properties[3]: Property[45,56] kind="set"
          key: Identifier[49,50] name="b"
          value: FunctionExpression[50,56]
            params: Identifier[51,52] name="c"
            body: BlockStatement[54,56]
        properties[4]: Property[58,79] kind="get"
          key: Identifier[62,63] name="d"
          value: FunctionExpression[63,79]
            body: BlockStatement[66,79]
              body: ReturnStatement[68,77]
                argument: Literal[75,76] value=1 raw="1"
        properties[5]: Property[81,85] kind="init"
          key: Identifier[81,82] name="d"
          value: Literal[84,85] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    a: 1,
    a: 2,
    get b() {
      return 1;
    },
    set b(c) {},
    get d() {
      return 1;
    },
    d: 3
  };
```

## prints {"mode":"minify"}: code

```
var o={a:1,a:2,get b(){return 1},set b(c){},get d(){return 1},d:3};
```

## parses {"options":{"ecmaVersion":5,"sourceType":"script"}}: tree

```
Program[0,89] sourceType="script"
  body: VariableDeclaration[0,88] kind="var"
    declarations: VariableDeclarator[4,87]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,87]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,20] kind="init"
          key: Identifier[16,17] name="a"
          value: Literal[19,20] value=2 raw="2"
        properties[2]: Property[22,43] kind="get"
          key: Identifier[26,27] name="b"
          value: FunctionExpression[27,43]
            body: BlockStatement[30,43]
              body: ReturnStatement[32,41]
                argument: Literal[39,40] value=1 raw="1"
        properties[3]: Property[45,56] kind="set"
          key: Identifier[49,50] name="b"
          value: FunctionExpression[50,56]
            params: Identifier[51,52] name="c"
            body: BlockStatement[54,56]
        properties[4]: Property[58,79] kind="get"
          key: Identifier[62,63] name="d"
          value: FunctionExpression[63,79]
            body: BlockStatement[66,79]
              body: ReturnStatement[68,77]
                argument: Literal[75,76] value=1 raw="1"
        properties[5]: Property[81,85] kind="init"
          key: Identifier[81,82] name="d"
          value: Literal[84,85] value=3 raw="3"
```

## parses {"options":{"ecmaVersion":5,"sourceType":"script"}}: errors

```
warning[81,82]:redefinition-of-property
```

## prints {"mode":"copy"}: code

```
var o = { a: 1, a: 2, get b() { return 1; }, set b(c) {}, get d() { return 1; }, d: 3 };

```
