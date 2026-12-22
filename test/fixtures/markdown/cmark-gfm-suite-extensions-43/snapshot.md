## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,127] enter:chunk-text[8,126] enter:data[8,10] exit:data[8,10] enter:emphasis[10,15] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:attention-sequence[14,15] exit:attention-sequence[14,15] exit:emphasis[10,15] enter:data[15,95] exit:data[15,95] enter:emphasis[95,119] enter:attention-sequence[95,96] exit:attention-sequence[95,96] enter:chunk-text[96,118] enter:strong[96,118] enter:attention-sequence[96,98] exit:attention-sequence[96,98] enter:chunk-text[98,116] enter:data[98,116] exit:data[98,116] exit:chunk-text[98,116] enter:attention-sequence[116,118] exit:attention-sequence[116,118] exit:strong[96,118] exit:chunk-text[96,118] enter:attention-sequence[118,119] exit:attention-sequence[118,119] exit:emphasis[95,119] enter:data[119,126] exit:data[119,126] exit:chunk-text[8,126] exit:paragraph[8,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,132] enter:chunk-text[128,131] enter:data[128,131] exit:data[128,131] exit:chunk-text[128,131] exit:paragraph[128,132] end=132
```

## parses: tree

```
Root[0,132]
  children[0]: Paragraph[0,7]
    children: Text[0,6] value="Hello!"
  children[1]: Paragraph[8,127]
    children[0]: Text[8,10] value="| "
    children[1]: Emphasis[10,15] underscore
      children: Text[11,14] value="abc"
    children[2]: Text[15,22] value=" | セン |"
    children[3]: Text[22,23] value="\n"
    children[4]: Text[23,39] value="| ----- | ---- |"
    children[5]: Text[39,40] value="\n"
    children[6]: Text[40,88] value="| 1. Block elements inside cells don't work. | |"
    children[7]: Text[88,89] value="\n"
    children[8]: Text[89,95] value="| But "
    children[9]: Emphasis[95,119] underscore
      children: Strong[96,118]
        children: Text[98,116] value="inline elements do"
    children[10]: Text[119,126] value=". | x |"
  children[2]: Paragraph[128,132]
    children: Text[128,131] value="Hi!"
```

## prints {"mode":"beautify"}: code

```
Hello!

| _abc_ | セン |
| ----- | ---- |
| 1. Block elements inside cells don't work. | |
| But _**inline elements do**_. | x |

Hi!
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
Hello!

| _abc_ | セン |
| --- | --- |
| 1. Block elements inside cells don't work. |  |
| But _**inline elements do**_. | x |

Hi!
```

## prints {"mode":"copy"}: code

```
Hello!

| _abc_ | セン |
| ----- | ---- |
| 1. Block elements inside cells don't work. | |
| But _**inline elements do**_. | x |

Hi!

```
