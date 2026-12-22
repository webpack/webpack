## tokenizes: tokens

```
enter:paragraph[0,67] enter:chunk-text[0,67] enter:data[0,1] exit:data[0,1] enter:data[1,14] exit:data[1,14] enter:data[14,24] exit:data[14,24] enter:data[24,39] exit:data[24,39] enter:data[39,47] exit:data[39,47] enter:data[47,62] exit:data[47,62] enter:data[62,67] exit:data[62,67] exit:chunk-text[0,67] exit:paragraph[0,67] end=67
```

## parses: tree

```
Root[0,67]
  children[0]: Definition[1,12] name="a" value="a" url[6,7] title[9,10]
  children[1]: Definition[14,21] name="d" value="d" url[19,20]
  children[2]: Definition[24,35] name="f" value="f" url[29,30] title[32,33]
  children[3]: Definition[39,46] name="i" value="i" url[44,45]
  children[4]: Definition[47,58] name="k" value="k" url[52,53] title[55,56]
  children[5]: Paragraph[58,67]
    children[0]: Text[60,62] value="n "
    children[1]: LinkReference[62,65] name="k" value="k"
      children: Text[63,64] value="k"
    children[2]: Text[65,67] value=" o"
```

## prints {"mode":"beautify"}: code

```
[a]: b "c"

[d]: e

[f]: g "h"

[i]: j

[k]: l "m"

n [k] o
```

## prints {"mode":"copy"}: code

```
 [a]: b "c"
  [d]: e
   [f]: g "h"
    [i]: j
	[k]: l (m)
	 n [k] o
```
