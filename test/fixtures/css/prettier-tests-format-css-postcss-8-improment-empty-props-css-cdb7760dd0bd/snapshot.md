## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] ident[10,17] colon[17,18] semicolon[18,19] whitespace[19,25] ident[25,36] colon[36,37] whitespace[37,38] semicolon[38,39] whitespace[39,42] ident[42,53] colon[53,54] whitespace[54,56] semicolon[56,57] whitespace[57,58] ident[58,70] colon[70,71] whitespace[71,78] semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] whitespace[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: QualifiedRule[0,81] block[6,81]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[10,18] name="--empty" name[10,17]
    declarations[1]: Declaration[25,38] name="--one-space" name[25,36]
    declarations[2]: Declaration[42,56] name="--two-space" name[42,53]
    declarations[3]: Declaration[58,78] name="--many-space" name[58,70]
```

## prints {"mode":"beautify"}: code

```
:root {
  --empty:;
  --one-space: ;
  --two-space:  ;
  --many-space:       ;
}

```

## prints {"mode":"minify"}: code

```
:root{--empty:;--one-space:;--two-space:;--many-space:}
```

## prints {"mode":"copy"}: code

```
:root {
  --empty:;
     --one-space: ;
  --two-space:  ;
--many-space:       ;
}

```
