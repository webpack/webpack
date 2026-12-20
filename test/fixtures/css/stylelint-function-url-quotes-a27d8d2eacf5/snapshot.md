## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] whitespace[26,27] string[27,85|28,84] whitespace[85,86] right-parenthesis[86,87] semicolon[87,88] whitespace[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[2,90]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,87] name="background-image" name[4,20] value[22,87]
      value: Function[22,87] name="url" name[22,25]
        value[0]: Whitespace[26,27] value=" "
        value[1]: String[27,85] value="data:image/svg+xml,<svg viewBox=\"0 0 10 10\"></svg>" value[28,84]
        value[2]: Whitespace[85,86] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(
    'data:image/svg+xml,<svg\ viewBox="0\ 0\ 10\ 10"></svg>'
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url('data:image/svg+xml,<svg\ viewBox="0\ 0\ 10\ 10"></svg>')}
```

## prints {"mode":"copy"}: code

```
a { background-image: url( "data:image/svg+xml,<svg\ viewBox=\"0\ 0\ 10\ 10\"></svg>" ); }
```
