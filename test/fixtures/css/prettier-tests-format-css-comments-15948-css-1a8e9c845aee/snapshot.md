## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,7] ident[7,12] colon[12,13] whitespace[13,14] comment[14,23|16,21|14,16]/* semicolon[23,24] whitespace[24,27] ident[27,32] colon[32,33] whitespace[33,35] comment[35,44|37,42|35,37]/* semicolon[44,45] whitespace[45,48] ident[48,53] colon[53,54] whitespace[54,57] comment[57,66|59,64|57,59]/* semicolon[66,67] whitespace[67,70] ident[70,75] colon[75,76] whitespace[76,80] comment[80,89|82,87|80,82]/* semicolon[89,90] whitespace[90,93] ident[93,98] colon[98,99] whitespace[99,104] comment[104,113|106,111|104,106]/* semicolon[113,114] whitespace[114,117] ident[117,122] colon[122,123] whitespace[123,129] comment[129,138|131,136|129,131]/* semicolon[138,139] whitespace[139,142] ident[142,147] colon[147,148] whitespace[148,155] comment[155,164|157,162|155,157]/* semicolon[164,165] whitespace[165,168] ident[168,173] colon[173,174] whitespace[174,182] comment[182,191|184,189|182,184]/* semicolon[191,192] whitespace[192,195] ident[195,200] colon[200,201] whitespace[201,210] comment[210,219|212,217|210,212]/* semicolon[219,220] whitespace[220,223] ident[223,228] colon[228,229] whitespace[229,239] comment[239,248|241,246|239,241]/* semicolon[248,249] whitespace[249,250] right-curly-bracket[250,251] whitespace[251,252] end=252
```

## parses: tree

```
Stylesheet[0,252]
  rules: QualifiedRule[0,251] block[3,251]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[7,23] name="--OFF" name[7,12]
    declarations[1]: Declaration[27,44] name="--OFF" name[27,32]
    declarations[2]: Declaration[48,66] name="--OFF" name[48,53]
    declarations[3]: Declaration[70,89] name="--OFF" name[70,75]
    declarations[4]: Declaration[93,113] name="--OFF" name[93,98]
    declarations[5]: Declaration[117,138] name="--OFF" name[117,122]
    declarations[6]: Declaration[142,164] name="--OFF" name[142,147]
    declarations[7]: Declaration[168,191] name="--OFF" name[168,173]
    declarations[8]: Declaration[195,219] name="--OFF" name[195,200]
    declarations[9]: Declaration[223,248] name="--OFF" name[223,228]
```

## prints {"mode":"beautify"}: code

```
h1 {
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
  --OFF: /* OFF */;
}

```

## prints {"mode":"minify"}: code

```
h1{--OFF:}
```

## prints {"mode":"copy"}: code

```
h1 {
  --OFF: /* OFF */;
  --OFF:  /* OFF */;
  --OFF:   /* OFF */;
  --OFF:    /* OFF */;
  --OFF:     /* OFF */;
  --OFF:      /* OFF */;
  --OFF:       /* OFF */;
  --OFF:        /* OFF */;
  --OFF:         /* OFF */;
  --OFF:          /* OFF */;
}

```
