## tokenizes: tokens

```
enter:paragraph[0,64] enter:chunk-text[0,63] enter:data[0,63] exit:data[0,63] exit:chunk-text[0,63] exit:paragraph[0,64] end=64
```

## parses: tree

```
Root[0,64]
  children: Paragraph[0,64]
    children[0]: Text[0,21] value="[john.doe@example.com"
    children[1]: Text[21,22] value="\n"
    children[2]: Text[22,46] value="(https://www.example.com"
    children[3]: Text[46,47] value="\n"
    children[4]: Text[47,63] value="{www.example.com"
```

## prints {"mode":"beautify"}: code

```
[john.doe@example.com
(https://www.example.com
{www.example.com
```

## prints {"mode":"copy"}: code

```
[john.doe@example.com
(https://www.example.com
{www.example.com

```
