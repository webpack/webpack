## tokenizes: tokens

```
length 4649524, sha256 0c586d27ecc1b60e
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] ident[13,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] deli
…
] ident[420655,420656] left-curly-bracket[420656,420657] ident[420657,420662] colon[420662,420663] ident[420663,420666] right-curly-bracket[420666,420667] right-curly-bracket[420667,420668] end=420668
```

## parses: tree

```
length 9269794, sha256 e7d4d60ec2acbf44
Stylesheet[0,420668]
  rules[0]: AtRule[0,189829] name="layer" name[1,6] block[8,189829]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,22
…
."
      prelude[1]: Ident[420655,420656] value="b"
      declarations: Declaration[420657,420666] name="color" name[420657,420662] value[420663,420666]
        value: Ident[420663,420666] value="red"
```

## prints {"mode":"beautify"}: code

```
length 828875, sha256 bccb0c76bf55add0
@layer x {
  .f0 {
    margin: 0;
  }
  .f1 {
    margin: 0;
  }
  .f2 {
    margin: 0;
  }
  .f3 {
    margin: 0;
  }
  .f4 {
    margin: 0;
  }
  .f5 {
    margin: 0;
  }
  .f6 {
    margin: 0;
  }

…
 {
      margin: 0;
    }
    .f5997 {
      margin: 0;
    }
    .f5998 {
      margin: 0;
    }
    .f5999 {
      margin: 0;
    }
    .b {
      color: blue;
    }
  }
  .b {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
length 204684, sha256 80d64c9d804d59c2
@layer x{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f1022
…
4,.f975,.f976,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{margin:0}.b{color:blue}}.b{color:red}}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: check

```
{"code":"@layer x{${FILLER}.c{color:red}@media all{${FILLER}.b{color:blue}}.b{color:red}}@layer y{.c{color:red}@media all{${FILLER}.b{color:blue}}.b{color:red}}@layer z{${FILLER}.c,.d{color:red}@media all{${FILLER}.b{color:blue}}.b{color:red}}"}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: code

```
length 204684, sha256 80d64c9d804d59c2
@layer x{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f1022
…
4,.f975,.f976,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{margin:0}.b{color:blue}}.b{color:red}}
```

## prints {"mode":"copy"}: code

```
length 420668, sha256 30c22b61cfa5b51a
@layer x{.f0{margin:0}.f1{margin:0}.f2{margin:0}.f3{margin:0}.f4{margin:0}.f5{margin:0}.f6{margin:0}.f7{margin:0}.f8{margin:0}.f9{margin:0}.f10{margin:0}.f11{margin:0}.f12{margin:0}.f13{margin:0}.f14{
…
9{margin:0}.f5990{margin:0}.f5991{margin:0}.f5992{margin:0}.f5993{margin:0}.f5994{margin:0}.f5995{margin:0}.f5996{margin:0}.f5997{margin:0}.f5998{margin:0}.f5999{margin:0}.b{color:blue}}.b{color:red}}
```
