## tokenizes: tokens

```
name[0,1] =[2,3] comment[4,12|6,10|4,6]/* name[13,14] +/-[15,16] name[17,18] ;[18,19] name[20,21] =[22,23] comment[24,32|26,30|24,26]/* ([33,34] name[34,35] ,[35,36] name[37,38] )[38,39] .[39,40] name[40,41] ;[41,42] name[43,44] =[45,46] ([47,48] comment[48,56|50,54|48,50]/* name[57,58] )[58,59] `[59,60] template[60,61] `[61,62] ;[62,63] name[64,65] =[66,67] ([68,69] num[69,70] ,[70,71] name[72,73] )[73,74] ([74,75] name[75,76] comment[77,85|79,83|77,79]/* .[85,86] name[86,87] )[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[13,18] operator="+"
        left: Identifier[13,14] name="b"
        right: Identifier[17,18] name="c"
  body[1]: ExpressionStatement[20,42]
    expression: AssignmentExpression[20,41] operator="="
      left: Identifier[20,21] name="y"
      right: MemberExpression[33,41]
        object: SequenceExpression[34,38]
          expressions[0]: Identifier[34,35] name="c"
          expressions[1]: Identifier[37,38] name="d"
        property: Identifier[40,41] name="e"
  body[2]: ExpressionStatement[43,63]
    expression: AssignmentExpression[43,62] operator="="
      left: Identifier[43,44] name="z"
      right: TaggedTemplateExpression[47,62]
        tag: Identifier[57,58] name="f"
        quasi: TemplateLiteral[59,62]
          quasis: TemplateElement[60,61] value={"raw":"t","cooked":"t"} tail
  body[3]: ExpressionStatement[64,88]
    expression: AssignmentExpression[64,88] operator="="
      left: Identifier[64,65] name="w"
      right: CallExpression[68,88]
        callee: SequenceExpression[69,73]
          expressions[0]: Literal[69,70] value=0 raw="0"
          expressions[1]: Identifier[72,73] name="j"
        arguments: MemberExpression[75,87]
          object: Identifier[75,76] name="F"
          property: Identifier[86,87] name="Z"
```

## prints {"mode":"beautify"}: code

```
x = b + c;
y = (c, d).e;
z = f`t`;
w = (0, j)(F.Z);
```

## prints {"mode":"minify"}: code

```
x=b+c;y=(c,d).e;z=f`t`;w=(0,j)(F.Z);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x=/*! a */b+c,y=/*! b */(c,d).e,z=/*! c */f`t`,w=j(F/*! d */.Z);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x=/*! a */b+c,y=/*! b */(c,d).e,z=/*! c */f`t`,w=j(F/*! d */.Z);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x=/*! a */b+c,y=/*! b */(c,d).e,z=/*! c */f`t`,w=j(F/*! d */.Z);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x=/*! a */b+c,y=/*! b */(c,d).e,z=/*! c */f`t`,w=j(F/*! d */.Z)

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x=/*! a */b+c,y=/*! b */(c,d).e,z=/*! c */f`t`,w=j(F/*! d */.Z);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x=/*! a */b+c,y=/*! b */(c,d).e,z=/*! c */f`t`,w=j(F/*! d */.Z);
```

## prints {"mode":"copy"}: code

```
x = /*! a */ b + c; y = /*! b */ (c, d).e; z = (/*! c */ f)`t`; w = (0, j)(F /*! d */.Z)
```
