## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:emphasis[0,17] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,16] enter:data[1,6] exit:data[1,6] enter:character-escape[6,8] exit:character-escape[6,8] enter:code-text[8,11] enter:code-text-sequence[8,9] exit:code-text-sequence[8,9] enter:code-text-data[9,10] exit:code-text-data[9,10] enter:code-text-sequence[10,11] exit:code-text-sequence[10,11] exit:code-text[8,11] enter:data[11,16] exit:data[11,16] exit:chunk-text[1,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[0,17] exit:chunk-text[0,17] exit:paragraph[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Paragraph[0,18]
    children: Emphasis[0,17]
      children[0]: Text[1,6] value="lead "
      children[1]: Text[6,8] value="`"
      children[2]: InlineCode[8,11] value="x"
      children[3]: Text[11,16] value=" tail"
```

## prints {"mode":"beautify"}: code

```
*lead \``x` tail*
```

## prints {"mode":"copy"}: code

```
*lead \``x` tail*

```
