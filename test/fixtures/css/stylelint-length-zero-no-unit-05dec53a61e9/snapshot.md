## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] dimension[32,36|32,33|33,36]integer comma[36,37] whitespace[37,38] function[38,43|38,42] number[43,44]integer comma[44,45] whitespace[45,46] number[46,48]integer comma[48,49] whitespace[49,50] number[50,52]integer comma[52,53] whitespace[53,54] number[54,58]number right-parenthesis[58,59] whitespace[59,60] percentage[60,62|60,61]integer comma[62,63] whitespace[63,64] function[64,69|64,68] number[69,70]integer comma[70,71] whitespace[71,72] number[72,74]integer comma[74,75] whitespace[75,76] number[76,78]integer comma[78,79] whitespace[79,80] number[80,81]integer right-parenthesis[81,82] whitespace[82,83] percentage[83,86|83,85]integer right-parenthesis[86,87] whitespace[87,88] hash[88,92|89,92]# semicolon[92,93] whitespace[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules: QualifiedRule[0,95] block[2,95]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,92] name="background" name[4,14] value[16,92]
      value[0]: Function[16,87] name="linear-gradient" name[16,31]
        value[0]: Dimension[32,36] name="rad" value=0 integer name[33,36] value[32,33]
        value[1]: Comma[36,37] value=","
        value[2]: Whitespace[37,38] value=" "
        value[3]: Function[38,59] name="rgba" name[38,42]
          value[0]: Number[43,44] value=7 integer value[43,44]
          value[1]: Comma[44,45] value=","
          value[2]: Whitespace[45,46] value=" "
          value[3]: Number[46,48] value=29 integer value[46,48]
          value[4]: Comma[48,49] value=","
          value[5]: Whitespace[49,50] value=" "
          value[6]: Number[50,52] value=73 integer value[50,52]
          value[7]: Comma[52,53] value=","
          value[8]: Whitespace[53,54] value=" "
          value[9]: Number[54,58] value=0.12 value[54,58]
        value[4]: Whitespace[59,60] value=" "
        value[5]: Percentage[60,62] value=0 integer value[60,61]
        value[6]: Comma[62,63] value=","
        value[7]: Whitespace[63,64] value=" "
        value[8]: Function[64,82] name="rgba" name[64,68]
          value[0]: Number[69,70] value=7 integer value[69,70]
          value[1]: Comma[70,71] value=","
          value[2]: Whitespace[71,72] value=" "
          value[3]: Number[72,74] value=29 integer value[72,74]
          value[4]: Comma[74,75] value=","
          value[5]: Whitespace[75,76] value=" "
          value[6]: Number[76,78] value=73 integer value[76,78]
          value[7]: Comma[78,79] value=","
          value[8]: Whitespace[79,80] value=" "
          value[9]: Number[80,81] value=0 integer value[80,81]
        value[9]: Whitespace[82,83] value=" "
        value[10]: Percentage[83,86] value=80 integer value[83,85]
      value[1]: Whitespace[87,88] value=" "
      value[2]: Hash[88,92] value="fff" id name[89,92]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(
      0rad,
      rgba(7, 29, 73, 0.12) 0%,
      rgba(7, 29, 73, 0) 80%
    )
    #fff;
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(0rad,#071d491f 0%,#071d4900 80%)#fff}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(0rad, rgba(7, 29, 73, 0.12) 0%, rgba(7, 29, 73, 0) 80%) #fff; }
```
