## tokenizes: tokens

```
name[0,1] =[2,3] num[4,6]=1n +/-[7,8] num[9,14]=31n +/-[15,16] num[17,23]=1000n ;[23,24] name[25,26] =[27,28] num[29,38]=1000000 ;[38,39] name[40,41] =[42,43] num[44,46]=0.5 ;[46,47] name[48,49] =[50,51] num[52,58] ;[58,59] name[60,61] =[62,63] num[64,68] ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="a"
      right: BinaryExpression[4,23] operator="+"
        left: BinaryExpression[4,14] operator="+"
          left: Literal[4,6] value=1n raw="1n"
          right: Literal[9,14] value=31n raw="0x1Fn"
        right: Literal[17,23] value=1000n raw="1_000n"
  body[1]: ExpressionStatement[25,39]
    expression: AssignmentExpression[25,38] operator="="
      left: Identifier[25,26] name="b"
      right: Literal[29,38] value=1000000 raw="1_000_000"
  body[2]: ExpressionStatement[40,47]
    expression: AssignmentExpression[40,46] operator="="
      left: Identifier[40,41] name="c"
      right: Literal[44,46] value=0.5 raw=".5"
  body[3]: ExpressionStatement[48,59]
    expression: AssignmentExpression[48,58] operator="="
      left: Identifier[48,49] name="e"
      right: Literal[52,58] value=0.0001 raw="0.0001"
  body[4]: ExpressionStatement[60,69]
    expression: AssignmentExpression[60,68] operator="="
      left: Identifier[60,61] name="f"
      right: Literal[64,68] value=1e-7 raw="1e-7"
```

## prints {"mode":"beautify"}: code

```
a = 1n + 0x1Fn + 1000n;
b = 1e6;
c = .5;
e = 1e-4;
f = 1e-7;
```

## prints {"mode":"minify"}: code

```
a=1n+0x1Fn+1000n;b=1e6;c=.5;e=1e-4;f=1e-7;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a=1032n,b=1e6,c=.5,e=1e-4,f=1e-7;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a=1032n,b=1e6,c=.5,e=1e-4,f=1e-7;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a=1032n,b=1_000_000,c=.5,e=0.0001,f=1e-7;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a=1032n,b=1e6,c=.5,e=1e-4,f=1e-7

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a=1032n,b=1e6,c=.5,e=1e-4,f=1e-7;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a=1032n,b=1e6,c=.5,e=1e-4,f=1e-7;
```

## prints {"mode":"copy"}: code

```
a = 1n + 0x1Fn + 1_000n; b = 1_000_000; c = .5; e = 0.0001; f = 1e-7;
```
