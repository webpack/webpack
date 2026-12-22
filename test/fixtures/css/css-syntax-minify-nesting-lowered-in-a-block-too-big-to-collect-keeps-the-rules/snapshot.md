## tokenizes: tokens

```
length 379041, sha256 b05fe18b23e3a655
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] at-keyword[10,13|11,13] whitespace[13,14]
…
4,52905] ident[52905,52906] left-curly-bracket[52906,52907] ident[52907,52908] colon[52908,52909] number[52909,52910]integer right-curly-bracket[52910,52911] right-curly-bracket[52911,52912] end=52912
```

## parses: tree

```
length 979158, sha256 aed1cb344b4870d5
Stylesheet[0,52912]
  rules: QualifiedRule[0,52912] block[2,52912]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,10] block[5,10]
      prelude
…
relude[1]: Ident[52905,52906] value="b"
      declarations: Declaration[52907,52910] name="y" name[52907,52908] value[52909,52910]
        value: Number[52909,52910] value=1 integer value[52909,52910]
```

## prints {"mode":"beautify"}: code

```
length 55870, sha256 949296ba78948fe5
.p {
  .a {
    x: 1;
  }
  @st x0 x1 x2 x3 x4 x5 x6 x7 x8 x9 x10 x11 x12 x13 x14 x15 x16 x17 x18 x19 x20
    x21 x22 x23 x24 x25 x26 x27 x28 x29 x30 x31 x32 x33 x34 x35 x36 x37 x38 x39
    x40 x41 x4
…
x8972 x8973 x8974 x8975 x8976 x8977 x8978
    x8979 x8980 x8981 x8982 x8983 x8984 x8985 x8986 x8987 x8988 x8989 x8990
    x8991 x8992 x8993 x8994 x8995 x8996 x8997 x8998 x8999;
  .b {
    y: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
length 52912, sha256 9b9e22502ccf64a0
.p{.a{x:1}@st x0 x1 x2 x3 x4 x5 x6 x7 x8 x9 x10 x11 x12 x13 x14 x15 x16 x17 x18 x19 x20 x21 x22 x23 x24 x25 x26 x27 x28 x29 x30 x31 x32 x33 x34 x35 x36 x37 x38 x39 x40 x41 x42 x43 x44 x45 x46 x47 x48 
…
x8968 x8969 x8970 x8971 x8972 x8973 x8974 x8975 x8976 x8977 x8978 x8979 x8980 x8981 x8982 x8983 x8984 x8985 x8986 x8987 x8988 x8989 x8990 x8991 x8992 x8993 x8994 x8995 x8996 x8997 x8998 x8999;.b{y:1}}
```

## prints {"mode":"copy"}: code

```
length 52912, sha256 9b9e22502ccf64a0
.p{.a{x:1}@st x0 x1 x2 x3 x4 x5 x6 x7 x8 x9 x10 x11 x12 x13 x14 x15 x16 x17 x18 x19 x20 x21 x22 x23 x24 x25 x26 x27 x28 x29 x30 x31 x32 x33 x34 x35 x36 x37 x38 x39 x40 x41 x42 x43 x44 x45 x46 x47 x48 
…
x8968 x8969 x8970 x8971 x8972 x8973 x8974 x8975 x8976 x8977 x8978 x8979 x8980 x8981 x8982 x8983 x8984 x8985 x8986 x8987 x8988 x8989 x8990 x8991 x8992 x8993 x8994 x8995 x8996 x8997 x8998 x8999;.b{y:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
length 52917, sha256 5232d70f4ce04115
.p{@st x0 x1 x2 x3 x4 x5 x6 x7 x8 x9 x10 x11 x12 x13 x14 x15 x16 x17 x18 x19 x20 x21 x22 x23 x24 x25 x26 x27 x28 x29 x30 x31 x32 x33 x34 x35 x36 x37 x38 x39 x40 x41 x42 x43 x44 x45 x46 x47 x48 x49 x50
…
x8970 x8971 x8972 x8973 x8974 x8975 x8976 x8977 x8978 x8979 x8980 x8981 x8982 x8983 x8984 x8985 x8986 x8987 x8988 x8989 x8990 x8991 x8992 x8993 x8994 x8995 x8996 x8997 x8998 x8999}.p .a{x:1}.p .b{y:1}
```
