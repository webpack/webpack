## tokenizes: tokens

```
length 616041, sha256 7fca435b579ad1bb
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] delim[17,18] ident[18,20] delim[20,21] ident[21,23] left-curly-bracket[2
…
ident[70676,70682] colon[70682,70683] dimension[70683,70689|70683,70687|70687,70689]integer right-curly-bracket[70689,70690] right-curly-bracket[70690,70691] right-curly-bracket[70691,70692] end=70692
```

## parses: tree

```
length 1233028, sha256 2ca8a741558765d2
Stylesheet[0,70692]
  rules: AtRule[0,70692] name="property" name[1,9] block[13,70692]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="--x"
    rules: QualifiedRule[14,7
…
  declarations[1]: Declaration[70676,70689] name="margin" name[70676,70682] value[70683,70689]
          value: Dimension[70683,70689] name="px" value=2000 integer name[70687,70689] value[70683,70687]
```

## prints {"mode":"beautify"}: code

```
length 126701, sha256 1d46df195e5e17aa
@property --x {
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
    .c3>d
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
length 70692, sha256 ddfd582909183680
@property --x{.q{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:re
…
argin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}
```

## prints {"mode":"copy"}: code

```
length 70692, sha256 ddfd582909183680
@property --x{.q{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:re
…
argin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}
```
