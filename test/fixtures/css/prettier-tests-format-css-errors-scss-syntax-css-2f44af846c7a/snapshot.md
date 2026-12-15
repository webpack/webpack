## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] whitespace[11,12] delim[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,18] right-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[3,19] block[13,19]
      prelude[0]: Ident[3,10] value="content"
      prelude[1]: Colon[10,11] value=":"
      prelude[2]: Whitespace[11,12] value=" "
      prelude[3]: Delim[12,13] value="#"
```

## parses: errors

```
warning[18,19]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  content: # {
    $foo;
  }
}

```

## prints {"mode":"minify"}: code

```
a{content: #{$foo}}
```

## prints {"mode":"copy"}: code

```
a {content: #{$foo}}

```
