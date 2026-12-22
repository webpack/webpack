## tokenizes: tokens

```
enter:list-unordered[0,49] enter:list-item[0,11] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,10] enter:data[2,10] exit:data[2,10] exit:chunk-text[2,10] exit:list-item[0,11] enter:list-item[11,49] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,22] enter:data[13,22] exit:data[13,22] exit:chunk-text[13,22] enter:chunk-text[23,38] enter:data[23,38] exit:data[23,38] exit:chunk-text[23,38] enter:chunk-text[39,48] enter:html-text[39,48] exit:html-text[39,48] exit:chunk-text[39,48] exit:list-item[11,49] exit:list-unordered[0,49] end=49
```

## parses: tree

```
Root[0,49]
  children: List[0,49]
    children[0]: ListItem[0,11]
      children: Html[2,11] value="<script>\n"
    children[1]: ListItem[11,49]
      children: Paragraph[13,49]
        children[0]: Text[13,22] value="some text"
        children[1]: Text[22,23] value="\n"
        children[2]: Text[23,38] value="some other text"
        children[3]: Text[38,39] value="\n"
        children[4]: Html[39,48] value="</script>"
```

## prints {"mode":"beautify"}: code

```
- <script>
- some text
  some other text
</script>

```

## prints {"mode":"copy"}: code

```
- <script>
- some text
some other text
</script>

```
