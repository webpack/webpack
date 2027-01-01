## tokenizes: tokens

```
length 9947210, sha256 ec2c075e9b4e61ee
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,26] whitespace[26,27] colon[27,28] function[28,31|28,30] delim[31,32] ident[32,33] comma[33,34] colon[34,35] ident[35,38] comma[38,39] col
…
34] semicolon[800034,800035] ident[800035,800036] left-curly-bracket[800036,800037] ident[800037,800040] colon[800040,800041] number[800041,800042]integer right-curly-bracket[800042,800043] end=800043
```

## parses: tree

```
length 25036442, sha256 f14e2c7e54f8c665
Stylesheet[0,800043]
  rules[0]: AtRule[0,800034] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,26] valu
…
 Ident[800035,800036] value="b"
    declarations: Declaration[800037,800042] name="top" name[800037,800040] value[800041,800042]
      value: Number[800041,800042] value=0 integer value[800041,800042]
```

## prints {"mode":"beautify"}: code

```
length 1600062, sha256 106b6c10c2c59807
@custom-selector :--unused
  :is(
    .a,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u
…
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u,
    :--u
  );
b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
length 800043, sha256 cccf67349503dbbc
@custom-selector :--unused :is(.a,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:
…
,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u);b{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
b{top:0}
```

## prints {"mode":"copy"}: code

```
length 800043, sha256 cccf67349503dbbc
@custom-selector :--unused :is(.a,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:
…
,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u,:--u);b{top:0}
```
