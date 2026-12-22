## tokenizes: tokens

```
enter:paragraph[0,43] enter:chunk-text[0,42] enter:data[0,11] exit:data[0,11] enter:link[11,32] enter:label-link[11,17] enter:label-marker[11,12] exit:label-marker[11,12] enter:label-text[12,16] enter:chunk-text[12,16] enter:data[12,16] exit:data[12,16] exit:chunk-text[12,16] exit:label-text[12,16] enter:label-marker[16,17] exit:label-marker[16,17] exit:label-link[11,17] enter:resource[17,32] enter:resource-destination[18,31] exit:resource-destination[18,31] exit:resource[17,32] exit:link[11,32] enter:data[32,42] exit:data[32,42] exit:chunk-text[0,42] exit:paragraph[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,88] enter:chunk-text[44,87] enter:data[44,55] exit:data[44,55] enter:link[55,77] enter:label-link[55,61] enter:label-marker[55,56] exit:label-marker[55,56] enter:label-text[56,60] enter:chunk-text[56,60] enter:data[56,60] exit:data[56,60] exit:chunk-text[56,60] exit:label-text[56,60] enter:label-marker[60,61] exit:label-marker[60,61] exit:label-link[55,61] enter:resource[61,77] enter:resource-destination[62,76] exit:resource-destination[62,76] exit:resource[61,77] exit:link[55,77] enter:data[77,87] exit:data[77,87] exit:chunk-text[44,87] exit:paragraph[44,88] enter:line-ending-blank[88,89] exit:line-ending-blank[88,89] enter:paragraph[89,134] enter:chunk-text[89,133] enter:data[89,100] exit:data[89,100] enter:link[100,123] enter:label-link[100,106] enter:label-marker[100,101] exit:label-marker[100,101] enter:label-text[101,105] enter:chunk-text[101,105] enter:data[101,105] exit:data[101,105] exit:chunk-text[101,105] exit:label-text[101,105] enter:label-marker[105,106] exit:label-marker[105,106] exit:label-link[100,106] enter:resource[106,123] enter:resource-destination[107,122] exit:resource-destination[107,122] exit:resource[106,123] exit:link[100,123] enter:data[123,133] exit:data[123,133] exit:chunk-text[89,133] exit:paragraph[89,134] end=134
```

## parses: tree

```
Root[0,134]
  children[0]: Paragraph[0,43]
    children[0]: Text[0,11] value="| Single | "
    children[1]: Link[11,32] url[18,31]
      children: Text[12,16] value="test"
    children[2]: Text[32,34] value=" |"
    children[3]: Text[34,35] value="\n"
    children[4]: Text[35,42] value="|--|--|"
  children[1]: Paragraph[44,88]
    children[0]: Text[44,55] value="| Double | "
    children[1]: Link[55,77] url[62,76]
      children: Text[56,60] value="test"
    children[2]: Text[77,79] value=" |"
    children[3]: Text[79,80] value="\n"
    children[4]: Text[80,87] value="|--|--|"
  children[2]: Paragraph[89,134]
    children[0]: Text[89,100] value="| Triple | "
    children[1]: Link[100,123] url[107,122]
      children: Text[101,105] value="test"
    children[2]: Text[123,125] value=" |"
    children[3]: Text[125,126] value="\n"
    children[4]: Text[126,133] value="|--|--|"
```

## prints {"mode":"beautify"}: code

```
| Single | [test](first|second) |
|--|--|

| Double | [test](first\\|second) |
|--|--|

| Triple | [test](first\\|second) |
|--|--|
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Single | [test](first\|second) |
| --- | --- |

| Double | [test](first\\|second) |
    |--|--|

| Triple | [test](first\\\|second) |
| --- | --- |
```

## prints {"mode":"copy"}: code

```
| Single | [test](first\|second) |
|--|--|

| Double | [test](first\\|second) |
|--|--|

| Triple | [test](first\\\|second) |
|--|--|

```
