## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,25] enter:chunk-text[14,24] enter:data[14,19] exit:data[14,19] enter:data[19,24] exit:data[19,24] exit:chunk-text[14,24] exit:paragraph[14,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Paragraph[0,12]
    children: Text[0,11] value="Hello world"
  children[1]: Definition[14,25] name="^a" value="^a" url[19,24]
```

## prints {"mode":"beautify"}: code

```
Hello world

[^a]: [^b]:
```

## prints {"mode":"copy"}: code

```
Hello world


[^a]:[^b]:

```
