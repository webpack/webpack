## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] in[11,13] [[14,15] ][15,16] )[16,17] ;[17,18] for[19,22] ([23,24] name[24,29] .[29,30] name[30,33] in[34,36] [[37,38] ][38,39] )[39,40] ;[40,41] for[42,45] ([46,47] name[47,52] ([52,53] )[53,54] .[54,55] name[55,58] in[59,61] [[62,63] ][63,64] )[64,65] ;[65,66] for[67,70] ([71,72] name[72,77] `[77,78] template[78,78] `[78,79] .[79,80] name[80,83] in[84,86] [[87,88] ][88,89] )[89,90] ;[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: ForInStatement[0,18]
    left: Identifier[5,10] name="using"
    right: ArrayExpression[14,16]
    body: EmptyStatement[17,18]
  body[1]: ForInStatement[19,41]
    left: MemberExpression[24,33]
      object: Identifier[24,29] name="using"
      property: Identifier[30,33] name="foo"
    right: ArrayExpression[37,39]
    body: EmptyStatement[40,41]
  body[2]: ForInStatement[42,66]
    left: MemberExpression[47,58]
      object: CallExpression[47,54]
        callee: Identifier[47,52] name="using"
      property: Identifier[55,58] name="foo"
    right: ArrayExpression[62,64]
    body: EmptyStatement[65,66]
  body[3]: ForInStatement[67,91]
    left: MemberExpression[72,83]
      object: TaggedTemplateExpression[72,79]
        tag: Identifier[72,77] name="using"
        quasi: TemplateLiteral[77,79]
          quasis: TemplateElement[78,78] value={"raw":"","cooked":""} tail
      property: Identifier[80,83] name="foo"
    right: ArrayExpression[87,89]
    body: EmptyStatement[90,91]
```

## prints {"mode":"beautify"}: code

```
for (using in []) ;
for (using.foo in []) ;
for (using().foo in []) ;
for (using``.foo in []) ;
```

## prints {"mode":"minify"}: code

```
for(using in[]);for(using.foo in[]);for(using().foo in[]);for(using``.foo in[]);
```

## prints {"mode":"copy"}: code

```
for (using in []);
for (using.foo in []);
for (using().foo in []);
for (using``.foo in []);

```
