## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,13] ident[13,20] colon[20,21] whitespace[21,22] warning[26,27]:newline-in-string bad-string[22,26|23,26] whitespace[26,28] ident[28,31] warning[33,34]:newline-in-string bad-string[31,33|32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[10,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[13,34] name="content" name[13,20] value[22,33]
      value[0]: BadString[22,26] value="'foo" value[23,26]
      value[1]: Whitespace[26,28] value="\n\t"
      value[2]: Ident[28,31] value="bar"
      value[3]: BadString[31,33] value="';" value[32,33]
```

## parses: errors

```
warning[26,27]:newline-in-string warning[33,34]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: 'foo
 bar';
;
}

```

## prints {"mode":"minify"}: code

```
a:before{content:'foo
bar';
}
```

## prints {"mode":"copy"}: code

```
a::before {
	content: 'foo
	bar';
}
```
