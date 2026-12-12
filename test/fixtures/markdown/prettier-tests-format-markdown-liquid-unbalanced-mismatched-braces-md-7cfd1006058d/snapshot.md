## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,97] enter:chunk-text[1,96] enter:data[1,80] exit:data[1,80] enter:emphasis[80,93] enter:attention-sequence[80,81] exit:attention-sequence[80,81] enter:chunk-text[81,92] enter:data[81,92] exit:data[81,92] exit:chunk-text[81,92] enter:attention-sequence[92,93] exit:attention-sequence[92,93] exit:emphasis[80,93] enter:data[93,96] exit:data[93,96] exit:chunk-text[1,96] exit:paragraph[1,97] end=97
```

## parses: tree

```
Root[0,97]
  children: Paragraph[1,97]
    children[0]: Text[1,80] value="Braces {%  doesn't    match so   these   words should not   be   considered as "
    children[1]: Emphasis[80,93]
      children: Text[81,92] value="liquid node"
    children[2]: Text[93,96] value=" }}"
```

## prints {"mode":"beautify"}: code

```
Braces {%  doesn't    match so   these   words should not   be   considered as *liquid node* }}
```

## prints {"mode":"copy"}: code

```

Braces {%  doesn't    match so   these   words should not   be   considered as *liquid node* }}

```
