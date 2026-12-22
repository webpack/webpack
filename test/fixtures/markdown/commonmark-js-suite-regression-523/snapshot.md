## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,14] exit:data[0,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,28] enter:chunk-text[16,27] enter:data[16,27] exit:data[16,27] exit:chunk-text[16,27] exit:paragraph[16,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,50] enter:chunk-text[29,49] enter:data[29,49] exit:data[29,49] exit:chunk-text[29,49] exit:paragraph[29,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:paragraph[51,80] enter:chunk-text[51,79] enter:data[51,79] exit:data[51,79] exit:chunk-text[51,79] exit:paragraph[51,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:paragraph[81,122] enter:chunk-text[81,121] enter:data[81,121] exit:data[81,121] exit:chunk-text[81,121] exit:paragraph[81,122] enter:line-ending-blank[122,123] exit:line-ending-blank[122,123] enter:paragraph[123,174] enter:chunk-text[123,173] enter:data[123,173] exit:data[123,173] exit:chunk-text[123,173] exit:paragraph[123,174] enter:line-ending-blank[174,175] exit:line-ending-blank[174,175] enter:paragraph[175,198] enter:chunk-text[175,197] enter:data[175,197] exit:data[175,197] exit:chunk-text[175,197] exit:paragraph[175,198] enter:line-ending-blank[198,199] exit:line-ending-blank[198,199] enter:paragraph[199,224] enter:chunk-text[199,223] enter:data[199,223] exit:data[199,223] exit:chunk-text[199,223] exit:paragraph[199,224] end=224
```

## parses: tree

```
Root[0,224]
  children[0]: Paragraph[0,15]
    children: Text[0,14] value="\u000bVertical Tab\u000b"
  children[1]: Paragraph[16,28]
    children: Text[16,27] value="\fForm Feed\f"
  children[2]: Paragraph[29,50]
    children: Text[29,49] value=" NBSP (U+00A0) NBSP "
  children[3]: Paragraph[51,80]
    children: Text[51,79] value=" Em Space (U+2003) Em Space "
  children[4]: Paragraph[81,122]
    children: Text[81,121] value=" Line Separator (U+2028) Line Separator "
  children[5]: Paragraph[123,174]
    children: Text[123,173] value=" Paragraph Separator (U+2029) Paragraph Separator "
  children[6]: Paragraph[175,198]
    children: Text[175,197] value="　全角スペース (U+3000) 全形空白　"
  children[7]: Paragraph[199,224]
    children: Text[199,223] value="﻿ZWNBSP (U+FEFF) ZWNBSP﻿"
```

## prints {"mode":"beautify"}: code

```
\u000bVertical Tab\u000b

\fForm Feed\f

 NBSP (U+00A0) NBSP 

 Em Space (U+2003) Em Space 

 Line Separator (U+2028) Line Separator 

 Paragraph Separator (U+2029) Paragraph Separator 

　全角スペース (U+3000) 全形空白　

﻿ZWNBSP (U+FEFF) ZWNBSP﻿
```

## prints {"mode":"copy"}: code

```
\u000bVertical Tab\u000b

\fForm Feed\f

 NBSP (U+00A0) NBSP 

 Em Space (U+2003) Em Space 

 Line Separator (U+2028) Line Separator 

 Paragraph Separator (U+2029) Paragraph Separator 

　全角スペース (U+3000) 全形空白　

﻿ZWNBSP (U+FEFF) ZWNBSP﻿

```
