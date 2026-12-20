## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] comment[3,23|5,21|3,5]/* whitespace[23,27] ident[27,41] colon[41,42] whitespace[42,43] ident[43,48] semicolon[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[27,48] name="--custom-prop2" name[27,41] value[43,48]
      value: Ident[43,48] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  /* I am a comment */

  --custom-prop2: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop2:value}
```

## prints {"mode":"copy"}: code

```
a {/* I am a comment */ 

 --custom-prop2: value;}
```
