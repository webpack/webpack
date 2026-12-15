## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] comment[13,22|15,20|13,15]/* ident[22,27] comment[27,36|29,34|27,29]/* ident[36,40] comment[40,49|42,47|40,42]/* semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="display" name[4,11] value[22,40]
      value[0]: Ident[22,27] value="block"
      value[1]: Ident[36,40] value="flow"
```

## prints {"mode":"beautify"}: code

```
a {
  display: /* foo */ block/* bar */flow /* baz */;
}

```

## prints {"mode":"minify"}: code

```
a{display:block}
```

## prints {"mode":"copy"}: code

```
a { display: /* foo */block/* bar */flow/* baz */; }
```
