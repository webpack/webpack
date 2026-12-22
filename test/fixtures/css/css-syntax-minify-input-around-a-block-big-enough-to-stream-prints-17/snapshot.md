## tokenizes: tokens

```
length 522665, sha256 9bdafd86450bb741
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,8|4,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20]
…
et[59614,59615] ident[59615,59616] comment[59616,59620|59618,59618|59616,59618]/* whitespace[59620,59621] ident[59621,59622] right-curly-bracket[59622,59623] right-curly-bracket[59623,59624] end=59624
```

## parses: tree

```
length 1228309, sha256 3884b984e6f49320
Stylesheet[0,59624]
  rules: QualifiedRule[0,59624] block[2,59624]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,59624] name="laye" name[4,8] block[10,5
…
[59615,59616] value="y"
              value[1]: Whitespace[59620,59621] value=" "
              value[2]: Ident[59621,59622] value="z"
            value[8504]: RightCurlyBracket[59623,59624] value="}"
```

## prints {"mode":"beautify"}: code

```
length 80040, sha256 d27a51b78c151329
.p {
  @laye x {
    @layer x {
    }
    @layer x {
      @layer (
          x{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{
            color:red;margin:3px
          }.c3>d3{colo
…
1697px}.c1697>d1697{
            color:red;margin:1698px
          }.c1698>d1698{color:red;margin:1699px}.c1699>d1699{
            color:red;margin:1700px
          }{y/**/ z}}
        );
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 59614, sha256 4540de066074da0f
.p{@laye x{@layer x{@layer (x{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.
…
95px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}{y z}})}}}
```

## prints {"mode":"copy"}: code

```
length 59624, sha256 ebf34651c3223c48
.p{@laye x{@layer x{}@layer x{@layer( x{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;ma
…
95px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}{y/**/ z}}
```

## prints {"mode":"minify","environment":{"browsers":["opera 12"]}}: code

```
length 59614, sha256 4540de066074da0f
.p{@laye x{@layer x{@layer (x{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.
…
95px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}{y z}})}}}
```
