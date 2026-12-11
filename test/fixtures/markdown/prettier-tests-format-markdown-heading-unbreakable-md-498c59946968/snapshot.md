## tokenizes: tokens

```
enter:atx-heading[0,60] enter:atx-heading-sequence[0,3] exit:atx-heading-sequence[0,3] enter:atx-heading-text[4,59] enter:chunk-text[4,59] enter:code-text[4,15] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] enter:code-text-data[5,14] exit:code-text-data[5,14] enter:code-text-sequence[14,15] exit:code-text-sequence[14,15] exit:code-text[4,15] enter:data[15,16] exit:data[15,16] enter:data[16,36] exit:data[16,36] enter:data[36,59] exit:data[36,59] exit:chunk-text[4,59] exit:atx-heading-text[4,59] exit:atx-heading[0,60] end=60
```

## parses: tree

```
Root[0,60]
  children: Heading[0,60] value=3
    children[0]: InlineCode[4,15] value="reporters"
    children[1]: Text[15,59] value=" [array<moduleName | [moduleName, options]>]"
```

## prints {"mode":"beautify"}: code

```
### `reporters` [array<moduleName | [moduleName, options]>]
```

## prints {"mode":"copy"}: code

```
### `reporters` [array<moduleName | [moduleName, options]>]

```
