## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,25] semicolon[25,26] whitespace[26,28] comment[28,48|30,46|28,30]/* whitespace[48,51] ident[51,65] colon[65,66] whitespace[66,67] ident[67,72] semicolon[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[2,74]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,25] name="--custom-prop" name[5,18] value[20,25]
      value: Ident[20,25] value="value"
    declarations[1]: Declaration[51,72] name="--custom-prop2" name[51,65] value[67,72]
      value: Ident[67,72] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-prop: value;
  /* I am a comment */
  --custom-prop2: value;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-prop:value;--custom-prop2:value}
```

## prints {"mode":"copy"}: code

```
a {
 --custom-prop: value;
 /* I am a comment */ 
 --custom-prop2: value;}
```
