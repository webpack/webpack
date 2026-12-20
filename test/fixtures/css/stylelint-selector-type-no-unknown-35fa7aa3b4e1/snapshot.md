## tokenizes: tokens

```
ident[0,11] comma[11,12] whitespace[12,13] ident[13,20] comma[20,21] whitespace[21,22] ident[22,27] comma[27,28] whitespace[28,29] ident[29,35] comma[35,36] whitespace[36,37] ident[37,47] comma[47,48] whitespace[48,49] ident[49,60] comma[60,61] whitespace[61,62] ident[62,71] comma[71,72] whitespace[72,73] ident[73,80] whitespace[80,81] left-curly-bracket[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[81,83]
    prelude[0]: Ident[0,11] value="fencedframe"
    prelude[1]: Comma[11,12] value=","
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,20] value="listbox"
    prelude[4]: Comma[20,21] value=","
    prelude[5]: Whitespace[21,22] value=" "
    prelude[6]: Ident[22,27] value="model"
    prelude[7]: Comma[27,28] value=","
    prelude[8]: Whitespace[28,29] value=" "
    prelude[9]: Ident[29,35] value="portal"
    prelude[10]: Comma[35,36] value=","
    prelude[11]: Whitespace[36,37] value=" "
    prelude[12]: Ident[37,47] value="selectlist"
    prelude[13]: Comma[47,48] value=","
    prelude[14]: Whitespace[48,49] value=" "
    prelude[15]: Ident[49,60] value="geolocation"
    prelude[16]: Comma[60,61] value=","
    prelude[17]: Whitespace[61,62] value=" "
    prelude[18]: Ident[62,71] value="usermedia"
    prelude[19]: Comma[71,72] value=","
    prelude[20]: Whitespace[72,73] value=" "
    prelude[21]: Ident[73,80] value="install"
    prelude[22]: Whitespace[80,81] value=" "
```

## prints {"mode":"beautify"}: code

```
fencedframe,
listbox,
model,
portal,
selectlist,
geolocation,
usermedia,
install {
}

```

## prints {"mode":"copy"}: code

```
fencedframe, listbox, model, portal, selectlist, geolocation, usermedia, install {}
```
