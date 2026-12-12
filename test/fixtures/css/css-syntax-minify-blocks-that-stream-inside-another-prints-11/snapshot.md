## tokenizes: tokens

```
length 616379, sha256 e8a09a559559a86f
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,
…
cket[70694,70695] ident[70695,70697] left-curly-bracket[70697,70698] ident[70698,70699] colon[70699,70700] left-curly-bracket[70700,70701] ident[70701,70702] right-curly-bracket[70702,70703] end=70703
```

## parses: tree

```
length 1197784, sha256 1034cf1b8fee5ae1
Stylesheet[0,70703]
  rules: AtRule[0,70703] name="layer" name[1,6] block[8,70703]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,37] bloc
…
lue[0]: Ident[70698,70699] value="b"
              value[1]: Colon[70699,70700] value=":"
              value[2]: SimpleBlock[70700,70703] value="{"
                value: Ident[70701,70702] value="b"
```

## prints {"mode":"beautify"}: code

```
length 110751, sha256 f30e433be9b79b0a
@layer x {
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
  .c3>d3 {
    color: red;
    margin: 4px;
 
…
argin: 1998px;
  }
  .c1998>d1998 {
    color: red;
    margin: 1999px;
  }
  .c1999>d1999 {
    color: red;
    margin: 2000px;
  }
  a {
    b: c;
  }
  a {
    a {
      b: {ba{b:{b}}};
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 70701, sha256 73456989d09b6923
@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
95>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}a{b:c;a{b:{ba{b:{b}
```

## prints {"mode":"copy"}: code

```
length 70703, sha256 18a13803315aec3d
@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}a{b:c}a{a{b:{ba{b:{b}
```
