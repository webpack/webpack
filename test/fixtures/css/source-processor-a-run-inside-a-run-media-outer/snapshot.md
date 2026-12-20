## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,25] colon[25,26] function[26,30|26,29] string[30,92|31,91] right-parenthesis[92,93] right-curly-bracket[93,94] ident[94,95] left-curly-bracket[95,96] ident[96,101] colon[101,102] ident[102,105] right-curly-bracket[105,106] right-curly-bracket[106,107] whitespace[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules: AtRule[0,107] name="media" name[1,6] block[12,107]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,94] block[14,94]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,93] name="background" name[15,25] value[26,93]
        value: Function[26,93] name="url" name[26,29]
          value: String[30,92] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" value[31,91]
    rules[1]: QualifiedRule[94,106] block[95,106]
      prelude: Ident[94,95] value="b"
      declarations: Declaration[96,105] name="color" name[96,101] value[102,105]
        value: Ident[102,105] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    background: url(
      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>"
    );
  }
  b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}b{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}b{color:red}}

```
