## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] ident[27,28] right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] string[39,45|40,44] right-curly-bracket[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] ident[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="layer" name[1,6] block[8,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,23] block[10,23]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,22] name="margin" name[11,17] value[18,22]
        value: Ident[18,22] value="auto"
    rules[1]: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,28] name="b" name[25,26] value[27,28]
        value: Ident[27,28] value="c"
    rules[2]: QualifiedRule[29,46] block[30,46]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,45] name="content" name[31,38] value[39,45]
        value: String[39,45] value="it's" value[40,44]
    rules[3]: QualifiedRule[46,52] block[47,52]
      prelude: Ident[46,47] value="a"
      declarations: Declaration[48,51] name="b" name[48,49] value[50,51]
        value: Ident[50,51] value="c"
```

## prints {"mode":"beautify"}: code

```
@layer x {
  a {
    margin: auto;
  }
  a {
    b: c;
  }
  a {
    content: "it's";
  }
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{a{content:"it's";margin:auto;b:c}}
```

## prints {"transforms":{"mergeRules":false},"mergeDistantRules":true,"mode":"minify"}: code

```
@layer x{a{margin:auto}a{content:"it's"}a{b:c}}
```

## prints {"mode":"copy"}: code

```
@layer x{a{margin:auto}a{b:c}a{content:"it's"}a{b:c}}
```
