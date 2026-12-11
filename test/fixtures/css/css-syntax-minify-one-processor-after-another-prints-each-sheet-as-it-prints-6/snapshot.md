## tokenizes: tokens

```
length 616368, sha256 b95d823f853e8c4a
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,
…
7,70698] ident[70698,70699] left-curly-bracket[70699,70700] ident[70700,70701] colon[70701,70702] number[70702,70703]integer right-curly-bracket[70703,70704] right-curly-bracket[70704,70705] end=70705
```

## parses: tree

```
length 1197569, sha256 b7b49d1812f1e91d
Stylesheet[0,70705]
  rules[0]: AtRule[0,70689] name="layer" name[1,6] block[8,70689]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,37] b
…
  prelude: Ident[70698,70699] value="b"
      declarations: Declaration[70700,70703] name="x" name[70700,70701] value[70702,70703]
        value: Number[70702,70703] value=1 integer value[70702,70703]
```

## prints {"mode":"beautify"}: code

```
length 110737, sha256 33214880dea2b3ae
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
or: red;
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
  c {
    x: 1;
  }
}@layer x {
  b {
    x: 1;
  }
}
```

## prints {"mode":"minify"}: code

```
length 70691, sha256 644f3aa51e856f15
@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}b,c{x:1}}
```

## prints {"mode":"copy"}: code

```
length 70705, sha256 3353d8a281a0003d
@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin
…
1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}c{x:1}}@layer x{b{x:1}}
```
