## tokenizes: tokens

```
enter:list-unordered[0,41] enter:list-item[0,41] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,10] enter:html-text[4,10] exit:html-text[4,10] exit:chunk-text[4,10] enter:chunk-text[11,18] enter:html-text[11,18] exit:html-text[11,18] exit:chunk-text[11,18] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:chunk-text[27,31] enter:data[27,31] exit:data[27,31] exit:chunk-text[27,31] enter:chunk-text[34,40] enter:data[34,40] exit:data[34,40] exit:chunk-text[34,40] exit:list-item[0,41] exit:list-unordered[0,41] enter:paragraph[41,75] enter:chunk-text[41,74] enter:emphasis[41,48] enter:attention-sequence[41,42] exit:attention-sequence[41,42] enter:chunk-text[42,47] enter:data[42,47] exit:data[42,47] exit:chunk-text[42,47] enter:attention-sequence[47,48] exit:attention-sequence[47,48] exit:emphasis[41,48] enter:data[48,49] exit:data[48,49] enter:link[49,61] enter:label-link[49,55] enter:label-marker[49,50] exit:label-marker[49,50] enter:label-text[50,54] enter:chunk-text[50,54] enter:data[50,54] exit:data[50,54] exit:chunk-text[50,54] exit:label-text[50,54] enter:label-marker[54,55] exit:label-marker[54,55] exit:label-link[49,55] enter:resource[55,61] enter:resource-destination[56,60] exit:resource-destination[56,60] exit:resource[55,61] exit:link[49,61] enter:data[61,62] exit:data[61,62] enter:html-text[62,65] exit:html-text[62,65] enter:data[65,70] exit:data[65,70] enter:html-text[70,74] exit:html-text[70,74] exit:chunk-text[41,74] exit:paragraph[41,75] end=75
```

## parses: tree

```
Root[0,75]
  children[0]: List[0,41]
    children: ListItem[0,41]
      children[0]: Paragraph[2,19]
        children[0]: Text[2,3] value="a"
        children[1]: Text[3,4] value="\n"
        children[2]: Html[4,10] value="<span>"
        children[3]: Text[10,11] value="\n"
        children[4]: Html[11,18] value="</span>"
      children[1]: Code[21,41] value="code\n"
  children[1]: Paragraph[41,75]
    children[0]: Emphasis[41,48]
      children: Text[42,47] value="after"
    children[1]: Text[48,49] value=" "
    children[2]: Link[49,61] url[56,60]
      children: Text[50,54] value="link"
    children[3]: Text[61,62] value=" "
    children[4]: Html[62,65] value="<b>"
    children[5]: Text[65,70] value="after"
    children[6]: Html[70,74] value="</b>"
```

## prints {"mode":"beautify"}: code

````
- a
  <span>
  </span>
  ```
  code
  ```

*after* [link](/url) <b>after</b>

````

## prints {"mode":"beautify","visit":{"types":["Paragraph"],"exit":false,"at":[{"type":"Paragraph","nth":0,"do":"replaceWith","args":["changed"]}]}}: code

````
- changed
  ```
  code
  ```

*after* [link](/url) <b>after</b>

````

## prints {"mode":"beautify","visit":{"types":["Paragraph"],"exit":false,"at":[{"type":"Paragraph","nth":0,"do":"replaceWith","args":["changed"]}]}}: visits

```
Paragraph[2,19] !replaceWith
Paragraph[76,83]
Paragraph[41,75]
```

## prints {"mode":"minify","visit":{"types":["Paragraph"],"exit":false,"at":[{"type":"Paragraph","nth":0,"do":"replaceWith","args":["changed"]}]}}: code

````
- changed
  ```
  code
  ```

*after* [link](/url) <b>after</b>

````

## prints {"mode":"minify","visit":{"types":["Paragraph"],"exit":false,"at":[{"type":"Paragraph","nth":0,"do":"replaceWith","args":["changed"]}]}}: visits

```
Paragraph[2,19] !replaceWith
Paragraph[76,83]
Paragraph[41,75]
```

## prints {"mode":"copy"}: code

````
- a
<span>
</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
