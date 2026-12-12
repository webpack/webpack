## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] name[14,16] )[16,17] ;[17,18] for[19,22] ([23,24] name[24,29] .[29,30] name[30,33] name[34,36] name[37,39] )[39,40] ;[40,41] for[42,45] ([46,47] name[47,52] ([52,53] )[53,54] .[54,55] name[55,58] name[59,61] name[62,64] )[64,65] ;[65,66] for[67,70] ([71,72] name[72,77] `[77,78] template[78,78] `[78,79] .[79,80] name[80,83] name[84,86] name[87,89] )[89,90] ;[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: ForOfStatement[0,18]
    left: Identifier[5,10] name="using"
    right: Identifier[14,16] name="of"
    body: EmptyStatement[17,18]
  body[1]: ForOfStatement[19,41]
    left: MemberExpression[24,33]
      object: Identifier[24,29] name="using"
      property: Identifier[30,33] name="foo"
    right: Identifier[37,39] name="of"
    body: EmptyStatement[40,41]
  body[2]: ForOfStatement[42,66]
    left: MemberExpression[47,58]
      object: CallExpression[47,54]
        callee: Identifier[47,52] name="using"
      property: Identifier[55,58] name="foo"
    right: Identifier[62,64] name="of"
    body: EmptyStatement[65,66]
  body[3]: ForOfStatement[67,91]
    left: MemberExpression[72,83]
      object: TaggedTemplateExpression[72,79]
        tag: Identifier[72,77] name="using"
        quasi: TemplateLiteral[77,79]
          quasis: TemplateElement[78,78] value={"raw":"","cooked":""} tail
      property: Identifier[80,83] name="foo"
    right: Identifier[87,89] name="of"
    body: EmptyStatement[90,91]
```

## prints {"mode":"beautify"}: code

```
for (using of of) ;
for (using.foo of of) ;
for (using().foo of of) ;
for (using``.foo of of) ;
```

## prints {"mode":"minify"}: code

```
for(using of of);for(using.foo of of);for(using().foo of of);for(using``.foo of of);
```

## prints {"mode":"copy"}: code

```
for (using of of);
for (using.foo of of);
for (using().foo of of);
for (using``.foo of of);

```
