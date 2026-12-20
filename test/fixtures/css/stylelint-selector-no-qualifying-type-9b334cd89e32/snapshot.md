## tokenizes: tokens

```
comment[0,61|2,59|0,2]/* whitespace[61,62] ident[62,65] hash[65,71|66,71]# comma[71,72] whitespace[72,73] comment[73,134|75,132|73,75]/* whitespace[134,135] ident[135,138] hash[138,144|139,144]# comma[144,145] whitespace[145,146] comment[146,207|148,205|146,148]/* whitespace[207,208] ident[208,211] hash[211,217|212,217]# whitespace[217,218] left-curly-bracket[218,219] right-curly-bracket[219,220] end=220
```

## parses: tree

```
Stylesheet[61,220]
  rules: QualifiedRule[62,220] block[218,220]
    prelude[0]: Ident[62,65] value="div"
    prelude[1]: Hash[65,71] value="thing" id name[66,71]
    prelude[2]: Comma[71,72] value=","
    prelude[3]: Whitespace[72,73] value=" "
    prelude[4]: Whitespace[134,135] value="\n"
    prelude[5]: Ident[135,138] value="div"
    prelude[6]: Hash[138,144] value="thing" id name[139,144]
    prelude[7]: Comma[144,145] value=","
    prelude[8]: Whitespace[145,146] value="\n"
    prelude[9]: Whitespace[207,208] value="\n"
    prelude[10]: Ident[208,211] value="div"
    prelude[11]: Hash[211,217] value="thing" id name[212,217]
    prelude[12]: Whitespace[217,218] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-no-qualifying-type */
div#thing, /* stylelint-disable-next-line selector-no-qualifying-type */
div#thing,
/* stylelint-disable-next-line selector-no-qualifying-type */
div#thing {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-no-qualifying-type */
div#thing, /* stylelint-disable-next-line selector-no-qualifying-type */
div#thing,
/* stylelint-disable-next-line selector-no-qualifying-type */
div#thing
{}
```
