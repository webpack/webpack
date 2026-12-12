## tokenizes: tokens

```
length 519024, sha256 2ea887cb7ed06af0
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27
…
ace[55046,55047] ident[55047,55048] left-curly-bracket[55048,55049] ident[55049,55050] colon[55050,55051] ident[55051,55052] right-curly-bracket[55052,55053] right-curly-bracket[55053,55054] end=55054
```

## parses: tree

```
length 984576, sha256 8592d9de453695ee
Stylesheet[0,55054]
  rules: AtRule[0,55054] name="layer" name[1,6] block[12,55054]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: QualifiedRule[13,2
…
6,55047] value=" "
      prelude[1]: Ident[55047,55048] value="a"
      declarations: Declaration[55049,55052] name="y" name[55049,55050] value[55051,55052]
        value: Ident[55051,55052] value="j"
```

## prints {"mode":"beautify"}: code

```
length 101317, sha256 5b94697102b730c8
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
297 {
    color: red;
  }
  .f3298 {
    color: red;
  }
  .f3299 {
    color: red;
  }
  @layer a {
    x: i;
    .p {
      top: 0;
    }
  }
  .mid {
    margin: 0;
  }
  @layer a {
    y: j;
  }
}
```

## prints {"mode":"minify"}: code

```
length 22054, sha256 5ded7b75dc0e4803
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{x:i;.p{top:0}y:j}.mid{margin:0}}
```

## prints {"mode":"copy"}: code

```
length 55054, sha256 80d636b735b9997f
@layer outer{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color:red}.f
…
91{color:red}.f3292{color:red}.f3293{color:red}.f3294{color:red}.f3295{color:red}.f3296{color:red}.f3297{color:red}.f3298{color:red}.f3299{color:red}@layer a{x:i;.p{top:0}}.mid{margin:0}@layer a{y:j}}
```
