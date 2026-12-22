## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:data[0,26] exit:data[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,50] enter:chunk-text[28,49] enter:autolink[28,49] enter:autolink-protocol[29,48] exit:autolink-protocol[29,48] exit:autolink[28,49] exit:chunk-text[28,49] exit:paragraph[28,50] end=50
```

## parses: tree

```
Root[0,50]
  children[0]: Paragraph[0,27]
    children[0]: Text[0,11] value="<javascript"
    children[1]: Text[11,17] value=":"
    children[2]: Text[17,26] value="alert(1)>"
  children[1]: Paragraph[28,50]
    children: Link[28,49] autolink url[29,48]
      children: Text[29,48] value="javascript:alert(1)"
```

## prints {"mode":"beautify"}: code

```
<javascript&#x3A;alert(1)>

<javascript:alert(1)>
```

## prints {"mode":"copy"}: code

```
<javascript&#x3A;alert(1)>

<javascript:alert(1)>

```
