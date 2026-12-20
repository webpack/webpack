## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:emphasis[0,4] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,3] enter:data[1,3] exit:data[1,3] exit:chunk-text[1,3] enter:attention-sequence[3,4] exit:attention-sequence[3,4] exit:emphasis[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: Paragraph[0,5]
    children: Emphasis[0,4]
      children: Text[1,3] value="﻿x"
```

## prints {"mode":"beautify"}: code

```
*﻿x*
```

## prints {"mode":"copy"}: code

```
*﻿x*

```
