## tokenizes: tokens

```
enter:paragraph[0,196] enter:chunk-text[0,195] enter:emphasis[0,195] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,194] enter:data[1,194] exit:data[1,194] exit:chunk-text[1,194] enter:attention-sequence[194,195] exit:attention-sequence[194,195] exit:emphasis[0,195] exit:chunk-text[0,195] exit:paragraph[0,196] end=196
```

## parses: tree

```
Root[0,196]
  children: Paragraph[0,196]
    children: Emphasis[0,195]
      children: Text[1,194] value="<a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a x"
```

## prints {"mode":"beautify"}: code

```
*<a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a x*
```

## prints {"mode":"copy"}: code

```
*<a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a <a x*

```
