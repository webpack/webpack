## tokenizes: tokens

```
enter:paragraph[0,156] enter:chunk-text[0,155] enter:data[0,15] exit:data[0,15] enter:character-escape[15,17] exit:character-escape[15,17] enter:data[17,85] exit:data[17,85] enter:emphasis[85,95] enter:attention-sequence[85,86] exit:attention-sequence[85,86] enter:chunk-text[86,94] enter:data[86,94] exit:data[86,94] exit:chunk-text[86,94] enter:attention-sequence[94,95] exit:attention-sequence[94,95] exit:emphasis[85,95] enter:data[95,134] exit:data[95,134] enter:code-text[134,140] enter:code-text-sequence[134,135] exit:code-text-sequence[134,135] enter:code-text-data[135,139] exit:code-text-data[135,139] enter:code-text-sequence[139,140] exit:code-text-sequence[139,140] exit:code-text[134,140] enter:data[140,155] exit:data[140,155] exit:chunk-text[0,155] exit:paragraph[0,156] end=156
```

## parses: tree

```
Root[0,156]
  children: Paragraph[0,156]
    children[0]: Text[0,15] value="Note: With {\"NO"
    children[1]: Text[15,17] value="_"
    children[2]: Text[17,80] value="PROPAGATE\"}, the client is expected to honour the {\"errors\"} in"
    children[3]: Text[80,81] value="\n"
    children[4]: Text[81,85] value="the "
    children[5]: Emphasis[85,95] underscore
      children: Text[86,94] value="response"
    children[6]: Text[95,134] value=" and prevent developers from reading a "
    children[7]: InlineCode[134,140] value="null"
    children[8]: Text[140,155] value=" produced by an"
```

## prints {"mode":"beautify"}: code

```
Note: With {"NO\_PROPAGATE"}, the client is expected to honour the {"errors"} in
the _response_ and prevent developers from reading a `null` produced by an
```

## prints {"mode":"copy"}: code

```
Note: With {"NO\_PROPAGATE"}, the client is expected to honour the {"errors"} in
the _response_ and prevent developers from reading a `null` produced by an

```
