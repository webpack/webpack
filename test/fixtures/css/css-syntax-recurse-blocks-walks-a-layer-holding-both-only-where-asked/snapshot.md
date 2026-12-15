## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="layer" name[1,6] block[8,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,20] block[10,20]
      prelude: Ident[9,10] value="d"
      rules: QualifiedRule[11,19] block[12,19]
        prelude: Ident[11,12] value="e"
        declarations: Declaration[13,18] name="top" name[13,16] value[17,18]
          value: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
@layer a {
  d {
    e {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{d{e{top:0}}}
```

## prints {"recurseBlocks":true,"visit":true}: visits

```
AtRule(layer)[0,21] Whitespace[6,7] /Whitespace Ident[7,8] /Ident QualifiedRule[9,20] Ident[9,10] /Ident QualifiedRule[11,19] Ident[11,12] /Ident Declaration(top)[13,18] Number[17,18] /Number /Declaration /QualifiedRule /QualifiedRule /AtRule
```

## prints {"recurseBlocks":false,"visit":true}: visits

```
AtRule(layer)[0,21] Whitespace[6,7] /Whitespace Ident[7,8] /Ident /AtRule
```

## prints {"mode":"minify","recurseBlocks":false}: code

```
@layer a{d{e{top:0}}}
```

## prints {"mode":"copy"}: code

```
@layer a{d{e{top:0}}}
```
