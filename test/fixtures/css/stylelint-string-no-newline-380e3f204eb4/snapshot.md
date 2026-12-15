## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] warning[25,26]:newline-in-string bad-string[21,25|22,25] whitespace[25,27] ident[27,30] error[34,34]:eof-in-string string[30,34|31,34] end=34
```

## parses: tree

```
length 533, sha256 88948ad89bea50c0
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[10,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] val
…
     value[0]: BadString[21,25] value="'foo" value[22,25]
      value[1]: Whitespace[25,27] value="\r\n"
      value[2]: Ident[27,30] value="bar"
      value[3]: String[30,34] value="; }" value[31,34]
```

## parses: errors

```
warning[25,26]:newline-in-string error[34,34]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: 'foo
 bar "; }";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:'foo
bar"; }"}
```

## prints {"mode":"copy"}: code

```
"a::before { content: 'foo\r\nbar'; }"
```
