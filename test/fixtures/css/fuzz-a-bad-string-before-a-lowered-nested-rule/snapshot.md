## tokenizes: tokens

```
warning[1,2]:newline-in-string bad-string[0,1|1,1] whitespace[1,2] delim[2,3] left-curly-bracket[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[3,7]
    prelude[0]: BadString[0,1] value="'" value[1,1]
    prelude[1]: Whitespace[1,2] value="\n"
    prelude[2]: Delim[2,3] value="+"
    rules: QualifiedRule[4,7] block[5,7]
      prelude: Ident[4,5] value="a"
```

## parses: errors

```
warning[1,2]:newline-in-string error[7,7]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
'
 + {
  a {
    a;
  }
}

```

## prints {"mode":"minify"}: code

```
'
+{a{a}}
```

## prints {"mode":"copy"}: code

```
'
+{a{a
```
