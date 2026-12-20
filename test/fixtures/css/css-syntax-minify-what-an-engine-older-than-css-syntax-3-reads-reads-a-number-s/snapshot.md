## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,7|4,5|5,7]integer whitespace[7,8] number[8,9]integer semicolon[9,10] ident[10,16] colon[16,17] number[17,18]integer whitespace[18,19] dimension[19,24|19,22|22,24]number semicolon[24,25] ident[25,32] colon[32,33] string[33,40|34,39] whitespace[40,41] ident[41,42] semicolon[42,43] ident[43,49] colon[49,50] dimension[50,53|50,51|51,53]integer whitespace[53,54] ident[54,59] whitespace[59,60] hash[60,64|61,64] semicolon[64,65] ident[65,75] colon[75,76] number[76,77]integer whitespace[77,78] number[78,79]integer whitespace[79,80] dimension[80,83|80,81|81,83]integer whitespace[83,84] hash[84,88|85,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: QualifiedRule[0,89] block[1,89]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="x" name[2,3] value[4,9]
      value[0]: Dimension[4,7] name="-a" value=1 integer name[5,7] value[4,5]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Number[8,9] value=2 integer value[8,9]
    declarations[1]: Declaration[10,24] name="margin" name[10,16] value[17,24]
      value[0]: Number[17,18] value=0 integer value[17,18]
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,24] name="em" value=-0.5 name[22,24] value[19,22]
    declarations[2]: Declaration[25,42] name="content" name[25,32] value[33,42]
      value[0]: String[33,40] value="a\"b'" value[34,39]
      value[1]: Whitespace[40,41] value=" "
      value[2]: Ident[41,42] value="x"
    declarations[3]: Declaration[43,64] name="border" name[43,49] value[50,64]
      value[0]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
      value[1]: Whitespace[53,54] value=" "
      value[2]: Ident[54,59] value="solid"
      value[3]: Whitespace[59,60] value=" "
      value[4]: Hash[60,64] value="000" name[61,64]
    declarations[4]: Declaration[65,88] name="box-shadow" name[65,75] value[76,88]
      value[0]: Number[76,77] value=0 integer value[76,77]
      value[1]: Whitespace[77,78] value=" "
      value[2]: Number[78,79] value=0 integer value[78,79]
      value[3]: Whitespace[79,80] value=" "
      value[4]: Dimension[80,83] name="px" value=1 integer name[81,83] value[80,81]
      value[5]: Whitespace[83,84] value=" "
      value[6]: Hash[84,88] value="777" name[85,88]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1-a 2;
  margin: 0 -0.5em;
  content: "a\"b'" x;
  border: 1px solid #000;
  box-shadow: 0 0 1px #777;
}

```

## prints {"mode":"minify"}: code

```
a{x:1-a 2;content:"a\"b'"x;border:1px solid#000;margin:0-.5em;box-shadow:0 0 1px#777}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{x:1-a 2;content:"a\"b'" x;border:1px solid #000;margin:0 -.5em;box-shadow:0 0 1px #777}
```

## prints {"mode":"copy"}: code

```
a{x:1-a 2;margin:0 -.5em;content:"a\"b'" x;border:1px solid #000;box-shadow:0 0 1px #777}
```
