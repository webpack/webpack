## tokenizes: tokens

```
length 520055, sha256 1eb854e0c0493679
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27
…
0] left-curly-bracket[55170,55171] ident[55171,55176] colon[55176,55177] ident[55177,55181] right-curly-bracket[55181,55182] right-curly-bracket[55182,55183] right-curly-bracket[55183,55184] end=55184
```

## parses: tree

```
length 986384, sha256 ad5f04db45ce9d13
Stylesheet[0,55184]
  rules: AtRule[0,55184] name="layer" name[1,6] block[12,55184]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: QualifiedRule[13,2
…
e="."
        prelude[1]: Ident[55169,55170] value="q"
        declarations: Declaration[55171,55181] name="color" name[55171,55176] value[55177,55181]
          value: Ident[55177,55181] value="blue"
```

## prints {"mode":"beautify"}: code

```
length 101559, sha256 2c0bfb2b87da5495
@layer outer {
  .f0 {
    color: red;
  }
  .f1 {
    color: red;
  }
  .f2 {
    color: red;
  }
  .f3 {
    color: red;
  }
  .f4 {
    color: red;
  }
  .f5 {
    color: red;
  }
  .f6 {
    color
…
ue;
    }
  }
  @layer a {
    .victim {
      opacity: 1;
      background: red;
      border-radius: 0;
      align-items: flex-start;
    }
  }
  @layer a {
    .q {
      color: blue;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 22123, sha256 434e05c6e39432aa
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
87,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{.p{color:red}.victim{opacity:1;background:red;border-radius:0;align-items:flex-start}.q{color:blue}}}
```

## prints {"mode":"copy"}: code

```
length 55184, sha256 5b8de354be613760
@layer outer{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color:red}.f
…
d}.f3299{color:red}@layer a{.p{color:red}.q{color:blue}}@layer a{.p{color:red}.q{color:blue}}@layer a{.victim{opacity:1;background:red;border-radius:0;align-items:flex-start}}@layer a{.q{color:blue}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 22123, sha256 434e05c6e39432aa
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
87,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{.p{color:red}.victim{opacity:1;background:red;border-radius:0;align-items:flex-start}.q{color:blue}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 775736, sha256 edb90671d0c242a3
AtRule[0,6] index=0 rangeOf:block=[12,6] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[13,27] index=0 rangeOf:block=[16,27] fieldCount:declarations=1 fieldCount:rules=0
Declaration[17,26]
…
=[55170,55182] fieldCount:declarations=1 fieldCount:rules=0
Declaration[55171,55181] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
/AtRule
```
