## tokenizes: tokens

```
enter:list-ordered[0,22] enter:list-item[0,22] enter:list-item-prefix[0,4] enter:list-item-value[0,3] exit:list-item-value[0,3] enter:list-item-marker[3,4] exit:list-item-marker[3,4] exit:list-item-prefix[0,4] enter:chunk-text[5,6] enter:data[5,6] exit:data[5,6] exit:chunk-text[5,6] enter:chunk-text[7,13] enter:html-text[7,13] exit:html-text[7,13] exit:chunk-text[7,13] enter:chunk-text[14,21] enter:html-text[14,21] exit:html-text[14,21] exit:chunk-text[14,21] exit:list-item[0,22] exit:list-ordered[0,22] enter:code-fenced[22,78] enter:code-fenced-fence[22,28] enter:code-fenced-fence-sequence[24,27] exit:code-fenced-fence-sequence[24,27] exit:code-fenced-fence[22,28] enter:code-fenced-value[28,78] exit:code-fenced-value[28,78] exit:code-fenced[22,78] error[22,78]:unclosed-code-fence end=78
```

## parses: tree

````
Root[0,78]
  children[0]: List[0,22] value=123 ordered
    children: ListItem[0,22]
      children: Paragraph[5,22]
        children[0]: Text[5,6] value="a"
        children[1]: Text[6,7] value="\n"
        children[2]: Html[7,13] value="<span>"
        children[3]: Text[13,14] value="\n"
        children[4]: Html[14,21] value="</span>"
  children[1]: Code[22,78] value="code\n   ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

`````
123. a
     <span>
</span>

````
code
   ```
*after* [link](/url) <b>after</b>
````

`````

## prints {"mode":"beautify","visit":{"types":["List"],"exit":false,"at":[{"type":"List","do":"setValue","args":[17]}]}}: code

`````
17.  a
     <span>
</span>

````
code
   ```
*after* [link](/url) <b>after</b>
````

`````

## prints {"mode":"beautify","visit":{"types":["List"],"exit":false,"at":[{"type":"List","do":"setValue","args":[17]}]}}: visits

```
List[0,22] !setValue
```

## prints {"mode":"minify","visit":{"types":["List"],"exit":false,"at":[{"type":"List","do":"setValue","args":[17]}]}}: code

`````
17.  a
     <span>
</span>

````
code
   ```
*after* [link](/url) <b>after</b>
````

`````

## prints {"mode":"minify","visit":{"types":["List"],"exit":false,"at":[{"type":"List","do":"setValue","args":[17]}]}}: visits

```
List[0,22] !setValue
```

## prints {"mode":"copy"}: code

````
123. a
<span>
</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
