## tokenizes: tokens

```
length 524674, sha256 a8357a17a7e6e692
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,12|4,12] whitespace[12,13] left-parenthesis[13,14] ident[14,21] colon[21,22] ident[22,26] right-parenthesis[26,27] left-curly-bracket[27,28] 
…
93,59796] semicolon[59796,59797] ident[59797,59803] colon[59803,59804] dimension[59804,59810|59804,59808|59808,59810]integer right-curly-bracket[59810,59811] right-curly-bracket[59811,59812] end=59812
```

## parses: tree

```
length 1354709, sha256 6db07b85983123b8
Stylesheet[0,59812]
  rules: QualifiedRule[0,59812] block[2,59812]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,59812] name="supports" name[4,12] block
…
value=":"
                    value[6]: Dimension[59804,59810] name="px" value=1700 integer name[59808,59810] value[59804,59808]
                  value[8508]: RightCurlyBracket[59811,59812] value="}"
```

## prints {"mode":"beautify"}: code

```
length 60096, sha256 34dc62ead54b57bd
.p {
  @supports (display: grid) {
    @laye x {
      @layer x {
      }
      @layer x {
        @layer x, {
        }
        @laye x {
          @layer x {
          }
          @layer x {
       
…
696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}});
          }
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 59808, sha256 f959bad0a38f3964
.p{@supports(display:grid){@laye x{@layer x{}@layer x{@layer x,{}@laye x{@layer x{@layer x,{}}@media print{@media (width>=1px){:--h{b:c}}@custom-selector (:--h1}@media print{@media (width>=1px){:--h{b
…
1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}})}}}}}}
```

## prints {"mode":"copy"}: code

```
length 59812, sha256 5d47950bda14dfee
.p{@supports (display:grid){@laye x{@layer x{}@layer x{@layer x,{}@laye x{@layer x{}@layer x{@layer x,{}}@media print{@media (width>=1px){:--h{b:c}}@custom-selector( :--h1}@media print{@media (width>=
…
margin:1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]},"transforms":{"reduceFunctions":false},"convertApproximateColors":true}: code

```
length 59801, sha256 543d3df3126edb94
.p{@supports(display:grid){@laye x{@layer x{@layer x,{}@laye x{@layer x{@layer x,{}}@media print{@media (min-width:1px){:--h{b:c}}@custom-selector (:--h1}@media print{@media (width>=1px){:--h{b:c}}@cu
…
1695px}.c1695>d1695{color:red;margin:1696px}.c1696>d1696{color:red;margin:1697px}.c1697>d1697{color:red;margin:1698px}.c1698>d1698{color:red;margin:1699px}.c1699>d1699{color:red;margin:1700px}})}}}}}}
```
