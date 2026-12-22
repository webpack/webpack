## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:emphasis[0,19] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,18] enter:data[1,3] exit:data[1,3] enter:autolink[3,15] enter:autolink-protocol[4,14] exit:autolink-protocol[4,14] exit:autolink[3,15] enter:data[15,18] exit:data[15,18] exit:chunk-text[1,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[0,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children: Emphasis[0,19]
      children[0]: Text[1,3] value="a "
      children[1]: Link[3,15] autolink url[4,14]
        children: Text[4,14] value="http://a*\\"
      children[2]: Text[15,18] value=" <b"
```

## prints {"mode":"beautify"}: code

```
*a <http://a*\> <b*
```

## prints {"mode":"copy"}: code

```
*a <http://a*\> <b*

```
