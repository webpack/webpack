## tokenizes: tokens

```
enter:paragraph[0,729] enter:chunk-text[0,728] enter:data[0,164] exit:data[0,164] enter:code-text[164,191] enter:code-text-sequence[164,165] exit:code-text-sequence[164,165] enter:code-text-data[165,190] exit:code-text-data[165,190] enter:code-text-sequence[190,191] exit:code-text-sequence[190,191] exit:code-text[164,191] enter:data[191,245] exit:data[191,245] enter:code-text[245,268] enter:code-text-sequence[245,246] exit:code-text-sequence[245,246] enter:code-text-data[246,267] exit:code-text-data[246,267] enter:code-text-sequence[267,268] exit:code-text-sequence[267,268] exit:code-text[245,268] enter:data[268,326] exit:data[268,326] enter:code-text[326,353] enter:code-text-sequence[326,327] exit:code-text-sequence[326,327] enter:code-text-data[327,352] exit:code-text-data[327,352] enter:code-text-sequence[352,353] exit:code-text-sequence[352,353] exit:code-text[326,353] enter:data[353,407] exit:data[353,407] enter:code-text[407,436] enter:code-text-sequence[407,408] exit:code-text-sequence[407,408] enter:code-text-data[408,435] exit:code-text-data[408,435] enter:code-text-sequence[435,436] exit:code-text-sequence[435,436] exit:code-text[407,436] enter:data[436,488] exit:data[436,488] enter:code-text[488,515] enter:code-text-sequence[488,489] exit:code-text-sequence[488,489] enter:code-text-data[489,514] exit:code-text-data[489,514] enter:code-text-sequence[514,515] exit:code-text-sequence[514,515] exit:code-text[488,515] enter:data[515,569] exit:data[515,569] enter:code-text[569,593] enter:code-text-sequence[569,570] exit:code-text-sequence[569,570] enter:code-text-data[570,592] exit:code-text-data[570,592] enter:code-text-sequence[592,593] exit:code-text-sequence[592,593] exit:code-text[569,593] enter:data[593,650] exit:data[593,650] enter:code-text[650,676] enter:code-text-sequence[650,651] exit:code-text-sequence[650,651] enter:code-text-data[651,675] exit:code-text-data[651,675] enter:code-text-sequence[675,676] exit:code-text-sequence[675,676] exit:code-text[650,676] enter:data[676,728] exit:data[676,728] exit:chunk-text[0,728] exit:paragraph[0,729] end=729
```

## parses: tree

```
Root[0,729]
  children: Paragraph[0,729]
    children[0]: Text[0,80] value="|  Target                       | std |rustc|cargo| notes                      |"
    children[1]: Text[80,81] value="\n"
    children[2]: Text[81,161] value="|-------------------------------|-----|-----|-----|----------------------------|"
    children[3]: Text[161,162] value="\n"
    children[4]: Text[162,164] value="| "
    children[5]: InlineCode[164,191] value="x86_64-unknown-linux-musl"
    children[6]: Text[191,242] value="   |  ✓  |     |     | 64-bit Linux with MUSL     |"
    children[7]: Text[242,243] value="\n"
    children[8]: Text[243,245] value="| "
    children[9]: InlineCode[245,268] value="arm-linux-androideabi"
    children[10]: Text[268,323] value="       |  ✓  |     |     | ARM Android                |"
    children[11]: Text[323,324] value="\n"
    children[12]: Text[324,326] value="| "
    children[13]: InlineCode[326,353] value="arm-unknown-linux-gnueabi"
    children[14]: Text[353,404] value="   |  ✓  |  ✓  |     | ARM Linux (2.6.18+)        |"
    children[15]: Text[404,405] value="\n"
    children[16]: Text[405,407] value="| "
    children[17]: InlineCode[407,436] value="arm-unknown-linux-gnueabihf"
    children[18]: Text[436,485] value=" |  ✓  |  ✓  |     | ARM Linux (2.6.18+)        |"
    children[19]: Text[485,486] value="\n"
    children[20]: Text[486,488] value="| "
    children[21]: InlineCode[488,515] value="aarch64-unknown-linux-gnu"
    children[22]: Text[515,566] value="   |  ✓  |     |     | ARM64 Linux (2.6.18+)      |"
    children[23]: Text[566,567] value="\n"
    children[24]: Text[567,569] value="| "
    children[25]: InlineCode[569,593] value="mips-unknown-linux-gnu"
    children[26]: Text[593,647] value="      |  ✓  |     |     | MIPS Linux (2.6.18+)       |"
    children[27]: Text[647,648] value="\n"
    children[28]: Text[648,650] value="| "
    children[29]: InlineCode[650,676] value="mipsel-unknown-linux-gnu"
    children[30]: Text[676,728] value="    |  ✓  |     |     | MIPS (LE) Linux (2.6.18+)  |"
```

## prints {"mode":"beautify"}: code

```
|  Target                       | std |rustc|cargo| notes                      |
|-------------------------------|-----|-----|-----|----------------------------|
| `x86_64-unknown-linux-musl`   |  ✓  |     |     | 64-bit Linux with MUSL     |
| `arm-linux-androideabi`       |  ✓  |     |     | ARM Android                |
| `arm-unknown-linux-gnueabi`   |  ✓  |  ✓  |     | ARM Linux (2.6.18+)        |
| `arm-unknown-linux-gnueabihf` |  ✓  |  ✓  |     | ARM Linux (2.6.18+)        |
| `aarch64-unknown-linux-gnu`   |  ✓  |     |     | ARM64 Linux (2.6.18+)      |
| `mips-unknown-linux-gnu`      |  ✓  |     |     | MIPS Linux (2.6.18+)       |
| `mipsel-unknown-linux-gnu`    |  ✓  |     |     | MIPS (LE) Linux (2.6.18+)  |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Target | std | rustc | cargo | notes |
| --- | --- | --- | --- | --- |
| `x86_64-unknown-linux-musl` | ✓ |  |  | 64-bit Linux with MUSL |
| `arm-linux-androideabi` | ✓ |  |  | ARM Android |
| `arm-unknown-linux-gnueabi` | ✓ | ✓ |  | ARM Linux (2.6.18+) |
| `arm-unknown-linux-gnueabihf` | ✓ | ✓ |  | ARM Linux (2.6.18+) |
| `aarch64-unknown-linux-gnu` | ✓ |  |  | ARM64 Linux (2.6.18+) |
| `mips-unknown-linux-gnu` | ✓ |  |  | MIPS Linux (2.6.18+) |
| `mipsel-unknown-linux-gnu` | ✓ |  |  | MIPS (LE) Linux (2.6.18+) |
```

## prints {"mode":"copy"}: code

```
|  Target                       | std |rustc|cargo| notes                      |
|-------------------------------|-----|-----|-----|----------------------------|
| `x86_64-unknown-linux-musl`   |  ✓  |     |     | 64-bit Linux with MUSL     |
| `arm-linux-androideabi`       |  ✓  |     |     | ARM Android                |
| `arm-unknown-linux-gnueabi`   |  ✓  |  ✓  |     | ARM Linux (2.6.18+)        |
| `arm-unknown-linux-gnueabihf` |  ✓  |  ✓  |     | ARM Linux (2.6.18+)        |
| `aarch64-unknown-linux-gnu`   |  ✓  |     |     | ARM64 Linux (2.6.18+)      |
| `mips-unknown-linux-gnu`      |  ✓  |     |     | MIPS Linux (2.6.18+)       |
| `mipsel-unknown-linux-gnu`    |  ✓  |     |     | MIPS (LE) Linux (2.6.18+)  |

```
