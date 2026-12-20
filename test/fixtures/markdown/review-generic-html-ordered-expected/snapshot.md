## tokenizes: tokens

```
enter:list-ordered[0,21] enter:list-item[0,21] enter:list-item-prefix[0,3] enter:list-item-value[0,2] exit:list-item-value[0,2] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[0,3] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:chunk-text[6,12] enter:html-text[6,12] exit:html-text[6,12] exit:chunk-text[6,12] enter:chunk-text[13,20] enter:html-text[13,20] exit:html-text[13,20] exit:chunk-text[13,20] exit:list-item[0,21] exit:list-ordered[0,21] enter:code-fenced[21,77] enter:code-fenced-fence[21,27] enter:code-fenced-fence-sequence[23,26] exit:code-fenced-fence-sequence[23,26] exit:code-fenced-fence[21,27] enter:code-fenced-value[27,77] exit:code-fenced-value[27,77] exit:code-fenced[21,77] error[21,77]:unclosed-code-fence end=77
```

## parses: tree

````
Root[0,77]
  children[0]: List[0,21] value=17 ordered
    children: ListItem[0,21]
      children: Paragraph[4,21]
        children[0]: Text[4,5] value="a"
        children[1]: Text[5,6] value="\n"
        children[2]: Html[6,12] value="<span>"
        children[3]: Text[12,13] value="\n"
        children[4]: Html[13,20] value="</span>"
  children[1]: Code[21,77] value="code\n   ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

`````
17. a
    <span>
</span>

````
code
   ```
*after* [link](/url) <b>after</b>
````

`````

## prints {"mode":"copy"}: code

````
17. a
<span>
</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
