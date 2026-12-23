## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,14] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] exit:paragraph[11,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: Definition[0,10] name="x" value="x" url[6,8]
  children[1]: Paragraph[11,14]
    children: LinkReference[11,14] name="x" value="x"
      children: Text[12,13] value="x"
```

## prints {"mode":"beautify"}: code

```
[x]: <\u000ba>

[x]
```
