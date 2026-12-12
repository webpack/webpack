## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] in[11,13] name[14,15] )[15,16] ;[16,17] for[18,21] ([22,23] name[23,26] [[27,28] name[28,29] ][29,30] name[31,33] name[34,35] )[35,36] ;[36,37] for[38,41] ([42,43] const[43,48] {[49,50] name[51,52] }[53,54] name[55,57] name[58,59] )[59,60] ;[60,61] for[62,65] ([66,67] var[67,70] name[71,72] =[73,74] num[75,76] ,[76,77] name[78,79] =[80,81] num[82,83] ;[83,84] name[85,86] </>/<=/>=[87,88] name[89,90] ;[90,91] name[92,93] ++/--[93,95] ,[95,96] name[97,98] ++/--[98,100] )[100,101] ;[101,102] for[103,106] ([107,108] name[108,111] name[112,113] =[114,115] num[116,117] ;[117,118] ;[118,119] )[119,120] ;[120,121] for[122,125] ([126,127] name[127,128] .[128,129] name[129,130] in[131,133] name[134,135] )[135,136] ;[136,137] for[138,141] ([142,143] [[143,144] name[144,145] ,[145,146] name[147,148] ][148,149] name[150,152] name[153,154] )[154,155] ;[155,156] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: ForInStatement[0,17]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="a"
    right: Identifier[14,15] name="b"
    body: EmptyStatement[16,17]
  body[1]: ForOfStatement[18,37]
    left: VariableDeclaration[23,30] kind="let"
      declarations: VariableDeclarator[27,30]
        id: ArrayPattern[27,30]
          elements: Identifier[28,29] name="a"
    right: Identifier[34,35] name="b"
    body: EmptyStatement[36,37]
  body[2]: ForOfStatement[38,61]
    left: VariableDeclaration[43,54] kind="const"
      declarations: VariableDeclarator[49,54]
        id: ObjectPattern[49,54]
          properties: Property[51,52] shorthand kind="init"
            key: Identifier[51,52] name="a"
            value: Identifier[51,52] name="a"
    right: Identifier[58,59] name="b"
    body: EmptyStatement[60,61]
  body[3]: ForStatement[62,102]
    init: VariableDeclaration[67,83] kind="var"
      declarations[0]: VariableDeclarator[71,76]
        id: Identifier[71,72] name="i"
        init: Literal[75,76] value=0 raw="0"
      declarations[1]: VariableDeclarator[78,83]
        id: Identifier[78,79] name="j"
        init: Literal[82,83] value=1 raw="1"
    test: BinaryExpression[85,90] operator="<"
      left: Identifier[85,86] name="i"
      right: Identifier[89,90] name="j"
    update: SequenceExpression[92,100]
      expressions[0]: UpdateExpression[92,95] operator="++"
        argument: Identifier[92,93] name="i"
      expressions[1]: UpdateExpression[97,100] operator="--"
        argument: Identifier[97,98] name="j"
    body: EmptyStatement[101,102]
  body[4]: ForStatement[103,121]
    init: VariableDeclaration[108,117] kind="let"
      declarations: VariableDeclarator[112,117]
        id: Identifier[112,113] name="i"
        init: Literal[116,117] value=0 raw="0"
    body: EmptyStatement[120,121]
  body[5]: ForInStatement[122,137]
    left: MemberExpression[127,130]
      object: Identifier[127,128] name="x"
      property: Identifier[129,130] name="y"
    right: Identifier[134,135] name="z"
    body: EmptyStatement[136,137]
  body[6]: ForOfStatement[138,156]
    left: ArrayPattern[143,149]
      elements[0]: Identifier[144,145] name="a"
      elements[1]: Identifier[147,148] name="b"
    right: Identifier[153,154] name="c"
    body: EmptyStatement[155,156]
```

## prints {"mode":"beautify"}: code

```
for (var a in b) ;
for (let [a] of b) ;
for (const { a } of b) ;
for (var i = 0, j = 1; i < j; i++, j--) ;
for (let i = 0; ;) ;
for (x.y in z) ;
for ([a, b] of c) ;
```

## prints {"mode":"minify"}: code

```
for(var a in b);for(let[a]of b);for(const{a}of b);for(var i=0,j=1;i<j;i++,j--);for(let i=0;;);for(x.y in z);for([a,b]of c);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
for(var a in b);for(let[o]of b);for(let{a:o}of b);for(var i=0,j=1;i<j;i++,j--);for(;;);for(x.y in z);for([a,b]of c);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
for(var a in b);for(let[o]of b);for(let{a:o}of b);for(var i=0,j=1;i<j;i++,j--);for(;;);for(x.y in z);for([a,b]of c);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
for(var a in b);for(let[a]of b);for(let{a}of b);for(var i=0,j=1;i<j;i++,j--);for(;;);for(x.y in z);for([a,b]of c);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
for(var a in b);for(let[o]of b);for(let{a:o}of b);for(var i=0,j=1;i<j;i++,j--);for(;;);for(x.y in z);for([a,b]of c);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
for(var a in b);for(let[o]of b);for(let{a}of b);for(var i=0,j=1;i<j;i++,j--);for(;;);for(x.y in z);for([a,b]of c);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
for(var a in b);for(let[o]of b);for(let{a}of b);for(var i=0,j=1;i<j;i++,j--);for(;;);for(x.y in z);for([a,b]of c);
```

## prints {"mode":"copy"}: code

```
for (var a in b); for (let [a] of b); for (const { a } of b); for (var i = 0, j = 1; i < j; i++, j--); for (let i = 0;;); for (x.y in z); for ([a, b] of c);
```
