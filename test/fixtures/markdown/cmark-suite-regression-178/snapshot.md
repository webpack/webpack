## tokenizes: tokens

```
enter:atx-heading[1,6] enter:atx-heading-sequence[1,2] exit:atx-heading-sequence[1,2] enter:atx-heading-text[3,5] enter:chunk-text[3,5] enter:data[3,5] exit:data[3,5] exit:chunk-text[3,5] exit:atx-heading-text[3,5] exit:atx-heading[1,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Heading[1,6] value=1
    children: Text[3,5] value="Hi"
```

## prints {"mode":"beautify"}: code

```
# Hi
```

## prints {"mode":"copy"}: code

```
﻿# Hi

```
