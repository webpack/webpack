## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,45|21,44] right-parenthesis[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="background" name[4,14] value[16,46]
      value: Function[16,46] name="url" name[16,19]
        value: String[20,45] value="/images/my_image@2x.png" value[21,44]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("/images/my_image@2x.png");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(/images/my_image@2x.png)}
```

## prints {"mode":"copy"}: code

```
a { background: url("/images/my_image@2x.png") }
```
