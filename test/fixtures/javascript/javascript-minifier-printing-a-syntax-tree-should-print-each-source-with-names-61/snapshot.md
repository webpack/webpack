## tokenizes: tokens

```
num[0,1] in[2,4] name[5,6] ;[6,7] num[8,11] in[12,14] name[15,16] ;[16,17] num[18,20]=0.5 in[21,23] name[24,25] ;[25,26] regexp[27,30|28,29]=/x/ in[31,33] name[34,35] ;[35,36] regexp[37,40|38,39]=/x/ instanceof[41,51] name[52,53] ;[53,54] name[55,56] in[57,59] name[60,61] ;[61,62] name[63,64] instanceof[65,75] name[76,77] ;[77,78] num[79,80] instanceof[81,91] name[92,93] ;[93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="in"
      left: Literal[0,1] value=1 raw="1"
      right: Identifier[5,6] name="a"
  body[1]: ExpressionStatement[8,17]
    expression: BinaryExpression[8,16] operator="in"
      left: Literal[8,11] value=1.5 raw="1.5"
      right: Identifier[15,16] name="a"
  body[2]: ExpressionStatement[18,26]
    expression: BinaryExpression[18,25] operator="in"
      left: Literal[18,20] value=0.5 raw=".5"
      right: Identifier[24,25] name="a"
  body[3]: ExpressionStatement[27,36]
    expression: BinaryExpression[27,35] operator="in"
      left: Literal[27,30] raw="/x/"
      right: Identifier[34,35] name="a"
  body[4]: ExpressionStatement[37,54]
    expression: BinaryExpression[37,53] operator="instanceof"
      left: Literal[37,40] raw="/x/"
      right: Identifier[52,53] name="a"
  body[5]: ExpressionStatement[55,62]
    expression: BinaryExpression[55,61] operator="in"
      left: Identifier[55,56] name="a"
      right: Identifier[60,61] name="b"
  body[6]: ExpressionStatement[63,78]
    expression: BinaryExpression[63,77] operator="instanceof"
      left: Identifier[63,64] name="a"
      right: Identifier[76,77] name="b"
  body[7]: ExpressionStatement[79,94]
    expression: BinaryExpression[79,93] operator="instanceof"
      left: Literal[79,80] value=1 raw="1"
      right: Identifier[92,93] name="a"
```

## prints {"mode":"beautify"}: code

```
1 in a;
1.5 in a;
.5 in a;
/x/  in a;
/x/  instanceof a;
a in b;
a instanceof b;
1 instanceof a;
```

## prints {"mode":"minify"}: code

```
1 in a;1.5 in a;.5 in a;/x/ in a;/x/ instanceof a;a in b;a instanceof b;1 instanceof a;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
1 in a,1.5 in a,.5 in a,/x/ in a,/x/ instanceof a,a in b,a instanceof b,1 instanceof a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
1 in a,1.5 in a,.5 in a,/x/ in a,/x/ instanceof a,a in b,a instanceof b,1 instanceof a;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
1 in a,1.5 in a,.5 in a,/x/ in a,/x/ instanceof a,a in b,a instanceof b,1 instanceof a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
1 in a,1.5 in a,.5 in a,/x/ in a,/x/ instanceof a,a in b,a instanceof b,1 instanceof a

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
1 in a,1.5 in a,.5 in a,/x/ in a,/x/ instanceof a,a in b,a instanceof b,1 instanceof a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
1 in a,1.5 in a,.5 in a,/x/ in a,/x/ instanceof a,a in b,a instanceof b,1 instanceof a;
```

## prints {"mode":"copy"}: code

```
1 in a; 1.5 in a; .5 in a; /x/ in a; /x/ instanceof a; a in b; a instanceof b; 1 instanceof a;
```
