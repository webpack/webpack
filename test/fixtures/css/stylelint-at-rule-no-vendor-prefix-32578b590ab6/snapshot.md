## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] function[15,19|15,18] string[19,41|20,40] right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="-MOZ-DOCUMENT" name[1,14] block[43,45]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Function[15,42] name="url" name[15,18]
      value: String[19,41] value="https://example.com/" value[20,40]
    prelude[2]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
@-moz-document url("https://example.com/") {
}

```

## prints {"mode":"copy"}: code

```
@-MOZ-DOCUMENT url("https://example.com/") {}
```
