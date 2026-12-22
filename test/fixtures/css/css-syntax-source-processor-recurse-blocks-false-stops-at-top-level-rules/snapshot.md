## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[8,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,16] block[11,16]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,15] name="c" name[12,13] value[14,15]
        value: Number[14,15] value=1 integer value[14,15]
    rules[1]: QualifiedRule[16,23] block[18,23]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="b"
      declarations: Declaration[19,22] name="d" name[19,20] value[21,22]
        value: Number[21,22] value=2 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a {
    c: 1;
  }
  .b {
    d: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{.a{c:1}.b{d:2}}
```

## prints {"recurseBlocks":false,"visit":true}: visits

```
AtRule(media)[0,24] Whitespace[6,7] /Whitespace Ident[7,8] /Ident /AtRule
```

## prints {"recurseBlocks":true,"visit":true}: visits

```
AtRule(media)[0,24] Whitespace[6,7] /Whitespace Ident[7,8] /Ident QualifiedRule[9,16] Delim[9,10] /Delim Ident[10,11] /Ident Declaration(c)[12,15] Number[14,15] /Number /Declaration /QualifiedRule QualifiedRule[16,23] Delim[16,17] /Delim Ident[17,18] /Ident Declaration(d)[19,22] Number[21,22] /Number /Declaration /QualifiedRule /AtRule
```

## prints {"mode":"copy"}: code

```
@media x{.a{c:1}.b{d:2}}
```

## prints {"visit":{"types":["AtRule","QualifiedRule"]},"recurseBlocks":false}: visits

```
AtRule[0,24]
/AtRule
```

## prints {"visit":{"types":["AtRule","QualifiedRule"]},"recurseBlocks":true}: visits

```
AtRule[0,24]
QualifiedRule[9,16]
/QualifiedRule
QualifiedRule[16,23]
/QualifiedRule
/AtRule
```
