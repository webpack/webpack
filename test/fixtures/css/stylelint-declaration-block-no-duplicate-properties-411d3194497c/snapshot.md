## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,39] semicolon[39,40] whitespace[40,41] delim[41,42] ident[42,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,48] ident[48,53] colon[53,54] whitespace[54,55] ident[55,60] semicolon[60,61] whitespace[61,62] ident[62,67] colon[67,68] whitespace[68,69] ident[69,74] semicolon[74,75] whitespace[75,76] right-curly-bracket[76,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[2,81]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    rules: AtRule[17,79] name="media" name[18,23] block[24,79]
      prelude: Whitespace[23,24] value=" "
      declarations: Declaration[26,39] name="color" name[26,31] value[33,39]
        value: Ident[33,39] value="orange"
      rules: QualifiedRule[41,77] block[46,77]
        prelude[0]: Delim[41,42] value="."
        prelude[1]: Ident[42,45] value="foo"
        prelude[2]: Whitespace[45,46] value=" "
        declarations[0]: Declaration[48,60] name="color" name[48,53] value[55,60]
          value: Ident[55,60] value="black"
        declarations[1]: Declaration[62,74] name="color" name[62,67] value[69,74]
          value: Ident[69,74] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
  @media {
    color: orange;
    .foo {
      color: black;
      color: white;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;@media{color:orange;.foo{color:#fff}}}
```

## prints {"mode":"copy"}: code

```
a { color: pink; @media { color: orange; .foo { color: black; color: white; } } }
```
