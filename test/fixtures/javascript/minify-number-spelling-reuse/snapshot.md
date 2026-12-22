## tokenizes: tokens

```
length 526, sha256 60a8a071d4eb0414
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] num[13,17] ,[17,18] num[18,25] ,[25,26] num[26,32] ,[32,33] num[33,43] ,[43,44] num[44,51]=125000000000000000000 ,[51,52] +/-[52,53] num[53,57] ,[57,58] +
…
0000000000000000 ,[99,100] +/-[100,101] num[101,105] ,[105,106] +/-[106,107] num[107,108] ][108,109] ,[109,110] {[110,111] num[111,118] :[118,119] num[119,126] }[126,127] )[127,128] ;[128,129] end=129
```

## parses: tree

```
length 1647, sha256 b6176714af8fc564
Program[0,129] sourceType="module"
  body: ExpressionStatement[0,129]
    expression: CallExpression[0,128]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        
…
]: ObjectExpression[110,127]
        properties: Property[111,126] kind="init"
          key: Literal[111,118] value=1000000 raw="1000000"
          value: Literal[119,126] value=1000000 raw="1000000"
```

## prints {"mode":"beautify"}: code

```
console.log(
  [
    1001,
    1e6,
    255e3,
    123e-8,
    125e18,
    -1001,
    -0,
    1001,
    1e6,
    255e3,
    123e-8,
    125e18,
    -1001,
    -0
  ],
  { 1e6: 1e6 }
);
```

## prints {"mode":"minify"}: code

```
console.log([1001,1e6,255e3,123e-8,125e18,-1001,-0,1001,1e6,255e3,123e-8,125e18,-1001,-0],{1e6:1e6});
```

## prints {"mode":"copy"}: code

```
console.log([1001,1000000,255000,0.00000123,1.25e20,-1001,-0,1001,1000000,255000,0.00000123,1.25e20,-1001,-0],{1000000:1000000});
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
console.log([1001,1e6,255e3,123e-8,125e18,-1001,-0,1001,1e6,255e3,123e-8,125e18,-1001,-0],{1e6:1e6});
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"keepNumbers":true}}: code

```
console.log([1001,1000000,255000,0.00000123,1.25e20,-1001,-0,1001,1000000,255000,0.00000123,1.25e20,-1001,-0],{1000000:1000000});
```
