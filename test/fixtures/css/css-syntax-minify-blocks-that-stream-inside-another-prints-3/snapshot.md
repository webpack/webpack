## tokenizes: tokens

```
length 616067, sha256 abeb2ba5c76cfa3b
at-keyword[0,20|1,20] whitespace[20,21] ident[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] delim[26,27] ident[27,29] delim[29,30] ident[30,32] left-curly-bracke
…
ident[70685,70691] colon[70691,70692] dimension[70692,70698|70692,70696|70696,70698]integer right-curly-bracket[70698,70699] right-curly-bracket[70699,70700] right-curly-bracket[70700,70701] end=70701
```

## parses: tree

```
length 1233063, sha256 ae4c1c0ff44907a4
Stylesheet[0,70701]
  rules: AtRule[0,70701] name="font-feature-values" name[1,20] block[22,70701]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,22] value="F"
    rules: Qualifi
…
  declarations[1]: Declaration[70685,70698] name="margin" name[70685,70691] value[70692,70698]
          value: Dimension[70692,70698] name="px" value=2000 integer name[70696,70698] value[70692,70696]
```

## prints {"mode":"beautify"}: code

```
length 126710, sha256 ccdedb24ff36fb41
@font-feature-values F {
  .q {
    .c0>d0 {
      color: red;
      margin: 1px;
    }
    .c1>d1 {
      color: red;
      margin: 2px;
    }
    .c2>d2 {
      color: red;
      margin: 3px;
    }

…
    .c1997>d1997 {
      color: red;
      margin: 1998px;
    }
    .c1998>d1998 {
      color: red;
      margin: 1999px;
    }
    .c1999>d1999 {
      color: red;
      margin: 2000px;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 70701, sha256 43b0a7f3f3bcbf7b
@font-feature-values F{.q{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6
…
argin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}
```

## prints {"mode":"copy"}: code

```
length 70701, sha256 43b0a7f3f3bcbf7b
@font-feature-values F{.q{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6
…
argin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}
```
