## tokenizes: tokens

```
length 616644, sha256 bb73deeadd1b8598
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] at-keyword[12,30|13,30] whitespace[30,31] ident[31,32] left-curly-bracket[32,3
…
1,70722] ident[70722,70723] left-curly-bracket[70723,70724] ident[70724,70725] colon[70725,70726] number[70726,70727]integer right-curly-bracket[70727,70728] right-curly-bracket[70728,70729] end=70729
```

## parses: tree

```
length 1197868, sha256 bb34682a6727670b
Stylesheet[0,70729]
  rules: AtRule[0,70729] name="layer" name[1,6] block[8,70729]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,35] bloc
…
  prelude: Ident[70722,70723] value="b"
      declarations: Declaration[70724,70727] name="c" name[70724,70725] value[70726,70727]
        value: Number[70726,70727] value=1 integer value[70726,70727]
```

## parses: errors

```
warning[70710,70711]:missing-qualified-rule-block warning[70721,70722]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
length 114787, sha256 a53407d850a8b954
@layer x {
  .p {
    @-webkit-keyframes k {
    }
  }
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
…
   margin: 1998px;
  }
  .c1998 > d1998 {
    color: red;
    margin: 1999px;
  }
  .c1999 > d1999 {
    color: red;
    margin: 2000px;
  }
  b,;
  a,
  b {
    c: 1;
  }
  b,;
  b {
    c: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
length 70729, sha256 616a93243b8c28d2
@layer x{.p{@-webkit-keyframes k{}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6
…
>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}b,;a,b{c:1}b,;b{c:1}}
```

## prints {"mode":"copy"}: code

```
length 70729, sha256 616a93243b8c28d2
@layer x{.p{@-webkit-keyframes k{}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6
…
>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}b,;a,b{c:1}b,;b{c:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]},"transforms":{"customSelectors":false,"rewriteEscapes":false,"mergeRules":false}}: code

```
length 70729, sha256 616a93243b8c28d2
@layer x{.p{@-webkit-keyframes k{}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6
…
>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}b,;a,b{c:1}b,;b{c:1}}
```
