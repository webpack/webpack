## tokenizes: tokens

```
length 514673, sha256 1ca7a8b2b49004d8
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] delim[27
…
ace[54594,54595] ident[54595,54596] left-curly-bracket[54596,54597] ident[54597,54598] colon[54598,54599] ident[54599,54600] right-curly-bracket[54600,54601] right-curly-bracket[54601,54602] end=54602
```

## parses: tree

```
length 976400, sha256 ac7be586f8a8b616
Stylesheet[0,54602]
  rules: AtRule[0,54602] name="layer" name[1,6] block[12,54602]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: QualifiedRule[13,2
…
4,54595] value=" "
      prelude[1]: Ident[54595,54596] value="a"
      declarations: Declaration[54597,54600] name="y" name[54597,54598] value[54599,54600]
        value: Ident[54599,54600] value="j"
```

## prints {"mode":"beautify"}: code

```
length 100483, sha256 5b6e3798c38bd73c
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
 {
    color: red;
  }
  .f3271 {
    color: red;
  }
  .f3272 {
    color: red;
  }
  .f3273 {
    color: red;
  }
  @layer a {
    x: i;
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
length 21863, sha256 3d3be64ff8a086fa
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
975,.f976,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{x:i;y:j}.mid{margin:0}}
```

## prints {"mode":"copy"}: code

```
length 54602, sha256 4ea31b702d02d835
@layer outer{.f0{color:red}.f1{color:red}.f2{color:red}.f3{color:red}.f4{color:red}.f5{color:red}.f6{color:red}.f7{color:red}.f8{color:red}.f9{color:red}.f10{color:red}.f11{color:red}.f12{color:red}.f
…
r:red}.f3265{color:red}.f3266{color:red}.f3267{color:red}.f3268{color:red}.f3269{color:red}.f3270{color:red}.f3271{color:red}.f3272{color:red}.f3273{color:red}@layer a{x:i}.mid{margin:0}@layer a{y:j}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 21863, sha256 3d3be64ff8a086fa
@layer outer{.f0,.f1,.f10,.f100,.f1000,.f1001,.f1002,.f1003,.f1004,.f1005,.f1006,.f1007,.f1008,.f1009,.f101,.f1010,.f1011,.f1012,.f1013,.f1014,.f1015,.f1016,.f1017,.f1018,.f1019,.f102,.f1020,.f1021,.f
…
975,.f976,.f977,.f978,.f979,.f98,.f980,.f981,.f982,.f983,.f984,.f985,.f986,.f987,.f988,.f989,.f99,.f990,.f991,.f992,.f993,.f994,.f995,.f996,.f997,.f998,.f999{color:red}@layer a{x:i;y:j}.mid{margin:0}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 768104, sha256 1cfaafe5e50308ad
AtRule[0,6] index=0 rangeOf:block=[12,6] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[13,27] index=0 rangeOf:block=[16,27] fieldCount:declarations=1 fieldCount:rules=0
Declaration[17,26]
…
6 rangeOf:block=[54596,54601] fieldCount:declarations=1 fieldCount:rules=0
Declaration[54597,54600] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/AtRule
/AtRule
```
