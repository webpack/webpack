## tokenizes: tokens

```
length 522663, sha256 342fa90072b4689d
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] at-keyword[10,13|11,13] left-parenthesis[
…
13,59616] semicolon[59616,59617] ident[59617,59623] colon[59623,59624] dimension[59624,59630|59624,59628|59628,59630]integer right-curly-bracket[59630,59631] right-curly-bracket[59631,59632] end=59632
```

## parses: tree

```
length 1146944, sha256 b1eecb79ee22047a
Stylesheet[0,59632]
  rules: QualifiedRule[0,59632] block[2,59632]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,10] block[5,10]
      prelude
…
 Colon[59623,59624] value=":"
          value[6]: Dimension[59624,59630] name="px" value=1700 integer name[59628,59630] value[59624,59628]
        value[8507]: RightCurlyBracket[59631,59632] value="}"
```

## prints {"mode":"beautify"}: code

```
length 73012, sha256 ccb180e6a82e2ba2
.p {
  .a {
    x: 1;
  }
  @st (
      arting-style{y:2}.a{x:1}@starting-style{y:2}.c0>d0{
        color:red;margin:1px
      }.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{
        
…
x
      }.c1696>d1696{color:red;margin:1697px}.c1697>d1697{
        color:red;margin:1698px
      }.c1698>d1698{color:red;margin:1699px}.c1699>d1699{
        color:red;margin:1700px
      }}
    );
}

```

## prints {"mode":"minify"}: code

```
length 59635, sha256 429de4a314b5a1f0
.p{.a{x:1}@st (arting-style{y:2}.a{x:1}@starting-style{y:2}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.
…
rgin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}})}
```

## prints {"mode":"copy"}: code

```
length 59632, sha256 ba1be8e28721a617
.p{.a{x:1}@st(arting-style{y:2}.a{x:1}@starting-style{y:2}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c
…
margin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"convertLengthUnits":true}: code

```
length 59638, sha256 b6410aa142b29134
.p{@st (arting-style{y:2}.a{x:1}@starting-style{y:2}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{c
…
x}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}})}.p .a{x:1}
```
