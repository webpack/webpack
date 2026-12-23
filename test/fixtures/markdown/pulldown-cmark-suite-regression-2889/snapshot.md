## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,3] exit:data[0,3] enter:link[3,17] enter:label-link[3,6] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,5] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] exit:label-text[4,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[3,6] enter:resource[6,17] enter:resource-destination[7,16] exit:resource-destination[7,16] exit:resource[6,17] exit:link[3,17] enter:data[17,18] exit:data[17,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,41] enter:chunk-text[20,40] enter:data[20,24] exit:data[20,24] enter:link[24,38] enter:label-link[24,27] enter:label-marker[24,25] exit:label-marker[24,25] enter:label-text[25,26] enter:chunk-text[25,26] enter:data[25,26] exit:data[25,26] exit:chunk-text[25,26] exit:label-text[25,26] enter:label-marker[26,27] exit:label-marker[26,27] exit:label-link[24,27] enter:resource[27,38] enter:resource-destination[28,37] exit:resource-destination[28,37] exit:resource[27,38] exit:link[24,38] enter:data[38,40] exit:data[38,40] exit:chunk-text[20,40] exit:paragraph[20,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,69] enter:chunk-text[42,68] enter:data[42,49] exit:data[42,49] enter:link[49,63] enter:label-link[49,52] enter:label-marker[49,50] exit:label-marker[49,50] enter:label-text[50,51] enter:chunk-text[50,51] enter:data[50,51] exit:data[50,51] exit:chunk-text[50,51] exit:label-text[50,51] enter:label-marker[51,52] exit:label-marker[51,52] exit:label-link[49,52] enter:resource[52,63] enter:resource-destination[53,62] exit:resource-destination[53,62] exit:resource[52,63] exit:link[49,63] enter:data[63,68] exit:data[63,68] exit:chunk-text[42,68] exit:paragraph[42,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:paragraph[70,97] enter:chunk-text[70,96] enter:data[70,77] exit:data[70,77] enter:link[77,91] enter:label-link[77,80] enter:label-marker[77,78] exit:label-marker[77,78] enter:label-text[78,79] enter:chunk-text[78,79] enter:data[78,79] exit:data[78,79] exit:chunk-text[78,79] exit:label-text[78,79] enter:label-marker[79,80] exit:label-marker[79,80] exit:label-link[77,80] enter:resource[80,91] enter:resource-destination[81,90] exit:resource-destination[81,90] exit:resource[80,91] exit:link[77,91] enter:data[91,96] exit:data[91,96] exit:chunk-text[70,96] exit:paragraph[70,97] end=97
```

## parses: tree

```
Root[0,97]
  children[0]: Paragraph[0,19]
    children[0]: Text[0,3] value="a ~"
    children[1]: Link[3,17] url[7,16]
      children: Text[4,5] value="x"
    children[2]: Text[17,18] value="~"
  children[1]: Paragraph[20,41]
    children[0]: Text[20,24] value="b ~~"
    children[1]: Link[24,38] url[28,37]
      children: Text[25,26] value="x"
    children[2]: Text[38,40] value="~~"
  children[2]: Paragraph[42,69]
    children[0]: Text[42,49] value="c ~x ~~"
    children[1]: Link[49,63] url[53,62]
      children: Text[50,51] value="x"
    children[2]: Text[63,68] value="~~ x~"
  children[3]: Paragraph[70,97]
    children[0]: Text[70,77] value="d ~~x ~"
    children[1]: Link[77,91] url[81,90]
      children: Text[78,79] value="x"
    children[2]: Text[91,96] value="~ x~~"
```

## prints {"mode":"beautify"}: code

```
a ~[x](https://x)~

b ~~[x](https://x)~~

c ~x ~~[x](https://x)~~ x~

d ~~x ~[x](https://x)~ x~~
```

## prints {"mode":"copy"}: code

```
a ~[x](https://x)~

b ~~[x](https://x)~~

c ~x ~~[x](https://x)~~ x~

d ~~x ~[x](https://x)~ x~~

```
