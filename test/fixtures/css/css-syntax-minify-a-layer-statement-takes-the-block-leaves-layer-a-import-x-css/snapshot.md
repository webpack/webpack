## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] semicolon[8,9] at-keyword[9,16|10,16] whitespace[16,17] string[17,24|18,23] semicolon[24,25] at-keyword[25,31|26,31] whitespace[31,32] ident[32,33] left-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: AtRule[0,8] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
  rules[1]: AtRule[9,24] name="import" name[10,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: String[17,24] value="x.css" value[18,23]
  rules[2]: AtRule[25,49] name="layer" name[26,31] block[33,49]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Ident[32,33] value="a"
    rules: QualifiedRule[34,48] block[36,48]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,36] value="y"
      declarations: Declaration[37,47] name="color" name[37,42] value[43,47]
        value: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer a;
@import "x.css";
@layer a {
  .y {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a;@import "x.css";@layer a{.y{color:blue}}
```

## prints {"mode":"copy"}: code

```
@layer a;@import "x.css";@layer a{.y{color:blue}}
```
