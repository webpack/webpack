## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] ident[10,15] colon[15,16] whitespace[16,17] function[17,22|17,21] dimension[22,26|22,23|23,26]integer whitespace[26,27] delim[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer right-parenthesis[32,33] semicolon[33,34] whitespace[34,37] ident[37,45] colon[45,46] whitespace[46,47] function[47,51|47,50] number[51,53]integer whitespace[53,54] number[54,56]integer whitespace[56,57] number[57,59]integer whitespace[59,60] delim[60,61] whitespace[61,62] percentage[62,65|62,64]integer right-parenthesis[65,66] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] whitespace[69,71] delim[71,72] ident[72,76] whitespace[76,77] left-curly-bracket[77,78] whitespace[78,81] ident[81,88] colon[88,89] whitespace[89,90] ident[90,94] semicolon[94,95] whitespace[95,98] ident[98,101] colon[101,102] whitespace[102,103] function[103,107|103,106] ident[107,112] comma[112,113] whitespace[113,114] dimension[114,117|114,115|115,117]integer right-parenthesis[117,118] semicolon[118,119] whitespace[119,122] ident[122,128] colon[128,129] whitespace[129,130] function[130,135|130,134] function[135,139|135,138] ident[139,144] right-parenthesis[144,145] whitespace[145,146] delim[146,147] whitespace[147,148] number[148,150]integer right-parenthesis[150,151] semicolon[151,152] whitespace[152,153] right-curly-bracket[153,154] whitespace[154,156] delim[156,157] ident[157,163] whitespace[163,164] left-curly-bracket[164,165] whitespace[165,168] ident[168,173] colon[173,174] whitespace[174,175] function[175,179|175,178] ident[179,188] comma[188,189] whitespace[189,190] function[190,194|190,193] ident[194,202] comma[202,203] whitespace[203,204] hash[204,208|205,208] right-parenthesis[208,209] right-parenthesis[209,210] semicolon[210,211] whitespace[211,214] ident[214,224] colon[224,225] whitespace[225,226] function[226,242|226,241] dimension[242,247|242,244|244,247]integer comma[247,248] whitespace[248,249] hash[249,253|250,253]# comma[253,254] whitespace[254,255] hash[255,260|256,260] right-parenthesis[260,261] semicolon[261,262] whitespace[262,263] right-curly-bracket[263,264] whitespace[264,265] end=265
```

## parses: tree

```
Stylesheet[0,265]
  rules[0]: QualifiedRule[0,69] block[6,69]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[10,33] name="--gap" name[10,15] value[17,33]
      value: Function[17,33] name="calc" name[17,21]
        value[0]: Dimension[22,26] name="rem" value=1 integer name[23,26] value[22,23]
        value[1]: Whitespace[26,27] value=" "
        value[2]: Delim[27,28] value="+"
        value[3]: Whitespace[28,29] value=" "
        value[4]: Dimension[29,32] name="px" value=2 integer name[30,32] value[29,30]
    declarations[1]: Declaration[37,66] name="--accent" name[37,45] value[47,66]
      value: Function[47,66] name="rgb" name[47,50]
        value[0]: Number[51,53] value=10 integer value[51,53]
        value[1]: Whitespace[53,54] value=" "
        value[2]: Number[54,56] value=20 integer value[54,56]
        value[3]: Whitespace[56,57] value=" "
        value[4]: Number[57,59] value=30 integer value[57,59]
        value[5]: Whitespace[59,60] value=" "
        value[6]: Delim[60,61] value="/"
        value[7]: Whitespace[61,62] value=" "
        value[8]: Percentage[62,65] value=80 integer value[62,64]
  rules[1]: QualifiedRule[71,154] block[77,154]
    prelude[0]: Delim[71,72] value="."
    prelude[1]: Ident[72,76] value="grid"
    prelude[2]: Whitespace[76,77] value=" "
    declarations[0]: Declaration[81,94] name="display" name[81,88] value[90,94]
      value: Ident[90,94] value="grid"
    declarations[1]: Declaration[98,118] name="gap" name[98,101] value[103,118]
      value: Function[103,118] name="var" name[103,106]
        value[0]: Ident[107,112] value="--gap"
        value[1]: Comma[112,113] value=","
        value[2]: Whitespace[113,114] value=" "
        value[3]: Dimension[114,117] name="px" value=8 integer name[115,117] value[114,115]
    declarations[2]: Declaration[122,151] name="margin" name[122,128] value[130,151]
      value: Function[130,151] name="calc" name[130,134]
        value[0]: Function[135,145] name="var" name[135,138]
          value: Ident[139,144] value="--gap"
        value[1]: Whitespace[145,146] value=" "
        value[2]: Delim[146,147] value="*"
        value[3]: Whitespace[147,148] value=" "
        value[4]: Number[148,150] value=-1 integer value[148,150]
  rules[2]: QualifiedRule[156,264] block[164,264]
    prelude[0]: Delim[156,157] value="."
    prelude[1]: Ident[157,163] value="button"
    prelude[2]: Whitespace[163,164] value=" "
    declarations[0]: Declaration[168,210] name="color" name[168,173] value[175,210]
      value: Function[175,210] name="var" name[175,178]
        value[0]: Ident[179,188] value="--missing"
        value[1]: Comma[188,189] value=","
        value[2]: Whitespace[189,190] value=" "
        value[3]: Function[190,209] name="var" name[190,193]
          value[0]: Ident[194,202] value="--accent"
          value[1]: Comma[202,203] value=","
          value[2]: Whitespace[203,204] value=" "
          value[3]: Hash[204,208] value="123" name[205,208]
    declarations[1]: Declaration[214,261] name="background" name[214,224] value[226,261]
      value: Function[226,261] name="linear-gradient" name[226,241]
        value[0]: Dimension[242,247] name="deg" value=90 integer name[244,247] value[242,244]
        value[1]: Comma[247,248] value=","
        value[2]: Whitespace[248,249] value=" "
        value[3]: Hash[249,253] value="fff" id name[250,253]
        value[4]: Comma[253,254] value=","
        value[5]: Whitespace[254,255] value=" "
        value[6]: Hash[255,260] value="0000" name[256,260]
```

## prints {"mode":"beautify"}: code

```
:root {
  --gap: calc(1rem + 2px);
  --accent: rgb(10 20 30 / 80%);
}
.grid {
  display: grid;
  gap: var(--gap, 8px);
  margin: calc(var(--gap) * -1);
}
.button {
  color: var(--missing, var(--accent, #123));
  background: linear-gradient(90deg, #fff, #0000);
}
```

## prints {"mode":"minify"}: code

```
:root{--gap:calc(1rem + 2px);--accent:rgb(10 20 30 / 80%)}.grid{gap:var(--gap,8px);margin:calc(var(--gap)*-1);display:grid}.button{color:var(--missing,var(--accent,#123));background:linear-gradient(90deg,#fff,#0000)}
```

## prints {"mode":"copy"}: code

```
:root {
  --gap: calc(1rem + 2px);
  --accent: rgb(10 20 30 / 80%);
}

.grid {
  display: grid;
  gap: var(--gap, 8px);
  margin: calc(var(--gap) * -1);
}

.button {
  color: var(--missing, var(--accent, #123));
  background: linear-gradient(90deg, #fff, #0000);
}

```
