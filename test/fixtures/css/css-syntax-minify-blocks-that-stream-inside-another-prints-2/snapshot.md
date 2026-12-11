## tokenizes: tokens

```
length 616081, sha256 213190cc8077c788
at-keyword[0,9|1,9] whitespace[9,10] function[10,14|10,13] right-parenthesis[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] delim[19,20] ident[20,22] delim[22,23]
…
ident[70678,70684] colon[70684,70685] dimension[70685,70691|70685,70689|70689,70691]integer right-curly-bracket[70691,70692] right-curly-bracket[70692,70693] right-curly-bracket[70693,70694] end=70694
```

## parses: tree

```
length 1233049, sha256 b6872148327bb119
Stylesheet[0,70694]
  rules: AtRule[0,70694] name="function" name[1,9] block[15,70694]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,15] name="--f" name[10,13]
    rules: Qual
…
  declarations[1]: Declaration[70678,70691] name="margin" name[70678,70684] value[70685,70691]
          value: Dimension[70685,70691] name="px" value=2000 integer name[70689,70691] value[70685,70689]
```

## prints {"mode":"beautify"}: code

```
length 126703, sha256 b62900c4559942eb
@function --f() {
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
    .c3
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
length 70694, sha256 23a2e134b2293390
@function --f(){.q{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:
…
argin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}
```

## prints {"mode":"copy"}: code

```
length 70694, sha256 23a2e134b2293390
@function --f(){.q{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:
…
argin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}
```
