## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:data[0,11] exit:data[0,11] enter:data[11,17] exit:data[11,17] enter:character-escape[17,19] exit:character-escape[17,19] enter:data[19,36] exit:data[19,36] exit:chunk-text[0,36] exit:paragraph[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,76] enter:chunk-text[38,75] enter:data[38,49] exit:data[38,49] enter:data[49,55] exit:data[49,55] enter:character-escape[55,57] exit:character-escape[55,57] enter:data[57,75] exit:data[57,75] exit:chunk-text[38,75] exit:paragraph[38,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:paragraph[77,116] enter:chunk-text[77,115] enter:data[77,88] exit:data[77,88] enter:data[88,94] exit:data[88,94] enter:character-escape[94,96] exit:character-escape[94,96] enter:character-escape[96,98] exit:character-escape[96,98] enter:data[98,115] exit:data[98,115] exit:chunk-text[77,115] exit:paragraph[77,116] enter:line-ending-blank[116,117] exit:line-ending-blank[116,117] enter:paragraph[117,156] enter:chunk-text[117,155] enter:data[117,123] exit:data[117,123] enter:character-escape[123,125] exit:character-escape[123,125] enter:data[125,155] exit:data[125,155] exit:chunk-text[117,155] exit:paragraph[117,156] enter:line-ending-blank[156,157] exit:line-ending-blank[156,157] enter:paragraph[157,191] enter:chunk-text[157,190] enter:data[157,163] exit:data[157,163] enter:character-escape[163,165] exit:character-escape[163,165] enter:data[165,190] exit:data[165,190] exit:chunk-text[157,190] exit:paragraph[157,191] end=191
```

## parses: tree

```
Root[0,191]
  children[0]: Paragraph[0,37]
    children[0]: Text[0,11] value="| Single | "
    children[1]: LinkReference[11,26] name="first\\|second" value="first\\|second"
      children[0]: Text[12,17] value="first"
      children[1]: Text[17,19] value="|"
      children[2]: Text[19,25] value="second"
    children[2]: Text[26,28] value=" |"
    children[3]: Text[28,29] value="\n"
    children[4]: Text[29,36] value="|--|--|"
  children[1]: Paragraph[38,76]
    children[0]: Text[38,49] value="| Double | "
    children[1]: LinkReference[49,65] name="first\\\\|second" value="first\\\\|second"
      children[0]: Text[50,55] value="first"
      children[1]: Text[55,57] value="\\"
      children[2]: Text[57,64] value="|second"
    children[2]: Text[65,67] value=" |"
    children[3]: Text[67,68] value="\n"
    children[4]: Text[68,75] value="|--|--|"
  children[2]: Paragraph[77,116]
    children[0]: Text[77,94] value="| Triple | [first"
    children[1]: Text[94,96] value="\\"
    children[2]: Text[96,98] value="|"
    children[3]: Text[98,107] value="second] |"
    children[4]: Text[107,108] value="\n"
    children[5]: Text[108,115] value="|--|--|"
  children[3]: Definition[117,156] name="first\\|second" value="first\\|second" url[134,155]
  children[4]: Definition[157,191] name="first\\\\|second" value="first\\\\|second" url[175,190]
```

## prints {"mode":"beautify"}: code

```
| Single | [first\|second] |
|--|--|

| Double | [first\\|second] |
|--|--|

| Triple | [first\\\|second] |
|--|--|

[first\|second]: https://rust-lang.org

[first\\|second]: https://docs.rs
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Single | [first\|second] |
| --- | --- |

| Double | [first\\|second] |
    |--|--|

| Triple | [first\\\|second] |
| --- | --- |

[first\|second]: https://rust-lang.org

[first\\|second]: https://docs.rs
```

## prints {"mode":"copy"}: code

```
| Single | [first\|second] |
|--|--|

| Double | [first\\|second] |
|--|--|

| Triple | [first\\\|second] |
|--|--|

[first\|second]: https://rust-lang.org

[first\\|second]: https://docs.rs

```
