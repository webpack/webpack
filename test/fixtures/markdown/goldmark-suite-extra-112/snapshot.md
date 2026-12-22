## tokenizes: tokens

```
enter:list-ordered[0,72] enter:list-item[0,51] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,14] enter:data[3,14] exit:data[3,14] exit:chunk-text[3,14] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] enter:chunk-text[33,36] enter:data[33,36] exit:data[33,36] exit:chunk-text[33,36] enter:chunk-text[40,43] enter:data[40,43] exit:data[40,43] exit:chunk-text[40,43] enter:chunk-text[47,50] enter:data[47,50] exit:data[47,50] exit:chunk-text[47,50] exit:list-item[0,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:list-item[52,72] enter:list-item-prefix[52,54] enter:list-item-value[52,53] exit:list-item-value[52,53] enter:list-item-marker[53,54] exit:list-item-marker[53,54] exit:list-item-prefix[52,54] enter:chunk-text[55,71] enter:data[55,71] exit:data[55,71] exit:chunk-text[55,71] exit:list-item[52,72] exit:list-ordered[0,72] end=72
```

## parses: tree

```
Root[0,72]
  children: List[0,72] value=1 ordered spread
    children[0]: ListItem[0,51] spread
      children[0]: Paragraph[3,15]
        children: Text[3,14] value="First step."
      children[1]: Code[19,51] value="aaa\n---\nbbb\n"
    children[1]: ListItem[52,72]
      children: Paragraph[55,72]
        children: Text[55,71] value="few other steps."
```

## prints {"mode":"beautify"}: code

````
1. First step.
   
   ```
   aaa
   ---
   bbb
   ```

2. few other steps.
````

## prints {"mode":"copy"}: code

```
1. First step.

   ~~~
   aaa
   ---
   bbb
   ~~~

2. few other steps.

```
