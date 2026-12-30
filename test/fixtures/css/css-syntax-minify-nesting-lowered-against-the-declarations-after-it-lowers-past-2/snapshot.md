## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,38] semicolon[38,39] delim[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[27,38] name="color" name[27,32] value[33,38]
      value: Ident[33,38] value="green"
    rules[0]: QualifiedRule[13,27] block[15,27]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="b"
      declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
        value: Ident[22,26] value="blue"
    rules[1]: QualifiedRule[39,53] block[41,53]
      prelude[0]: Delim[39,40] value="."
      prelude[1]: Ident[40,41] value="b"
      declarations: Declaration[42,52] name="color" name[42,47] value[48,52]
        value: Ident[48,52] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  .b {
    color: blue;
  }
  color: green;
  .b {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{color:green;.b{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"transforms":{"removeDeadRules":false}}: code

```
.a{color:red}.a .b{color:blue}.a{color:green}.a .b{color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a{color:green}.a .b{color:blue}
```

## prints {"mode":"copy"}: code

```
.a{color:red;.b{color:blue}color:green;.b{color:blue}}
```
