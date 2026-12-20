## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:paragraph[2,95] enter:chunk-text[2,94] enter:data[2,81] exit:data[2,81] enter:emphasis[81,94] enter:attention-sequence[81,82] exit:attention-sequence[81,82] enter:chunk-text[82,93] enter:data[82,93] exit:data[82,93] exit:chunk-text[82,93] enter:attention-sequence[93,94] exit:attention-sequence[93,94] exit:emphasis[81,94] exit:chunk-text[2,94] exit:paragraph[2,95] end=95
```

## parses: tree

```
Root[0,95]
  children: Paragraph[2,95]
    children[0]: Text[2,81] value="This brace {% doesn't   close  so these words    should not be   considered as "
    children[1]: Emphasis[81,94]
      children: Text[82,93] value="liquid node"
```

## prints {"mode":"beautify"}: code

```
This brace {% doesn't   close  so these words    should not be   considered as *liquid node*
```

## prints {"mode":"copy"}: code

```


This brace {% doesn't   close  so these words    should not be   considered as *liquid node*

```
