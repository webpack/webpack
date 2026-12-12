## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ,[7,8] name[9,10] :[10,11] name[12,13] ,[13,14] string[15,18|16,17]="d" :[18,19] name[20,21] ,[21,22] name[23,28] name[29,30] ([30,31] )[31,32] {[33,34] }[34,35] ,[35,36] *[37,38] name[38,39] ([39,40] )[40,41] {[42,43] }[43,44] ,[44,45] name[46,49] name[50,51] ([51,52] )[52,53] {[54,55] }[55,56] ,[56,57] name[58,61] name[62,63] ([63,64] name[64,65] )[65,66] {[67,68] }[68,69] ,[69,70] name[71,80] :[80,81] name[82,83] ,[83,84] [[85,86] string[86,97|87,96]="__proto__" ][97,98] :[98,99] name[100,101] ,[101,102] name[103,112] }[113,114] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body: ExpressionStatement[0,114]
    expression: AssignmentExpression[0,114] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,114]
        properties[0]: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="a"
          value: Identifier[6,7] name="a"
        properties[1]: Property[9,13] kind="init"
          key: Identifier[9,10] name="b"
          value: Identifier[12,13] name="b"
        properties[2]: Property[15,21] kind="init"
          key: Literal[15,18] value="d" raw="'d'"
          value: Identifier[20,21] name="d"
        properties[3]: Property[23,35] method kind="init"
          key: Identifier[29,30] name="e"
          value: FunctionExpression[30,35] async
            body: BlockStatement[33,35]
        properties[4]: Property[37,44] method kind="init"
          key: Identifier[38,39] name="f"
          value: FunctionExpression[39,44] generator
            body: BlockStatement[42,44]
        properties[5]: Property[46,56] kind="get"
          key: Identifier[50,51] name="h"
          value: FunctionExpression[51,56]
            body: BlockStatement[54,56]
        properties[6]: Property[58,69] kind="set"
          key: Identifier[62,63] name="h"
          value: FunctionExpression[63,69]
            params: Identifier[64,65] name="v"
            body: BlockStatement[67,69]
        properties[7]: Property[71,83] kind="init"
          key: Identifier[71,80] name="__proto__"
          value: Identifier[82,83] name="p"
        properties[8]: Property[85,101] computed kind="init"
          key: Literal[86,97] value="__proto__" raw="'__proto__'"
          value: Identifier[100,101] name="q"
        properties[9]: Property[103,112] shorthand kind="init"
          key: Identifier[103,112] name="__proto__"
          value: Identifier[103,112] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    a: a,
    b: b,
    d: d,
    async e() {},
    * f() {},
    get h() {},
    set h(v) {},
    __proto__: p,
    ["__proto__"]: q,
    ["__proto__"]: __proto__
  };
```

## prints {"mode":"minify"}: code

```
x={a:a,b:b,d:d,async e(){},*f(){},get h(){},set h(v){},__proto__:p,["__proto__"]:q,["__proto__"]:__proto__};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x={a:a,b:b,d:d,async e(){},*f(){},get h(){},set h(_){},__proto__:p,["__proto__"]:q,["__proto__"]:__proto__};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x={a:a,b:b,d:d,async e(){},*f(){},get h(){},set h(_){},__proto__:p,["__proto__"]:q,["__proto__"]:__proto__};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x={a,b,'d':d,async e(){},*f(){},get h(){},set h(v){},__proto__:p,['__proto__']:q,__proto__};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x={a:a,b:b,d:d,async e(){},*f(){},get h(){},set h(_){},__proto__:p,["__proto__"]:q,["__proto__"]:__proto__}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x={a,b,d,async e(){},*f(){},get h(){},set h(_){},__proto__:p,[`__proto__`]:q,__proto__};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x={a,b,d,async e(){},*f(){},get h(){},set h(_){},__proto__:p,[`__proto__`]:q,__proto__};
```

## prints {"mode":"copy"}: code

```
x = { a, b: b, 'd': d, async e() {}, *f() {}, get h() {}, set h(v) {}, __proto__: p, ['__proto__']: q, __proto__ }
```
