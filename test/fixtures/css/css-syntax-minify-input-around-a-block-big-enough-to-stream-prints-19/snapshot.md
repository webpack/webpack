## tokenizes: tokens

```
length 522840, sha256 53afe11c49f6b9b1
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,
…
ident[59630,59636] colon[59636,59637] dimension[59637,59643|59637,59641|59641,59643]integer right-curly-bracket[59643,59644] right-curly-bracket[59644,59645] right-curly-bracket[59645,59646] end=59646
```

## parses: tree

```
length 1188058, sha256 2394854c48546bc2
Stylesheet[0,59646]
  rules: AtRule[0,59646] name="media" name[1,6] block[12,59646]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,5964
…
59643] name="px" value=1700 integer name[59641,59643] value[59637,59641]
          value[8508]: RightCurlyBracket[59644,59645] value="}"
          value[8509]: RightCurlyBracket[59645,59646] value="}"
```

## prints {"mode":"beautify"}: code

```
length 76382, sha256 4b10ab0fa18c0292
@media print {
  .p {
    .a {
      x: ;
    }
    @st (
        arting-style{y:2}.a{x:1}@starting-style{y:2}}.c0>d0{
          color:red;margin:1px
        }.c1>d1{color:red;margin:2px}.c2>d2{color:
…
>d1696{color:red;margin:1697px}.c1697>d1697{
          color:red;margin:1698px
        }.c1698>d1698{color:red;margin:1699px}.c1699>d1699{
          color:red;margin:1700px
        }}}
      );
  }
}

```

## prints {"mode":"minify"}: code

```
length 59644, sha256 56897d341743deba
@media print{.p{@st (arting-style{y:2}.a{x:1}@starting-style{y:2}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margi
…
in:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}})}}
```

## prints {"mode":"copy"}: code

```
length 59646, sha256 e3285522c194fc72
@media print{.p{.a{x:}@st(arting-style{y:2}.a{x:1}@starting-style{y:2}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;
…
argin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}}
```

## prints {"mode":"minify","environment":{"browsers":["android 4.4"]}}: code

```
length 59644, sha256 56897d341743deba
@media print{.p{@st (arting-style{y:2}.a{x:1}@starting-style{y:2}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margi
…
in:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}})}}
```
