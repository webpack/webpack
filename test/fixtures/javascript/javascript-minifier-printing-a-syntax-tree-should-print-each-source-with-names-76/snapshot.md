## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] name[9,10] ,[10,11] if[12,14] :[14,15] name[16,19] ,[19,20] name[21,22] :[22,23] name[24,27] ,[27,28] name[29,37] :[37,38] num[39,44]=null ,[44,45] name[46,47] :[47,48] num[49,54]=null ,[54,55] name[56,61] :[61,62] name[63,68] ,[68,69] name[70,73] :[73,74] name[75,78] ,[78,79] name[80,83] :[83,84] name[85,88] ,[88,89] name[90,96] :[96,97] name[98,99] }[100,101] ;[101,102] name[103,104] =[105,106] {[107,108] name[109,112] ([112,113] )[113,114] {[115,116] }[116,117] ,[117,118] name[119,122] ([122,123] name[123,124] )[124,125] {[126,127] }[127,128] ,[128,129] name[130,135] ([135,136] )[136,137] {[138,139] }[139,140] ,[140,141] *[142,143] name[143,146] ([146,147] )[147,148] {[149,150] }[150,151] ,[151,152] name[153,158] *[159,160] name[160,162] ([162,163] )[163,164] {[165,166] }[166,167] ,[167,168] name[169,172] [[173,174] name[174,175] ][175,176] ([176,177] )[177,178] {[179,180] }[180,181] ,[181,182] name[183,186] [[187,188] name[188,189] ][189,190] ([190,191] name[191,192] )[192,193] {[194,195] }[195,196] ,[196,197] name[198,203] [[204,205] name[205,206] ][206,207] ([207,208] )[208,209] {[210,211] }[211,212] ,[212,213] string[214,217|215,216]="q" ([217,218] )[218,219] {[220,221] }[221,222] ,[222,223] num[224,225] ([225,226] )[226,227] {[228,229] }[229,230] ,[230,231] [[232,233] name[233,234] ][234,235] :[235,236] num[237,238] }[239,240] ;[240,241] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: ExpressionStatement[0,102]
    expression: AssignmentExpression[0,101] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,101]
        properties[0]: Property[6,10] kind="init"
          key: Identifier[6,7] name="a"
          value: Identifier[9,10] name="a"
        properties[1]: Property[12,19] kind="init"
          key: Identifier[12,14] name="if"
          value: Identifier[16,19] name="if_"
        properties[2]: Property[21,27] kind="init"
          key: Identifier[21,22] name="b"
          value: Identifier[24,27] name="if_"
        properties[3]: Property[29,44] kind="init"
          key: Identifier[29,37] name="Infinity"
          value: Literal[39,44] value=null raw="1e999"
        properties[4]: Property[46,54] kind="init"
          key: Identifier[46,47] name="c"
          value: Literal[49,54] value=null raw="1e999"
        properties[5]: Property[56,68] kind="init"
          key: Identifier[56,61] name="async"
          value: Identifier[63,68] name="async"
        properties[6]: Property[70,78] kind="init"
          key: Identifier[70,73] name="get"
          value: Identifier[75,78] name="get"
        properties[7]: Property[80,88] kind="init"
          key: Identifier[80,83] name="set"
          value: Identifier[85,88] name="set"
        properties[8]: Property[90,99] kind="init"
          key: Identifier[90,96] name="static"
          value: Identifier[98,99] name="s"
  body[1]: ExpressionStatement[103,241]
    expression: AssignmentExpression[103,240] operator="="
      left: Identifier[103,104] name="x"
      right: ObjectExpression[107,240]
        properties[0]: Property[109,117] method kind="init"
          key: Identifier[109,112] name="get"
          value: FunctionExpression[112,117]
            body: BlockStatement[115,117]
        properties[1]: Property[119,128] method kind="init"
          key: Identifier[119,122] name="set"
          value: FunctionExpression[122,128]
            params: Identifier[123,124] name="v"
            body: BlockStatement[126,128]
        properties[2]: Property[130,140] method kind="init"
          key: Identifier[130,135] name="async"
          value: FunctionExpression[135,140]
            body: BlockStatement[138,140]
        properties[3]: Property[142,151] method kind="init"
          key: Identifier[143,146] name="gen"
          value: FunctionExpression[146,151] generator
            body: BlockStatement[149,151]
        properties[4]: Property[153,167] method kind="init"
          key: Identifier[160,162] name="ag"
          value: FunctionExpression[162,167] generator async
            body: BlockStatement[165,167]
        properties[5]: Property[169,181] computed kind="get"
          key: Identifier[174,175] name="k"
          value: FunctionExpression[176,181]
            body: BlockStatement[179,181]
        properties[6]: Property[183,196] computed kind="set"
          key: Identifier[188,189] name="k"
          value: FunctionExpression[190,196]
            params: Identifier[191,192] name="v"
            body: BlockStatement[194,196]
        properties[7]: Property[198,212] computed method kind="init"
          key: Identifier[205,206] name="k"
          value: FunctionExpression[207,212] async
            body: BlockStatement[210,212]
        properties[8]: Property[214,222] method kind="init"
          key: Literal[214,217] value="q" raw="'q'"
          value: FunctionExpression[217,222]
            body: BlockStatement[220,222]
        properties[9]: Property[224,230] method kind="init"
          key: Literal[224,225] value=1 raw="1"
          value: FunctionExpression[225,230]
            body: BlockStatement[228,230]
        properties[10]: Property[232,238] computed kind="init"
          key: Identifier[233,234] name="k"
          value: Literal[237,238] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x =
  {
    a: a,
    if: if_,
    b: if_,
    Infinity: 1 / 0,
    c: 1 / 0,
    async: async,
    get: get,
    set: set,
    static: s
  };
