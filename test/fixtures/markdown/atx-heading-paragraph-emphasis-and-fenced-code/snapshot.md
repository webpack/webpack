## tokenizes: tokens

```
enter:atx-heading[0,8] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,7] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:atx-heading-text[2,7] exit:atx-heading[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,56] enter:chunk-text[9,55] enter:data[9,24] exit:data[9,24] enter:emphasis[24,28] enter:attention-sequence[24,25] exit:attention-sequence[24,25] enter:chunk-text[25,27] enter:data[25,27] exit:data[25,27] exit:chunk-text[25,27] enter:attention-sequence[27,28] exit:attention-sequence[27,28] exit:emphasis[24,28] enter:data[28,33] exit:data[28,33] enter:strong[33,43] enter:attention-sequence[33,35] exit:attention-sequence[33,35] enter:chunk-text[35,41] enter:data[35,41] exit:data[35,41] exit:chunk-text[35,41] enter:attention-sequence[41,43] exit:attention-sequence[41,43] exit:strong[33,43] enter:data[43,48] exit:data[43,48] enter:code-text[48,54] enter:code-text-sequence[48,49] exit:code-text-sequence[48,49] enter:code-text-data[49,53] exit:code-text-data[49,53] enter:code-text-sequence[53,54] exit:code-text-sequence[53,54] exit:code-text[48,54] enter:data[54,55] exit:data[54,55] exit:chunk-text[9,55] exit:paragraph[9,56] enter:line-ending-blank[56,57] exit:line-ending-blank[56,57] enter:code-fenced[57,80] enter:code-fenced-fence[57,63] enter:code-fenced-fence-sequence[57,60] exit:code-fenced-fence-sequence[57,60] enter:code-fenced-fence-info[60,62] exit:code-fenced-fence-info[60,62] exit:code-fenced-fence[57,63] enter:code-fenced-value[63,76] exit:code-fenced-value[63,76] enter:code-fenced-fence[76,80] enter:code-fenced-fence-sequence[76,79] exit:code-fenced-fence-sequence[76,79] exit:code-fenced-fence[76,80] exit:code-fenced[57,80] end=80
```

## parses: tree

```
Root[0,80]
  children[0]: Heading[0,8] value=1
    children: Text[2,7] value="Hello"
  children[1]: Paragraph[9,56]
    children[0]: Text[9,24] value="Paragraph with "
    children[1]: Emphasis[24,28]
      children: Text[25,27] value="em"
    children[2]: Text[28,33] value=" and "
    children[3]: Strong[33,43]
      children: Text[35,41] value="strong"
    children[4]: Text[43,48] value=" and "
    children[5]: InlineCode[48,54] value="code"
    children[6]: Text[54,55] value="."
  children[2]: Code[57,80] name="js" value="const x = 1;\n" lang[60,62]
```

## prints {"mode":"minify"}: code

````
# Hello

Paragraph with *em* and **strong** and `code`.

```js
const x = 1;
```
````

## prints {"mode":"beautify"}: code

````
# Hello

Paragraph with *em* and **strong** and `code`.

```js
const x = 1;
```
````
