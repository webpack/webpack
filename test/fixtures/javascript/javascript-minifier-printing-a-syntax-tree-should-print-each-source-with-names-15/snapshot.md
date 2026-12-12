## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] ([13,14] name[14,15] in[16,18] name[19,20] )[20,21] ;[21,22] name[23,24] ;[24,25] )[25,26] {[27,28] }[28,29] for[30,33] ([34,35] const[35,40] name[41,42] name[43,45] ([46,47] name[47,48] ,[48,49] name[50,51] )[51,52] )[52,53] ;[54,55] for[56,59] ([60,61] name[61,62] =[63,64] ([65,66] num[66,67] in[68,70] name[71,72] )[72,73] ;[73,74] ;[74,75] )[75,76] {[77,78] }[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: ForStatement[0,29]
    init: VariableDeclaration[5,21] kind="var"
      declarations: VariableDeclarator[9,21]
        id: Identifier[9,10] name="i"
        init: BinaryExpression[14,20] operator="in"
          left: Identifier[14,15] name="a"
          right: Identifier[19,20] name="b"
    test: Identifier[23,24] name="i"
    body: BlockStatement[27,29]
  body[1]: ForOfStatement[30,55]
    left: VariableDeclaration[35,42] kind="const"
      declarations: VariableDeclarator[41,42]
        id: Identifier[41,42] name="k"
    right: SequenceExpression[47,51]
      expressions[0]: Identifier[47,48] name="a"
      expressions[1]: Identifier[50,51] name="b"
    body: EmptyStatement[54,55]
  body[2]: ForStatement[56,79]
    init: AssignmentExpression[61,73] operator="="
      left: Identifier[61,62] name="x"
      right: BinaryExpression[66,72] operator="in"
        left: Literal[66,67] value=1 raw="1"
        right: Identifier[71,72] name="o"
    body: BlockStatement[77,79]
```

## prints {"mode":"beautify"}: code

```
for (var i = (a in b); i;) {}
for (const k of (a, b)) ;
for ((x = 1 in o); ;) {}
```

## prints {"mode":"minify"}: code

```
for(var i=(a in b);i;){}for(const k of(a,b));for((x=1 in o);;){}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
for(var i=(a in b);i;);for(let o of(a,b));for((x=1 in o);;);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
for(var i=(a in b);i;);for(let o of(a,b));for((x=1 in o);;);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
for(var i=(a in b);i;);for(let k of(a,b));for((x=1 in o);;);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
for(var i=(a in b);i;);for(let o of(a,b));for((x=1 in o);;);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
for(var i=(a in b);i;);for(let o of(a,b));for((x=1 in o);;);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
for(var i=(a in b);i;);for(let o of(a,b));for((x=1 in o);;);
```

## prints {"mode":"copy"}: code

```
for (var i = (a in b); i;) {} for (const k of (a, b)) ; for (x = (1 in o);;) {}
```
