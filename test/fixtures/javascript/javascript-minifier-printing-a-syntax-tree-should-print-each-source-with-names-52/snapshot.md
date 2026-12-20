## tokenizes: tokens

```
name[0,1] &&[2,4] comment[5,13|7,11|5,7]/* ([13,14] comment[14,22|16,20|14,16]/* ([22,23] comment[23,31|25,29|23,25]/* name[31,32] =[33,34] name[35,36] )[36,37] ||[38,40] ([41,42] name[42,43] _=[44,46] name[47,48] ,[48,49] name[50,51] _=[52,54] name[55,56] )[56,57] )[57,58] ;[58,59] ([60,61] num[61,62] ,[62,63] name[64,65] )[65,66] ([66,67] comment[67,75|69,73|67,69]/* ([76,77] comment[77,85|79,83|77,79]/* name[86,87] )[87,88] )[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: ExpressionStatement[0,59]
    expression: LogicalExpression[0,58] operator="&&"
      left: Identifier[0,1] name="x"
      right: LogicalExpression[22,57] operator="||"
        left: AssignmentExpression[31,36] operator="="
          left: Identifier[31,32] name="b"
          right: Identifier[35,36] name="a"
        right: SequenceExpression[42,56]
          expressions[0]: AssignmentExpression[42,48] operator="-="
            left: Identifier[42,43] name="b"
            right: Identifier[47,48] name="a"
          expressions[1]: AssignmentExpression[50,56] operator="^="
            left: Identifier[50,51] name="b"
            right: Identifier[55,56] name="a"
  body[1]: ExpressionStatement[60,89]
    expression: CallExpression[60,89]
      callee: SequenceExpression[61,65]
        expressions[0]: Literal[61,62] value=0 raw="0"
        expressions[1]: Identifier[64,65] name="j"
      arguments: Identifier[86,87] name="f"
```

## prints {"mode":"beautify"}: code

```
x && ((b = a) || (b -= a, b ^= a));
(0, j)(f);
```

## prints {"mode":"minify"}: code

```
x&&((b=a)||(b-=a,b^=a));(0,j)(f);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x&&(/*! a */ /*! b */ /*! c */(b=a)||(b-=a,b^=a)),j(/*! d */ /*! e */f);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x&&(/*! a */ /*! b */ /*! c */(b=a)||(b-=a,b^=a)),j(/*! d */ /*! e */f);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x&&(/*! a */ /*! b */ /*! c */(b=a)||(b-=a,b^=a)),j(/*! d */ /*! e */f);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x&&(/*! a */ /*! b */ /*! c */(b=a)||(b-=a,b^=a)),j(/*! d */ /*! e */f)

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x&&(/*! a */ /*! b */ /*! c */(b=a)||(b-=a,b^=a)),j(/*! d */ /*! e */f);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x&&(/*! a */ /*! b */ /*! c */(b=a)||(b-=a,b^=a)),j(/*! d */ /*! e */f);
```

## prints {"mode":"copy"}: code

```
x && /*! a */(/*! b */(/*! c */b = a) || (b -= a, b ^= a)); (0, j)(/*! d */ (/*! e */ f))
```
