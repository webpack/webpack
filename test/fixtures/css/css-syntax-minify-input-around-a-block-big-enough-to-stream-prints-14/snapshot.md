## tokenizes: tokens

```
length 523942, sha256 3e54b51e3739d8fe
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] ident[15,17] colon[17,18]
…
mber[59747,59748]integer right-parenthesis[59748,59749] comma[59749,59750] ident[59750,59754] right-parenthesis[59754,59755] right-curly-bracket[59755,59756] right-curly-bracket[59756,59757] end=59757
```

## parses: tree

```
length 2482, sha256 3bce1d41cfc826c0
Stylesheet[0,59757]
  rules[0]: AtRule[0,33] name="layer" name[1,6] block[8,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,15] block[10,1
…
115] value="left"
    prelude[37]: Colon[115,116] value=":"
    prelude[38]: Ident[116,120] value="auto"
    prelude[39]: RightCurlyBracket[120,121] value="}"
    prelude[40]: Ident[121,122] value="a"
```

## parses: errors

```
warning[67,68]:unexpected-right-curly-bracket warning[85,86]:unexpected-right-curly-bracket warning[120,121]:unexpected-right-curly-bracket error[59757,59757]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
length 59792, sha256 f4c5dbe70d6eadd9
@layer x {
  a {
    b: c;
  }
  op: auto;
  left: auto;
}
op:auto;right:0;bottom:0;left:auto}op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}a {
  b(:1}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{c
…
696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{color:light-dark(color(display-p3 1 0 0),blue)}});
}

```

## prints {"mode":"minify"}: code

```
length 59759, sha256 aed6be2da0e2ccb1
@layer x{a{b:c}op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}a{b(:1}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{col
…
.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{color:light-dark(color(display-p3 1 0 0),blue)}})}
```

## prints {"mode":"copy"}: code

```
length 59757, sha256 36eac6a23570a79a
@layer x{a{b:c}op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}a{b(:1}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{col
…
x}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{color:light-dark(color(display-p3 1 0 0),blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
length 59759, sha256 aed6be2da0e2ccb1
@layer x{a{b:c}op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}a{b(:1}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{col
…
.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{color:light-dark(color(display-p3 1 0 0),blue)}})}
```
