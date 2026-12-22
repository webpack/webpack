## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:link[0,21] enter:label-link[0,8] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,7] enter:chunk-text[1,7] enter:data[1,7] exit:data[1,7] exit:chunk-text[1,7] exit:label-text[1,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[0,8] enter:resource[8,21] enter:resource-destination[9,14] exit:resource-destination[9,14] enter:resource-title[16,19] exit:resource-title[16,19] exit:resource[8,21] exit:link[0,21] exit:chunk-text[0,21] exit:paragraph[0,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,32] enter:chunk-text[23,31] enter:data[23,28] exit:data[23,28] enter:data[28,31] exit:data[28,31] exit:chunk-text[23,31] exit:paragraph[23,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,50] enter:chunk-text[33,49] enter:data[33,49] exit:data[33,49] exit:chunk-text[33,49] exit:paragraph[33,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:code-fenced[51,72] enter:code-fenced-fence[51,63] enter:code-fenced-fence-sequence[51,54] exit:code-fenced-fence-sequence[51,54] enter:code-fenced-fence-info[54,62] exit:code-fenced-fence-info[54,62] exit:code-fenced-fence[51,63] enter:code-fenced-value[63,68] exit:code-fenced-value[63,68] enter:code-fenced-fence[68,72] enter:code-fenced-fence-sequence[68,71] exit:code-fenced-fence-sequence[68,71] exit:code-fenced-fence[68,72] exit:code-fenced[51,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:paragraph[73,96] enter:chunk-text[73,95] enter:link[73,95] enter:label-link[73,82] enter:label-marker[73,74] exit:label-marker[73,74] enter:label-text[74,81] enter:chunk-text[74,81] enter:data[74,81] exit:data[74,81] exit:chunk-text[74,81] exit:label-text[74,81] enter:label-marker[81,82] exit:label-marker[81,82] exit:label-link[73,82] enter:resource[82,95] enter:resource-destination[83,88] exit:resource-destination[83,88] enter:resource-title[90,93] exit:resource-title[90,93] exit:resource[82,95] exit:link[73,95] exit:chunk-text[73,95] exit:paragraph[73,96] end=96
```

## parses: tree

```
Root[0,96]
  children[0]: Paragraph[0,22]
    children: Link[0,21] url[9,14] title[16,19]
      children: Text[1,7] value="inline"
  children[1]: Paragraph[23,32]
    children: LinkReference[23,31] name="r" value="r"
      children: Text[24,27] value="ref"
  children[2]: Definition[33,50] name="r" value="r" url[38,43] title[45,48]
  children[3]: Code[51,72] name="js\\«meta" value="code\n" lang[54,62]
  children[4]: Paragraph[73,96]
    children: Link[73,95] url[83,88] title[90,93]
      children: Text[74,81] value="control"
```

## prints {"mode":"beautify"}: code

````
[inline](/x\\«y "t\\«")

[ref][r]

[r]: /r\\«s "u\\«"

```js\\«meta
code
```

[control](/x*y "t*")
````

## prints {"mode":"copy"}: code

````
[inline](/x\«y "t\«")

[ref][r]

[r]: /r\«s "u\«"

```js\«meta
code
```

[control](/x\*y "t\*")

````
