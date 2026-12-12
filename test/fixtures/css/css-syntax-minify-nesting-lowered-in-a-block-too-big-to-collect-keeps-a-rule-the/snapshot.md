## tokenizes: tokens

```
length 650232, sha256 45408bdc7719fa03
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] delim[10,11] ident[11,12] left-curly-brac
…
0,28011] ident[28011,28012] left-curly-bracket[28012,28013] ident[28013,28014] colon[28014,28015] number[28015,28016]integer right-curly-bracket[28016,28017] right-curly-bracket[28017,28018] end=28018
```

## parses: tree

```
length 1243136, sha256 30b37b50dfa62eec
Stylesheet[0,28018]
  rules: QualifiedRule[0,28018] block[2,28018]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,10] block[5,10]
      prelude
…
relude[1]: Ident[28011,28012] value="z"
      declarations: Declaration[28013,28016] name="w" name[28013,28014] value[28015,28016]
        value: Number[28015,28016] value=1 integer value[28015,28016]
```

## prints {"mode":"beautify"}: code

```
length 84048, sha256 f56a344ec018c712
.p {
  .a {
    x: 1;
  }
  .b {
    y: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
…
w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
  .z {
    w: 1;
  }
}
```

## prints {"mode":"minify"}: code

```
.p{.a{x:1}.b{y:1}.z{w:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"check":{"fixture":"short"}}: code

```
.p .a{x:1}.p .b{y:1}.p .z{w:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"check":{"fixture":"short"}}: check

```
{"code":".p .a{x:1}.p .b{y:1}.p .z{w:1}"}
```

## prints {"mode":"copy"}: code

```
length 28018, sha256 8ec1b1fe60b597d7
.p{.a{x:1}.b{y:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.
…
:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}.z{w:1}}
```
