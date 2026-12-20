## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,36|18,35] comma[36,37] whitespace[37,38] ident[38,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="font-family" name[4,15] value[17,42]
      value[0]: String[17,36] value="Latin Modern Math" value[18,35]
      value[1]: Comma[36,37] value=","
      value[2]: Whitespace[37,38] value=" "
      value[3]: Ident[38,42] value="math"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Latin Modern Math", math;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Latin Modern Math,math}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Latin Modern Math", math; }
```
