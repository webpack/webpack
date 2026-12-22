## tokenizes: tokens

```
length 522935, sha256 7c887f2d5fd8d83f
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] ident[29,39]
…
678|59674,59675|59675,59678]integer left-curly-bracket[59678,59679] ident[59679,59680] colon[59680,59681] ident[59681,59682] right-curly-bracket[59682,59683] right-curly-bracket[59683,59684] end=59684
```

## parses: tree

```
length 1077820, sha256 7fd37595d2c887b9
Stylesheet[0,59684]
  rules: AtRule[0,59684] name="layer" name[1,6] block[8,59684]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,59684] bloc
…
 value=1 integer name[59675,59678] value[59674,59675]
            declarations: Declaration[59679,59682] name="b" name[59679,59680] value[59681,59682]
              value: Ident[59681,59682] value="c"
```

## parses: errors

```
warning[39,40]:missing-qualified-rule-block warning[78,79]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
length 124407, sha256 2193fc4a61389b88
@layer x {
  A {
    border-radius: 1px;
    BORDER-RAD;
    A {
      -webkit-border-radius: 1px;
      BORDER-RAD;
      .c0 > d0 {
        color: red;
        margin: 1px;
      }
      .c1 > d1 {

…
      }
      .c1699 > d1699 {
        color: red;
        margin: 1700px;
      }
      a {
        b: c;
      }
      a {
        border-radius:1pxa {
          b: c;
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 59685, sha256 81c622c7d1eb6d2e
@layer x{A{border-radius:1px;BORDER-RAD;A{-webkit-border-radius:1px;BORDER-RAD;.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{co
…
:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{b:c;border-radius:1pxa{b:c}}}}}
```

## prints {"mode":"copy"}: code

```
length 59684, sha256 e324e356eff6a845
@layer x{A{border-radius:1px;BORDER-RAD;A{-webkit-border-radius:1px;BORDER-RAD;.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{co
…
r:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{b:c}a{border-radius:1pxa{b:c}}
```

## prints {"mode":"minify","environment":{"browsers":["safari 17"]}}: code

```
length 66465, sha256 b12dddea6b30c464
@layer x{A{border-radius:1px;BORDER-RAD}A A{-webkit-border-radius:1px;BORDER-RAD}A A .c0>d0{color:red;margin:1px}A A .c1>d1{color:red;margin:2px}A A .c2>d2{color:red;margin:3px}A A .c3>d3{color:red;ma
…
{color:red;margin:1696px}A A .c1696>d1696{color:red;margin:1697px}A A .c1697>d1697{color:red;margin:1698px}A A .c1698>d1698{color:red;margin:1699px}A A .c1699>d1699{color:red;margin:1700px}A A a{b:c}}
```
