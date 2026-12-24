## tokenizes: tokens

```
length 2949224, sha256 be0c0036fd183bde
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] ident[25,26] left-cur
…
curly-bracket[240013,240014] ident[240014,240015] left-curly-bracket[240015,240016] ident[240016,240019] colon[240019,240020] number[240020,240021]integer right-curly-bracket[240021,240022] end=240022
```

## parses: tree

```
length 5119772, sha256 7d17d256ed6f1528
Stylesheet[0,240022]
  rules[0]: AtRule[0,240014] name="media" name[1,6] block[12,240014]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRul
…
 Ident[240014,240015] value="b"
    declarations: Declaration[240016,240021] name="top" name[240016,240019] value[240020,240021]
      value: Number[240020,240021] value=0 integer value[240020,240021]
```

## prints {"mode":"beautify"}: code

```
length 520033, sha256 e0052677f326e72c
@media print {
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a
…
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
  a {
    color: red;
  }
}
b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
@media print{a{color:red}}b{top:0}
```

## prints {"mode":"copy"}: code

```
length 240022, sha256 09b8c0bf80f6f6cf
@media print{a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color
…
{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}a{color:red}}b{top:0}
```
