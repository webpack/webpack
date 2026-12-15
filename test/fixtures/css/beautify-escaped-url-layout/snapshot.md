## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,13] ident[13,23] colon[23,24] whitespace[24,29] ident[29,38] whitespace[38,39] url[39,72|43,71] comma[72,73] whitespace[73,78] ident[78,87] whitespace[87,88] url[88,121|92,120] semicolon[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,125] end=125
```

## parses: tree

```
Stylesheet[0,125]
  rules: QualifiedRule[0,124] block[9,124]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="example"
    prelude[2]: Whitespace[8,9] value=" "
    declarations: Declaration[13,121] name="background" name[13,23] value[29,121]
      value[0]: Ident[29,38] value="no-repeat"
      value[1]: Whitespace[38,39] value=" "
      value[2]: Url[39,72] value="https://example.com/)).jpg" value[43,71]
      value[3]: Comma[72,73] value=","
      value[4]: Whitespace[73,78] value="\n    "
      value[5]: Ident[78,87] value="no-repeat"
      value[6]: Whitespace[87,88] value=" "
      value[7]: Url[88,121] value="https://example.com/((.jpg" value[92,120]
```

## prints {"mode":"beautify"}: code

```
.example {
  background: no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(https://example.com/\(\(.jpg);
}

```

## prints {"mode":"minify"}: code

```
.example{background:no-repeat url(https://example.com/\)\).jpg),no-repeat url(https://example.com/\(\(.jpg)}
```

## prints {"mode":"beautify","printWidth":120,"tabWidth":4,"source":"input.css"}: code

```
.example {
    background: no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(https://example.com/\(\(.jpg);
}

```

## prints {"mode":"copy"}: code

```
.example {
  background:
    no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(https://example.com/\(\(.jpg);
}

```
