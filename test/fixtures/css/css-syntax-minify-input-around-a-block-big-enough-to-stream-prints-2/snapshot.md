## tokenizes: tokens

```
length 522849, sha256 4621cb502e13af3c
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,21] left-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[2
…
9644,59645] colon[59645,59646] ident[59646,59647] semicolon[59647,59648] ident[59648,59652] right-curly-bracket[59652,59653] right-curly-bracket[59653,59654] right-curly-bracket[59654,59655] end=59655
```

## parses: tree

```
length 1047010, sha256 1535a338f2b94445
Stylesheet[0,59655]
  rules: AtRule[0,59655] name="layer" name[1,6] block[8,59655]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: AtRule[9,59654] name="media
…
ck[59643,59653]
        prelude: Ident[59642,59643] value="a"
        declarations: Declaration[59644,59647] name="b" name[59644,59645] value[59646,59647]
          value: Ident[59646,59647] value="c"
```

## parses: errors

```
warning[59652,59653]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
length 110731, sha256 bb844e93c36607ad
@layer x {
  @media print {
    @layer X {
      A {
        color: C\OLOR-MIX(in srgb, #123, red);
      }
    }
    .c0 > d0 {
      color: red;
      margin: 1px;
    }
    .c1 > d1 {
      color: 
…
margin: 1698px;
    }
    .c1698 > d1698 {
      color: red;
      margin: 1699px;
    }
    .c1699 > d1699 {
      color: red;
      margin: 1700px;
    }
    a {
      b: c;
      b\:c;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 59654, sha256 caae4faea66508a3
@layer x{@media print{@layer X{A{color:color-mix(in srgb,#123,red)}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;mar
…
x}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{b:c;b\:c}}}
```

## prints {"mode":"copy"}: code

```
length 59655, sha256 34ca927b67bd4f20
@layer x{@media print{@LAYER X{A{COLOR:C\OLOR-MIX(IN SRGB,#123,RED)}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;ma
…
x}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{b:c;b\:c}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
length 59668, sha256 ed025b27c7fe3952
@layer x{@media print{@layer X{A{color:#88111a;color:color-mix(in srgb,#123,red)}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4
…
x}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{b:c;b\:c}}}
```
