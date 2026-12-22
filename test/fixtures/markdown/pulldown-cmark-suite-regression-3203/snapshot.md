## tokenizes: tokens

```
enter:code-fenced[0,14] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,9] exit:code-fenced-value[4,9] enter:code-fenced-fence[9,14] enter:code-fenced-fence-sequence[9,13] exit:code-fenced-fence-sequence[9,13] exit:code-fenced-fence[9,14] exit:code-fenced[0,14] enter:paragraph[14,23] enter:chunk-text[14,22] enter:html-text[14,17] exit:html-text[14,17] enter:data[17,18] exit:data[17,18] enter:html-text[18,22] exit:html-text[18,22] exit:chunk-text[14,22] exit:paragraph[14,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Code[0,14] value="code\n"
  children[1]: Paragraph[14,23]
    children[0]: Html[14,17] value="<b>"
    children[1]: Text[17,18] value="x"
    children[2]: Html[18,22] value="</b>"
```

## prints {"mode":"beautify"}: code

````
```
code
```

<b>x</b>

````

## prints {"mode":"copy"}: code

```
~~~
code
~~~	
<b>x</b>

```
