## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] delim[7,8] ident[8,14] whitespace[14,15] left-curly-bracket[15,16] hash[16,21|17,21]# whitespace[21,22] delim[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[15,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="thing"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,14] value="thing2"
    prelude[5]: Whitespace[14,15] value=" "
    rules: QualifiedRule[16,26] block[24,26]
      prelude[0]: Hash[16,21] value="here" id name[17,21]
      prelude[1]: Whitespace[21,22] value=" "
      prelude[2]: Delim[22,23] value="&"
      prelude[3]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
.thing .thing2 {
  #here & {
  }
}

```

## prints {"mode":"copy"}: code

```
.thing .thing2 {#here & {}}
```
