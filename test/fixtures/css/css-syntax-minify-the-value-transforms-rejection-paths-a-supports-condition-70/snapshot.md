## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,20|10,19] whitespace[20,21] ident[21,33] whitespace[33,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="supports" name[1,9] block[35,49]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,35] name="font-tech" name[10,19]
      value[0]: Whitespace[20,21] value=" "
      value[1]: Ident[21,33] value="color-COLRv1"
      value[2]: Whitespace[33,34] value=" "
    rules: QualifiedRule[36,48] block[37,48]
      prelude: Ident[36,37] value="a"
      declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports font-tech( color-COLRv1 ) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports font-tech(color-COLRv1){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports font-tech( color-COLRv1 ){a{color:red}}
```