x =
  {
    get() {},
    set(v) {},
    async() {},
    * gen() {},
    async* ag() {},
    get [k]() {},
    set [k](v) {},
    async [k]() {},
    q() {},
    1() {},
    [k]: 1
  };
```

## prints {"mode":"minify"}: code

```
x={a:a,if:if_,b:if_,Infinity:1/0,c:1/0,async:async,get:get,set:set,static:s};x={get(){},set(v){},async(){},*gen(){},async*ag(){},get[k](){},set[k](v){},async[k](){},q(){},1(){},[k]:1};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x={a:a,if:if_,b:if_,Infinity:1/0,c:1/0,async:async,get:get,set:set,static:s},x={get(){},set(s){},async(){},*gen(){},async*ag(){},get[k](){},set[k](s){},async[k](){},q(){},1(){},[k]:1};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x={a:a,if:if_,b:if_,Infinity:1/0,c:1/0,async:async,get:get,set:set,static:s},x={get(){},set(s){},async(){},*gen(){},async*ag(){},get[k](){},set[k](s){},async[k](){},q(){},1(){},[k]:1};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x={a,if:if_,b:if_,Infinity:1/0,c:1/0,async,get,set,static:s},x={get(){},set(v){},async(){},*gen(){},async*ag(){},get[k](){},set[k](v){},async[k](){},'q'(){},1(){},[k]:1};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x={a:a,"if":if_,b:if_,Infinity:1/0,c:1/0,async:async,get:get,set:set,"static":s},x={get(){},set(s){},async(){},*gen(){},async*ag(){},get[k](){},set[k](s){},async[k](){},q(){},1(){},[k]:1}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x={a,if:if_,b:if_,Infinity:1/0,c:1/0,async,get,set,static:s},x={get(){},set(s){},async(){},*gen(){},async*ag(){},get[k](){},set[k](s){},async[k](){},q(){},1(){},[k]:1};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x={a,if:if_,b:if_,Infinity:1/0,c:1/0,async,get,set,static:s},x={get(){},set(s){},async(){},*gen(){},async*ag(){},get[k](){},set[k](s){},async[k](){},q(){},1(){},[k]:1};
```

## prints {"mode":"copy"}: code

```
x = { a: a, if: if_, b: if_, Infinity: 1e999, c: 1e999, async: async, get: get, set: set, static: s }; x = { get() {}, set(v) {}, async() {}, *gen() {}, async *ag() {}, get [k]() {}, set [k](v) {}, async [k]() {}, 'q'() {}, 1() {}, [k]: 1 };
```
