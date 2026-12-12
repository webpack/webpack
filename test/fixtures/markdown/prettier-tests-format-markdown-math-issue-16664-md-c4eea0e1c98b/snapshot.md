## tokenizes: tokens

```
enter:paragraph[0,64] enter:chunk-text[0,63] enter:data[0,63] exit:data[0,63] exit:chunk-text[0,63] exit:paragraph[0,64] end=64
```

## parses: tree

```
Root[0,64]
  children: Paragraph[0,64]
    children: Text[0,63] value="$$ \\textrm{p-value} = 1 - \\sum_{x \\leq a} H(x | N, r_1, m_1) $$"
```

## prints {"mode":"beautify"}: code

```
$$ \textrm{p-value} = 1 - \sum_{x \leq a} H(x | N, r_1, m_1) $$
```

## prints {"mode":"copy"}: code

```
$$ \textrm{p-value} = 1 - \sum_{x \leq a} H(x | N, r_1, m_1) $$

```
