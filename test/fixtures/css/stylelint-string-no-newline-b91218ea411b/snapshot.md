## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,13] ident[13,20] colon[20,21] whitespace[21,22] string[22,35|23,34] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[10,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[13,35] name="content" name[13,20] value[22,35]
      value: String[22,35] value="one\t\t\t\t\ttwo" value[23,34]
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: "one					two";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:"one					two"}
```

## prints {"mode":"copy"}: code

```
a::before {
	content: 'one					two';
}
```
