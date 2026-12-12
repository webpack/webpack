## tokenizes: tokens

```
length 544707, sha256 597561269bbbe4eb
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] ident[13,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] deli
…
olon[51743,51744] ident[51744,51747] semicolon[51747,51748] ident[51748,51755] colon[51755,51756] number[51756,51757]integer right-curly-bracket[51757,51758] right-curly-bracket[51758,51759] end=51759
```

## parses: tree

```
length 1064776, sha256 86c181cd90ba4702
Stylesheet[0,51759]
  rules[0]: AtRule[0,51726] name="layer" name[1,6] block[8,51726]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,22] b
…
Ident[51744,51747] value="red"
      declarations[1]: Declaration[51748,51757] name="padding" name[51748,51755] value[51756,51757]
        value: Number[51756,51757] value=0 integer value[51756,51757]
```

## prints {"mode":"beautify"}: code

```
length 98011, sha256 3ab27ba80c6564c0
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
  .f3297 {
    margin: 0;
  }
  .f3298 {
    margin: 0;
  }
  .f3299 {
    margin: 0;
  }
  .a {
    color: red;
  }
  .a {
    padding: 0;
  }
}@layer x {
  .b {
    color: red;
    padding: 0;
  }
}
```

## prints {"mode":"minify"}: code

```
length 22035, sha256 24fcb698f0a78c8d
@layer x{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f1022
…
974,.f975,.f976,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{margin:0}.a,.b{color:red;padding:0}}
```

## prints {"mode":"copy"}: code

```
length 51759, sha256 23a7b464b2c54537
@layer x{.f0{margin:0}.f1{margin:0}.f2{margin:0}.f3{margin:0}.f4{margin:0}.f5{margin:0}.f6{margin:0}.f7{margin:0}.f8{margin:0}.f9{margin:0}.f10{margin:0}.f11{margin:0}.f12{margin:0}.f13{margin:0}.f14{
…
91{margin:0}.f3292{margin:0}.f3293{margin:0}.f3294{margin:0}.f3295{margin:0}.f3296{margin:0}.f3297{margin:0}.f3298{margin:0}.f3299{margin:0}.a{color:red}.a{padding:0}}@layer x{.b{color:red;padding:0}}
```
