## tokenizes: tokens

```
length 571552, sha256 e4da0e4606e9a5d0
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,16] delim[16,17] ident[17,19] colon[19,20] ident[20,25] left-curly-bracket[25,26] ident[26,31] colon[31,
…
878] colon[71878,71879] dimension[71879,71885|71879,71883|71883,71885]integer right-curly-bracket[71885,71886] comment[71886,71891|71888,71889|71886,71888]/* right-curly-bracket[71891,71892] end=71892
```

## parses: tree

```
length 1148996, sha256 22127463d1f7600b
Stylesheet[0,71892]
  rules: AtRule[0,71892] name="media" name[1,6] block[12,71892]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,5
…
    declarations[1]: Declaration[71872,71885] name="margin" name[71872,71878] value[71879,71885]
        value: Dimension[71879,71885] name="px" value=1600 integer name[71883,71885] value[71879,71883]
```

## prints {"mode":"beautify"}: code

```
length 103889, sha256 c0ffe8e3e890e653
@media print {
  .c0>d0:hover {
    color: #ff0000;
    margin: 1px;
  }
  .c1>d1:hover {
    color: #ff0000;
    margin: 2px;
  }
  .c2>d2:hover {
    color: #ff0000;
    margin: 3px;
  }
  .c3>d3:ho
…
.c1597>d1597:hover {
    color: #ff0000;
    margin: 1598px;
  }
  .c1598>d1598:hover {
    color: #ff0000;
    margin: 1599px;
  }
  .c1599>d1599:hover {
    color: #ff0000;
    margin: 1600px;
  }
}
```

## prints {"mode":"minify"}: code

```
length 65487, sha256 30bed36e0518416c
@media print{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{colo
…
er{color:red;margin:1596px}.c1596>d1596:hover{color:red;margin:1597px}.c1597>d1597:hover{color:red;margin:1598px}.c1598>d1598:hover{color:red;margin:1599px}.c1599>d1599:hover{color:red;margin:1600px}}
```

## prints {"mode":"copy"}: code

```
length 71892, sha256 8427a7e0715b66f9
@media print{.c0>d0:hover{color:#ff0000;margin:1px}.c1>d1:hover{color:#ff0000;margin:2px}.c2>d2:hover{color:#ff0000;margin:3px}.c3>d3:hover{color:#ff0000;margin:4px}.c4>d4:hover{color:#ff0000;margin:5
…
596px}.c1596>d1596:hover{color:#ff0000;margin:1597px}.c1597>d1597:hover{color:#ff0000;margin:1598px}.c1598>d1598:hover{color:#ff0000;margin:1599px}.c1599>d1599:hover{color:#ff0000;margin:1600px}/*x*/}
```
