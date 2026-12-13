## tokenizes: tokens

```
length 2775, sha256 0b86a9782ecdcc16
enter:paragraph[0,854] enter:chunk-text[0,853] enter:data[0,26] exit:data[0,26] enter:data[26,52] exit:data[26,52] enter:data[52,78] exit:data[52,78] enter:data[78,104] exit:data[78,104] enter:data[10
…
[1013,1019] enter:data[1019,1025] exit:data[1019,1025] enter:data[1025,1031] exit:data[1025,1031] enter:data[1031,1036] exit:data[1031,1036] exit:chunk-text[855,1036] exit:paragraph[855,1037] end=1037
```

## parses: tree

```
length 7469, sha256 017780984f2e5cdf
Root[0,1037]
  children[0]: Definition[0,26] name="r0" value="r0" url[6,10] title[12,24]
  children[1]: Definition[26,52] name="r1" value="r1" url[32,36] title[38,50]
  children[2]: Definition[52,78] 
…
0"
      children: Text[1026,1029] value="r30"
    children[61]: Text[1030,1031] value=" "
    children[62]: LinkReference[1031,1036] name="r31" value="r31"
      children: Text[1032,1035] value="r31"
```

## prints {"mode":"beautify"}: code

```
length 1195, sha256 b3b679969b90056b
[r0]: /url "first&#10;second"

[r1]: /url "first&#10;second"

[r2]: /url "first&#10;second"

[r3]: /url "first&#10;second"

[r4]: /url "first&#10;second"

[r5]: /url "first&#10;second"

[r6]: /url "fi
…
first&#10;second"

[r0] [r1] [r2] [r3] [r4] [r5] [r6] [r7] [r8] [r9] [r10] [r11] [r12] [r13] [r14] [r15] [r16] [r17] [r18] [r19] [r20] [r21] [r22] [r23] [r24] [r25] [r26] [r27] [r28] [r29] [r30] [r31]
```

## prints {"mode":"copy"}: code

```
length 1037, sha256 3fce0ca5fa418fdf
[r0]: /url "first
second"
[r1]: /url "first
second"
[r2]: /url "first
second"
[r3]: /url "first
second"
[r4]: /url "first
second"
[r5]: /url "first
second"
[r6]: /url "first
second"
[r7]: /url "first

…
l "first
second"

[r0] [r1] [r2] [r3] [r4] [r5] [r6] [r7] [r8] [r9] [r10] [r11] [r12] [r13] [r14] [r15] [r16] [r17] [r18] [r19] [r20] [r21] [r22] [r23] [r24] [r25] [r26] [r27] [r28] [r29] [r30] [r31]

```
