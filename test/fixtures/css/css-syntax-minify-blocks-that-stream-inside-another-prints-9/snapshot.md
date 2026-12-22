## tokenizes: tokens

```
length 616754, sha256 5d5cc49fd79ffd98
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,21] left-curly-bracket[21,22] delim[22,23] ident[23,25] delim[25,26] ident[26,2
…
70727] ident[70727,70728] right-curly-bracket[70728,70729] right-curly-bracket[70729,70730] right-curly-bracket[70730,70731] right-curly-bracket[70731,70732] right-curly-bracket[70732,70733] end=70733
```

## parses: tree

```
length 1234144, sha256 8f5ea89dba6cd2b4
Stylesheet[0,70733]
  rules: AtRule[0,70733] name="layer" name[1,6] block[8,70733]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: AtRule[9,70732] name="media
…
29]
            prelude: Ident[70723,70724] value="a"
            declarations: Declaration[70725,70728] name="b" name[70725,70726] value[70727,70728]
              value: Ident[70727,70728] value="c"
```

## prints {"mode":"beautify"}: code

```
length 130852, sha256 fc36b2cff719536a
@layer x {
  @media print {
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
 {
      color: red;
      margin: 2000px;
    }
    @layer x {
      .p {
        a {
          b: c;
        }
        @layer l {
        }
        a {
          b: c;
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 70727, sha256 db911c7c839bd649
@layer x{@media print{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{col
…
r:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{.p{@layer l{}a{b:c}}}}}
```

## prints {"mode":"copy"}: code

```
length 70733, sha256 0ced8fade845715f
@layer x{@media print{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{col
…
margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{.p{a{b:c}@layer l{}a{b:c}}}}}
```

## prints {"mode":"minify","environment":{"browsers":["safari 9"]},"transforms":{"removeDeadRules":false,"mergeLonghands":false,"foldCase":false,"customMedia":true,"customSelectors":true}}: code

```
length 70727, sha256 db911c7c839bd649
@layer x{@media print{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{col
…
r:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}@layer x{.p{@layer l{}a{b:c}}}}}
```
