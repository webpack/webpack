## tokenizes: tokens

```
length 519506, sha256 ebfa8f1a565ff670
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27
…
0] left-curly-bracket[55090,55091] ident[55091,55096] colon[55096,55097] ident[55097,55101] right-curly-bracket[55101,55102] right-curly-bracket[55102,55103] right-curly-bracket[55103,55104] end=55104
```

## parses: tree

```
length 985386, sha256 cc295a6aafc37053
Stylesheet[0,55104]
  rules: AtRule[0,55104] name="layer" name[1,6] block[12,55104]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: QualifiedRule[13,2
…
e="."
        prelude[1]: Ident[55089,55090] value="z"
        declarations: Declaration[55091,55101] name="color" name[55091,55096] value[55097,55101]
          value: Ident[55097,55101] value="teal"
```

## prints {"mode":"beautify"}: code

```
length 101428, sha256 9f8d50b5bbed137b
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
     color: teal;
    }
    .x {
      color: lime;
    }
  }
  @layer b {
    .m {
      color: #00f;
    }
  }
  @layer a {
    .y {
      color: lime;
    }
    .z {
      color: teal;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 22093, sha256 97a19b2085837ee5
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
82,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{.w{color:teal}.x,.y{color:lime}.z{color:teal}}@layer b{.m{color:#00f}}}
```

## prints {"mode":"copy"}: code

```
length 55104, sha256 1b0726c1f8206021
@layer outer{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color:red}.f
…
294{color:red}.f3295{color:red}.f3296{color:red}.f3297{color:red}.f3298{color:red}.f3299{color:red}@layer a{.w{color:teal}.x{color:lime}}@layer b{.m{color:#00f}}@layer a{.y{color:lime}.z{color:teal}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 22093, sha256 97a19b2085837ee5
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
82,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{.w{color:teal}.x,.y{color:lime}.z{color:teal}}@layer b{.m{color:#00f}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 775061, sha256 28f137bd0a1ef4d4
AtRule[0,6] index=0 rangeOf:block=[12,6] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[13,27] index=0 rangeOf:block=[16,27] fieldCount:declarations=1 fieldCount:rules=0
Declaration[17,26]
…
=[55090,55102] fieldCount:declarations=1 fieldCount:rules=0
Declaration[55091,55101] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
/AtRule
```
