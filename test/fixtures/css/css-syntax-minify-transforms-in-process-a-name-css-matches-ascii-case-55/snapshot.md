## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,26] left-curly-bracket[26,27] at-keyword[27,36|28,36] left-curly-bracket[36,37] ident[37,46] colon[46,47] number[47,48]integer right-curly-bracket[48,49] right-curly-bracket[49,50] ident[50,51] left-curly-bracket[51,52] ident[52,57] colon[57,58] ident[58,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: AtRule[0,50] name="FONT-FEATURE-VALUES" name[1,20] block[26,50]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,26] value="fancy"
    rules: AtRule[27,49] name="STYLESET" name[28,36] block[36,49]
      declarations: Declaration[37,48] name="Nice-Name" name[37,46] value[47,48]
        value: Number[47,48] value=1 integer value[47,48]
  rules[1]: QualifiedRule[50,62] block[51,62]
    prelude: Ident[50,51] value="a"
    declarations: Declaration[52,61] name="COLOR" name[52,57] value[58,61]
      value: Ident[58,61] value="RED"
```

## prints {"mode":"beautify"}: code

```
@font-feature-values fancy {
  @styleset {
    Nice-Name: 1;
  }
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values fancy{@styleset{Nice-Name:1}}a{color:red}
```

## prints {"mode":"copy"}: code

```
@FONT-FEATURE-VALUES fancy{@STYLESET{Nice-Name:1}}a{COLOR:RED}
```
