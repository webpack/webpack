## tokenizes: tokens

```
length 522767, sha256 17b37b491f791cd7
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,21] left-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] left-pa
…
ident[59634,59640] colon[59640,59641] dimension[59641,59647|59641,59645|59645,59647]integer right-curly-bracket[59647,59648] right-curly-bracket[59648,59649] right-curly-bracket[59649,59650] end=59650
```

## parses: tree

```
length 847, sha256 70c0a1257d7ba4ca
Stylesheet[0,59650]
  rules: AtRule[0,59650] name="layer" name[1,6] block[8,59650]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: AtRule[9,59650] name="media
…
: Ident[34,35] value="A"
          declarations: Declaration[36,53] name="border-radius" name[36,49] value[50,53]
            value: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
```

## parses: errors

```
warning[64,65]:missing-qualified-rule-block error[59650,59650]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
length 59720, sha256 53bdca73a2bcc89e
@layer x {
  @media print {
    @scope (.x) {
      A {
        border-radius: 1px;
        BORDER-RAD;
        iu(s:1px}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margi
…
95{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}});
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 59654, sha256 59d41b1b3534bcc2
@layer x{@media print{@scope(.x){A{border-radius:1px;BORDER-RAD;iu(s:1px}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:r
…
:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}})}}}}
```

## prints {"mode":"copy"}: code

```
length 59650, sha256 a54c381838d45b39
@layer x{@media print{@scope (.x){A{border-radius:1px;BORDER-RAD;iu(s:1px}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:
…
argin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]},"transforms":{"removeDeadRules":false,"lowerUnsupported":false,"customMedia":true,"customSelectors":true},"rewriteCustomProperties":true}: code

```
length 59654, sha256 59d41b1b3534bcc2
@layer x{@media print{@scope(.x){A{border-radius:1px;BORDER-RAD;iu(s:1px}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:r
…
:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}})}}}}
```
