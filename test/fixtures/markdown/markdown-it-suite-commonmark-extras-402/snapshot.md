## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:emphasis[0,15] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,14] enter:autolink[1,14] enter:autolink-email[2,13] exit:autolink-email[2,13] exit:autolink[1,14] exit:chunk-text[1,14] enter:attention-sequence[14,15] exit:attention-sequence[14,15] exit:emphasis[0,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Paragraph[0,16]
    children: Emphasis[0,15]
      children: Link[1,14] autolink email url[2,13]
        children: Text[2,13] value="foo@bar.com"
```

## prints {"mode":"beautify"}: code

```
*<foo@bar.com>*
```

## prints {"mode":"copy"}: code

```
*<foo@bar.com>*

```
