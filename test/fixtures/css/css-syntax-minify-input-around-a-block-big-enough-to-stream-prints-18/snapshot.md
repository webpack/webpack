## tokenizes: tokens

```
length 523948, sha256 36c57338a4046286
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] ident[15,16] left-curly-b
…
2] ident[59692,59696] colon[59696,59697] function[59697,59704|59697,59703] ident[59704,59707] right-parenthesis[59707,59708] right-curly-bracket[59708,59709] right-curly-bracket[59709,59710] end=59710
```

## parses: tree

```
length 1249, sha256 f73f8e2fc613b1e2
Stylesheet[0,59710]
  rules: AtRule[0,59710] name="layer" name[1,6] block[8,59710]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,15] bloc
…
claration[35,38] name="c" name[35,36] value[37,38]
        value: Number[37,38] value=1 integer value[37,38]
    rules[4]: QualifiedRule[39,59710] block[40,59710]
      prelude: Ident[39,40] value="a"
```

## parses: errors

```
error[59710,59710]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
length 59789, sha256 b788e4632eb21d9e
@layer x {
  a {
    b: c;
  }
  a {
    b: c;
  }
  a,
  b {
    c: 1;
  }
  b,
  b {
    c: 1;
  }
  a {
    b(:1}a{b:c}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red
…
}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{top:calc(1px + 1%);right:anchor(top);bottom:calc(1px + 1%);left:anchor(top)}});
  }
}

```

## prints {"mode":"minify"}: code

```
length 59703, sha256 9d14fbcaf109937e
@layer x{a{b:c}a,b{c:1}b{c:1}a{b(:1}a{b:c}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color
…
1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{top:calc(1px + 1%);right:anchor(top);bottom:calc(1px + 1%);left:anchor(top)}})}}
```

## prints {"mode":"copy"}: code

```
length 59710, sha256 a9dfae880996a35a
@layer x{a{b:c}a{b:c};a,b{c:1};b,b{c:1}a{b(:1}a{b:c}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c
…
in:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{top:calc(1px + 1%);right:anchor(top);bottom:calc(1px + 1%);left:anchor(top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
length 59703, sha256 9d14fbcaf109937e
@layer x{a{b:c}a,b{c:1}b{c:1}a{b(:1}a{b:c}a{b:c}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color
…
1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}a{top:calc(1px + 1%);right:anchor(top);bottom:calc(1px + 1%);left:anchor(top)}})}}
```
