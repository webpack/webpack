## tokenizes: tokens

```
delim[0,1] at-keyword[1,7|2,7] whitespace[7,8] ident[8,13] left-curly-bracket[13,14] ident[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Delim[0,1] value="@"
    prelude[1]: AtKeyword[1,7] value="media" name[2,7]
    prelude[2]: Whitespace[7,8] value=" "
    prelude[3]: Ident[8,13] value="print"
```

## parses: errors

```
error[15,15]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@@media print {
  M;
}

```

## prints {"mode":"minify"}: code

```
@@media print{M}
```

## prints {"mode":"copy"}: code

```
@@media print{M
```
