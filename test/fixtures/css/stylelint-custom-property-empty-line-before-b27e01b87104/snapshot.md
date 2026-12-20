## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,19] colon[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,29] comment[29,49|31,47|29,31]/* whitespace[49,53] ident[53,67] colon[67,68] whitespace[68,69] ident[69,74] semicolon[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[2,76]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,26] name="--custom-prop" name[6,19] value[21,26]
      value: Ident[21,26] value="value"
    declarations[1]: Declaration[53,74] name="--custom-prop2" name[53,67] value[69,74]
      value: Ident[69,74] value="value"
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
