## tokenizes: tokens

```
right-curly-bracket[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,20] whitespace[20,21] ident[21,26] whitespace[26,27] ident[27,32] whitespace[32,33] ident[33,37] whitespace[37,38] ident[38,42] semicolon[42,43] function[43,54|43,53] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: RightCurlyBracket[0,1] value="}"
    declarations: Declaration[2,42] name="color-scheme" name[2,14] value[15,42]
      value[0]: Ident[15,20] value="light"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,26] value="light"
      value[3]: Whitespace[26,27] value=" "
      value[4]: Ident[27,32] value="light"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,37] value="dark"
      value[7]: Whitespace[37,38] value=" "
      value[8]: Ident[38,42] value="only"
```

## parses: errors

```
warning[0,1]:unexpected-right-curly-bracket error[54,54]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
} {
  color-scheme: light light light dark only;
  light-dark();
}

```

## prints {"mode":"minify"}: code

```
}{color-scheme:light light light dark only;light-dark()}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
}{color-scheme:light light light dark only;light-dark()}
```

## prints {"mode":"copy"}: code

```
}{color-scheme:light light light dark only;light-dark(
```
