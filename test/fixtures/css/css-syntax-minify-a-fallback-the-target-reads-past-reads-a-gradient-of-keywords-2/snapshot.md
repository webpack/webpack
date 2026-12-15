## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,38|19,37] dimension[38,43|38,40|40,43]integer comma[43,44] hash[44,48|45,48]# whitespace[48,49] percentage[49,52|49,51]integer comma[52,53] ident[53,64] whitespace[64,65] percentage[65,68|65,67]integer right-parenthesis[68,69] semicolon[69,70] ident[70,86] colon[86,87] function[87,103|87,102] dimension[103,108|103,105|105,108]integer comma[108,109] hash[109,113|110,113]# whitespace[113,114] percentage[114,117|114,116]integer comma[117,118] ident[118,129] whitespace[129,130] percentage[130,133|130,132]integer right-parenthesis[133,134] right-curly-bracket[134,135] end=135
```

## parses: tree

```
Stylesheet[0,135]
  rules: QualifiedRule[0,135] block[1,135]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,69] name="background-image" name[2,18] value[19,69]
      value: Function[19,69] name="-o-linear-gradient" name[19,37]
        value[0]: Dimension[38,43] name="deg" value=45 integer name[40,43] value[38,40]
        value[1]: Comma[43,44] value=","
        value[2]: Hash[44,48] value="fff" id name[45,48]
        value[3]: Whitespace[48,49] value=" "
        value[4]: Percentage[49,52] value=25 integer value[49,51]
        value[5]: Comma[52,53] value=","
        value[6]: Ident[53,64] value="transparent"
        value[7]: Whitespace[64,65] value=" "
        value[8]: Percentage[65,68] value=25 integer value[65,67]
    declarations[1]: Declaration[70,134] name="background-image" name[70,86] value[87,134]
      value: Function[87,134] name="linear-gradient" name[87,102]
        value[0]: Dimension[103,108] name="deg" value=45 integer name[105,108] value[103,105]
        value[1]: Comma[108,109] value=","
        value[2]: Hash[109,113] value="fff" id name[110,113]
        value[3]: Whitespace[113,114] value=" "
        value[4]: Percentage[114,117] value=25 integer value[114,116]
        value[5]: Comma[117,118] value=","
        value[6]: Ident[118,129] value="transparent"
        value[7]: Whitespace[129,130] value=" "
        value[8]: Percentage[130,133] value=25 integer value[130,132]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: -o-linear-gradient(45deg, #fff 25%, transparent 25%);
  background-image: linear-gradient(45deg, #fff 25%, transparent 25%);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:-o-linear-gradient(45deg,#fff 25%,#0000 25%);background-image:linear-gradient(45deg,#fff 25%,#0000 25%)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background-image:linear-gradient(45deg,#fff 25%,#0000 25%)}
```

## prints {"mode":"copy"}: code

```
a{background-image:-o-linear-gradient(45deg,#fff 25%,transparent 25%);background-image:linear-gradient(45deg,#fff 25%,transparent 25%)}
```
