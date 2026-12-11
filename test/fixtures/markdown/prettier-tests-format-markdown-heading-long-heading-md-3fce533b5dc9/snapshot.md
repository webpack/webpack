## tokenizes: tokens

```
enter:atx-heading[0,91] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,90] enter:chunk-text[2,90] enter:data[2,90] exit:data[2,90] exit:chunk-text[2,90] exit:atx-heading-text[2,90] exit:atx-heading[0,91] end=91
```

## parses: tree

```
Root[0,91]
  children: Heading[0,91] value=1
    children: Text[2,90] value="this is a long long long long long long long long long long long long long long heading."
```

## prints {"mode":"beautify"}: code

```
# this is a long long long long long long long long long long long long long long heading.
```

## prints {"mode":"copy"}: code

```
# this is a long long long long long long long long long long long long long long heading.

```
