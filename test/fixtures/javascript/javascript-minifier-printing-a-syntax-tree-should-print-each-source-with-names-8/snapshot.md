## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[9,10] :[10,11] num[11,12] ,[12,13] string[14,19|15,18]="c d" :[19,20] [[21,22] num[22,23] ,[23,24] ,[24,25] num[25,26] ,[26,27] ][27,28] ,[28,29] [[30,31] name[31,32] ][32,33] :[33,34] name[35,36] ,[36,37] name[38,41] name[42,43] ([43,44] )[44,45] {[45,46] return[46,52] num[53,54] }[54,55] ,[55,56] name[57,58] ([58,59] )[59,60] {[60,61] }[61,62] ,[62,63] ...[64,67] name[67,68] ,[68,69] num[70,73]=1000 :[73,74] num[75,76] ,[76,77] num[78,82]=16 :[82,83] num[84,85] }[85,86] ;[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: VariableDeclaration[0,87] kind="var"
    declarations: VariableDeclarator[4,86]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[8,86]
        properties[0]: Property[9,12] kind="init"
          key: Identifier[9,10] name="b"
          value: Literal[11,12] value=1 raw="1"
        properties[1]: Property[14,28] kind="init"
          key: Literal[14,19] value="c d" raw="\"c d\""
          value: ArrayExpression[21,28]
            elements[0]: Literal[22,23] value=1 raw="1"
            elements[1]: null
            elements[2]: Literal[25,26] value=2 raw="2"
        properties[2]: Property[30,36] computed kind="init"
          key: Identifier[31,32] name="e"
          value: Identifier[35,36] name="f"
        properties[3]: Property[38,55] kind="get"
          key: Identifier[42,43] name="g"
          value: FunctionExpression[43,55]
            body: BlockStatement[45,55]
              body: ReturnStatement[46,54]
                argument: Literal[53,54] value=1 raw="1"
        properties[4]: Property[57,62] method kind="init"
          key: Identifier[57,58] name="h"
          value: FunctionExpression[58,62]
            body: BlockStatement[60,62]
        properties[5]: SpreadElement[64,68]
          argument: Identifier[67,68] name="i"
        properties[6]: Property[70,76] kind="init"
          key: Literal[70,73] value=1000 raw="1e3"
          value: Literal[75,76] value=2 raw="2"
        properties[7]: Property[78,85] kind="init"
          key: Literal[78,82] value=16 raw="0x10"
          value: Literal[84,85] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var a =
  {
    b: 1,
    "c d": [1, , 2],
    [e]: f,
    get g() {
      return 1;
    },
    h() {},
    ...i,
    1e3: 2,
    16: 3
  };
```

## prints {"mode":"minify"}: code

```
var a={b:1,"c d":[1,,2],[e]:f,get g(){return 1},h(){},...i,1e3:2,16:3};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
var a={b:1,"c d":[1,,2],[e]:f,get g(){return 1},h(){},...i,1000:2,16:3};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
var a={b:1,"c d":[1,,2],[e]:f,get g(){return 1},h(){},...i,1e3:2,16:3}

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
var a={b:1,"c d":[1,,2],[e]:f,get g(){return 1},h(){},...i,1e3:2,16:3};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
var a={b:1,"c d":[1,,2],[e]:f,get g(){return 1},h(){},...i,1e3:2,16:3};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
var a={b:1,"c d":[1,,2],[e]:f,get g(){return 1},h(){},...i,1e3:2,16:3};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
var a={b:1,"c d":[1,,2],[e]:f,get g(){return 1},h(){},...i,1e3:2,16:3};
```

## prints {"mode":"copy"}: code

```
var a = {b:1, "c d": [1,,2,], [e]: f, get g(){return 1}, h(){}, ...i, 1e3: 2, 0x10: 3};
```
