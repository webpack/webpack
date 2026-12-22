## tokenizes: tokens

```
enter:paragraph[0,43] enter:chunk-text[0,42] enter:data[0,4] exit:data[0,4] enter:link[4,29] enter:label-link[4,8] enter:label-marker[4,5] exit:label-marker[4,5] enter:label-text[5,7] enter:chunk-text[5,7] enter:data[5,7] exit:data[5,7] exit:chunk-text[5,7] exit:label-text[5,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[4,8] enter:resource[8,29] enter:resource-destination[9,28] exit:resource-destination[9,28] exit:resource[8,29] exit:link[4,29] enter:data[29,42] exit:data[29,42] exit:chunk-text[0,42] exit:paragraph[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,63] enter:chunk-text[44,62] enter:data[44,62] exit:data[44,62] exit:chunk-text[44,62] exit:paragraph[44,63] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:paragraph[64,102] enter:chunk-text[64,101] enter:data[64,77] exit:data[64,77] enter:code-text[77,90] enter:code-text-sequence[77,78] exit:code-text-sequence[77,78] enter:code-text-data[78,89] exit:code-text-data[78,89] enter:code-text-sequence[89,90] exit:code-text-sequence[89,90] exit:code-text[77,90] enter:data[90,101] exit:data[90,101] exit:chunk-text[64,101] exit:paragraph[64,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:paragraph[103,121] enter:chunk-text[103,120] enter:data[103,120] exit:data[103,120] exit:chunk-text[103,120] exit:paragraph[103,121] enter:line-ending-blank[121,122] exit:line-ending-blank[121,122] enter:paragraph[122,131] enter:chunk-text[122,130] enter:data[122,130] exit:data[122,130] exit:chunk-text[122,130] exit:paragraph[122,131] enter:line-ending-blank[131,132] exit:line-ending-blank[131,132] enter:paragraph[132,141] enter:chunk-text[132,140] enter:data[132,140] exit:data[132,140] exit:chunk-text[132,140] exit:paragraph[132,141] end=141
```

## parses: tree

```
Root[0,141]
  children[0]: Paragraph[0,43]
    children[0]: Text[0,4] value="**이 "
    children[1]: Link[4,29] url[9,28]
      children: Text[5,7] value="링크"
    children[2]: Text[29,42] value="**만을 강조하고 싶다."
  children[1]: Paragraph[44,63]
    children: Text[44,62] value="**스크립트(script)**라고"
  children[2]: Paragraph[64,102]
    children[0]: Text[64,77] value="패키지를 발행하려면 **"
    children[1]: InlineCode[77,90] value="npm publish"
    children[2]: Text[90,101] value="**를 실행하십시오."
  children[3]: Paragraph[103,121]
    children: Text[103,120] value="**안녕(hello)**하세요."
  children[4]: Paragraph[122,131]
    children: Text[122,130] value="ᅡ**(a)**"
  children[5]: Paragraph[132,141]
    children: Text[132,140] value="**(k)**ᄏ"
```

## prints {"mode":"beautify"}: code

```
**이 [링크](https://example.kr/)**만을 강조하고 싶다.

**스크립트(script)**라고

패키지를 발행하려면 **`npm publish`**를 실행하십시오.

**안녕(hello)**하세요.

ᅡ**(a)**

**(k)**ᄏ
```

## prints {"mode":"copy"}: code

```
**이 [링크](https://example.kr/)**만을 강조하고 싶다.

**스크립트(script)**라고

패키지를 발행하려면 **`npm publish`**를 실행하십시오.

**안녕(hello)**하세요.

ᅡ**(a)**

**(k)**ᄏ

```
