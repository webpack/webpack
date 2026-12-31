## blanks: code

```
for (using of         = a();;) break;
for (using of = b();;) break;
{
	using of         = c();
}

```

## writes TypeScript's nodes: tree

```
Program[0,97] sourceType="module"
  body[0]: ForStatement[0,37]
    init: VariableDeclaration[5,27] kind="using"
      declarations: VariableDeclarator[11,27]
        id: Identifier[11,21] name="of"
          typeAnnotation: TSTypeAnnotation[13,21]
            typeAnnotation: TSTypeReference[15,21]
              typeName: Identifier[15,21] name="Reader"
        init: CallExpression[24,27]
          callee: Identifier[24,25] name="a"
    body: BreakStatement[31,37]
  body[1]: ForStatement[38,67]
    init: VariableDeclaration[43,57] kind="using"
      declarations: VariableDeclarator[49,57]
        id: Identifier[49,51] name="of"
        init: CallExpression[54,57]
          callee: Identifier[54,55] name="b"
    body: BreakStatement[61,67]
  body[2]: BlockStatement[68,96]
    body: VariableDeclaration[71,94] kind="using"
      declarations: VariableDeclarator[77,93]
        id: Identifier[77,87] name="of"
          typeAnnotation: TSTypeAnnotation[79,87]
            typeAnnotation: TSTypeReference[81,87]
              typeName: Identifier[81,87] name="Reader"
        init: CallExpression[90,93]
          callee: Identifier[90,91] name="c"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
for (using of: Reader = a(); ;) break;
for (using of = b(); ;) break;
{
  using of: Reader = c();
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
for(using of:Reader=a();;)break;for(using of=b();;)break;{using of:Reader=c()}
```

## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] =[22,23] name[24,25] ([25,26] )[26,27] ;[27,28] ;[28,29] )[29,30] break[31,36] ;[36,37] for[38,41] ([42,43] name[43,48] name[49,51] =[52,53] name[54,55] ([55,56] )[56,57] ;[57,58] ;[58,59] )[59,60] break[61,66] ;[66,67] {[68,69] name[71,76] name[77,79] =[88,89] name[90,91] ([91,92] )[92,93] ;[93,94] }[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: ForStatement[0,37]
    init: VariableDeclaration[5,27] kind="using"
      declarations: VariableDeclarator[11,27]
        id: Identifier[11,13] name="of"
        init: CallExpression[24,27]
          callee: Identifier[24,25] name="a"
    body: BreakStatement[31,37]
  body[1]: ForStatement[38,67]
    init: VariableDeclaration[43,57] kind="using"
      declarations: VariableDeclarator[49,57]
        id: Identifier[49,51] name="of"
        init: CallExpression[54,57]
          callee: Identifier[54,55] name="b"
    body: BreakStatement[61,67]
  body[2]: BlockStatement[68,96]
    body: VariableDeclaration[71,94] kind="using"
      declarations: VariableDeclarator[77,93]
        id: Identifier[77,79] name="of"
        init: CallExpression[90,93]
          callee: Identifier[90,91] name="c"
```

## prints {"mode":"beautify"}: code

```
for (using of = a(); ;) break;
for (using of = b(); ;) break;
{
  using of = c();
}
```

## prints {"mode":"minify"}: code

```
for(using of=a();;)break;for(using of=b();;)break;{using of=c()}
```

## prints {"mode":"copy"}: code

```
for (using of         = a();;) break;
for (using of = b();;) break;
{
	using of         = c();
}

```
