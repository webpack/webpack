## tokenizes: tokens

```
length 4298, sha256 a7d6e6a4b42ebca3
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] ident[13,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] at-k
…
410,412] left-curly-bracket[412,413] ident[413,416] colon[416,417] number[417,418]integer right-curly-bracket[418,419] ident[419,424] colon[424,425] ident[425,428] right-curly-bracket[428,429] end=429
```

## parses: tree

```
length 7582, sha256 881cfb730296fee9
Stylesheet[0,429]
  rules[0]: AtRule[0,51] name="layer" name[1,6] block[8,51]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,23] block[12,
…
6] value[417,418]
        value: Number[417,418] value=0 integer value[417,418]
    declarations: Declaration[419,428] name="color" name[419,424] value[425,428]
      value: Ident[425,428] value="red"
```

## prints {"mode":"beautify"}: code

```
length 766, sha256 0fcdbd93a924a27b
@layer a {
  .c0 {
    z-index: 0;
  }
  @media print {
    .m0 {
      left: 0px;
    }
  }
}@layer a {
  .c1 {
    z-index: 1;
  }
  @media print {
    .m1 {
      left: 1px;
    }
  }
}@layer a {
 
…
ayer a {
  .c2 {
    z-index: 2;
  }
}@media print {
  .x0 {
    top: 0;
  }
  color: red;
}@media print {
  .x1 {
    top: 0;
  }
  color: red;
}@media print {
  .x2 {
    top: 0;
  }
  color: red;
}
```

## prints {"mode":"minify"}: code

```
@layer a{.c0{z-index:0}@media print{.m0{left:0}}.c1{z-index:1}@media print{.m1{left:1px}.m2{left:2px}}.c3{z-index:3}@media print{.m3{left:3px}}.c4{z-index:4}@media print{.m4{left:4px}}.c5{z-index:5}@media print{.m5{left:5px}}.c2{z-index:2}}@media print{.x0,.x1,.x2{top:0}color:red}
```

## prints {"mode":"copy"}: code

```
length 429, sha256 46d48b7036a9e641
@layer a{.c0{z-index:0}@media print{.m0{left:0px}}}@layer a{.c1{z-index:1}@media print{.m1{left:1px}}}@layer a{.c2{z-index:2}@media print{.m2{left:2px}}}@layer a{.c3{z-index:3}@media print{.m3{left:3p
…
edia print{.m4{left:4px}}}@layer a{.c5{z-index:5}@media print{.m5{left:5px}}}@layer a{.c2{z-index:2}}@media print{.x0{top:0}color:red}@media print{.x1{top:0}color:red}@media print{.x2{top:0}color:red}
```
