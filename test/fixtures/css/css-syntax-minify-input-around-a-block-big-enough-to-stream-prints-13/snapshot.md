## tokenizes: tokens

```
length 522288, sha256 695635532432d25f
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ide
…
79,59582] semicolon[59582,59583] ident[59583,59589] colon[59589,59590] dimension[59590,59596|59590,59594|59594,59596]integer right-curly-bracket[59596,59597] right-curly-bracket[59597,59598] end=59598
```

## parses: tree

```
length 1046122, sha256 e11d4a71f2966132
Stylesheet[0,59598]
  rules: AtRule[0,59598] name="scope" name[1,6] block[11,59598]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,11] value="("
      value[0]: Delim[8,9] val
…
  declarations[1]: Declaration[59583,59596] name="margin" name[59583,59589] value[59590,59596]
          value: Dimension[59590,59596] name="px" value=1700 integer name[59594,59596] value[59590,59594]
```

## prints {"mode":"beautify"}: code

```
length 107222, sha256 ebe9e906a872bf59
@scope (.x) {
  a {
    b: c;
  }
  a {
    mara.c0>d0 {
      color: red;
      margin: 1px;
    }
    .c1>d1 {
      color: red;
      margin: 2px;
    }
    .c2>d2 {
      color: red;
      margin:
…
    .c1697>d1697 {
      color: red;
      margin: 1698px;
    }
    .c1698>d1698 {
      color: red;
      margin: 1699px;
    }
    .c1699>d1699 {
      color: red;
      margin: 1700px;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 59596, sha256 d6c8d8f89ef7c15e
@scope(.x){a{b:c;mara.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{colo
…
argin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}}
```

## prints {"mode":"copy"}: code

```
length 59598, sha256 4279980bf5b48e14
@scope (.x){a{b:c}a{mara.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{c
…
margin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}
```
