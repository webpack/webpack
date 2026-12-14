## tokenizes: tokens

```
enter:paragraph[0,42] enter:chunk-text[0,41] enter:link[0,41] enter:label-link[0,16] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,15] enter:chunk-text[1,15] enter:character-escape[1,3] exit:character-escape[1,3] enter:character-escape[3,5] exit:character-escape[3,5] enter:character-escape[5,7] exit:character-escape[5,7] enter:data[7,8] exit:data[7,8] enter:character-escape[8,10] exit:character-escape[8,10] enter:character-escape[10,12] exit:character-escape[10,12] enter:data[12,13] exit:data[12,13] enter:character-escape[13,15] exit:character-escape[13,15] exit:chunk-text[1,15] exit:label-text[1,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[0,16] enter:resource[16,41] enter:resource-destination[17,40] exit:resource-destination[17,40] exit:resource[16,41] exit:link[0,41] exit:chunk-text[0,41] exit:paragraph[0,42] end=42
```

## parses: tree

```
Root[0,42]
  children: Paragraph[0,42]
    children: Link[0,41] url[17,40]
      children[0]: Text[1,3] value="*"
      children[1]: Text[3,5] value="*"
      children[2]: Text[5,7] value="*"
      children[3]: Text[7,8] value="a"
      children[4]: Text[8,10] value="*"
      children[5]: Text[10,12] value="*"
      children[6]: Text[12,13] value="b"
      children[7]: Text[13,15] value="*"
```

## prints {"mode":"beautify"}: code

```
[\*\*\*a\*\*b\*](https://example.com/a[b)
```

## prints {"mode":"copy"}: code

```
[\*\*\*a\*\*b\*](https://example.com/a[b)

```
