## tokenizes: tokens

```
length 617942, sha256 bf3de3e980b5123c
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,
…
0,70811] ident[70811,70812] left-curly-bracket[70812,70813] ident[70813,70817] colon[70817,70818] number[70818,70819]integer right-curly-bracket[70819,70820] right-curly-bracket[70820,70821] end=70821
```

## parses: tree

```
length 1200050, sha256 5cf8647a00f8bc76
Stylesheet[0,70821]
  rules[0]: AtRule[0,70706] name="layer" name[1,6] block[8,70706]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="l"
    rules[0]: QualifiedRule[9,37] b
…
ude[1]: Ident[70811,70812] value="z"
      declarations: Declaration[70813,70819] name="left" name[70813,70817] value[70818,70819]
        value: Number[70818,70819] value=0 integer value[70818,70819]
```

## prints {"mode":"beautify"}: code

```
length 114959, sha256 a0543b47075f03fd
@layer l {
  .c0 > d0 {
    color: red;
    margin: 1px;
  }
  .c1 > d1 {
    color: red;
    margin: 2px;
  }
  .c2 > d2 {
    color: red;
    margin: 3px;
  }
  .c3 > d3 {
    color: red;
    margin
…
nt {
    .q {
      left: 0;
    }
  }
}
@layer l {
  @media print {
    .r {
      top: 0;
    }
  }
  .y {
    top: 0;
  }
}
@layer l {
  .y {
    top: 0;
  }
}
@layer l {
  .z {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
length 70758, sha256 189cdc907c24bb26
@layer l{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
argin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@media print{.p{top:0}}@media print{.q{left:0}.r{top:0}}.y{top:0}.z{left:0}}
```

## prints {"mode":"copy"}: code

```
length 70821, sha256 e1e1b510fe0a9917
@layer l{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@media print{.p{top:0}}}@layer l{@media print{.q{left:0}}}@layer l{@media print{.r{top:0}}.y{top:0}}@layer l{.y{top:0}}@layer l{.z{left:0}}
```
