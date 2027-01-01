## tokenizes: tokens

```
enter:paragraph[0,104] enter:chunk-text[0,103] enter:data[0,6] exit:data[0,6] enter:data[6,17] exit:data[6,17] enter:data[17,47] exit:data[17,47] enter:data[47,64] exit:data[47,64] enter:data[64,76] exit:data[64,76] enter:data[76,94] exit:data[76,94] enter:data[94,103] exit:data[94,103] exit:chunk-text[0,103] exit:paragraph[0,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,116] enter:chunk-text[105,115] enter:data[105,115] exit:data[105,115] exit:chunk-text[105,115] exit:paragraph[105,116] enter:line-ending-blank[116,117] exit:line-ending-blank[116,117] enter:paragraph[117,130] enter:chunk-text[117,129] enter:data[117,129] exit:data[117,129] exit:chunk-text[117,129] exit:paragraph[117,130] enter:line-ending-blank[130,131] exit:line-ending-blank[130,131] enter:paragraph[131,146] enter:chunk-text[131,145] enter:data[131,145] exit:data[131,145] exit:chunk-text[131,145] exit:paragraph[131,146] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:paragraph[147,163] enter:chunk-text[147,162] enter:data[147,162] exit:data[147,162] exit:chunk-text[147,162] exit:paragraph[147,163] end=163
```

## parses: tree

```
Root[0,163]
  children[0]: Paragraph[0,104]
    children[0]: Text[0,6] value="Called"
    children[1]: LinkReference[6,10] name="^x" value="^x"
      children: Text[7,9] value="^x"
    children[2]: Text[10,17] value=", again"
    children[3]: LinkReference[17,21] name="^x" value="^x"
      children: Text[18,20] value="^x"
    children[4]: Text[21,47] value=", named as the second call"
    children[5]: LinkReference[47,53] name="^x-2" value="^x-2"
      children: Text[48,52] value="^x-2"
    children[6]: Text[53,64] value=", once more"
    children[7]: LinkReference[64,68] name="^x" value="^x"
      children: Text[65,67] value="^x"
    children[8]: Text[68,76] value=", quoted"
    children[9]: LinkReference[76,82] name="^a\"b" value="^a\"b"
      children: Text[77,81] value="^a\"b"
    children[10]: Text[82,94] value=" and encoded"
    children[11]: LinkReference[94,102] name="^a%22b" value="^a%22b"
      children: Text[95,101] value="^a%22b"
    children[12]: Text[102,103] value="."
  children[1]: Definition[105,116] name="^x" value="^x" url[111,115]
  children[2]: Definition[117,130] name="^x-2" value="^x-2" url[125,129]
  children[3]: Definition[131,146] name="^a\"b" value="^a\"b" url[139,145]
  children[4]: Definition[147,163] name="^a%22b" value="^a%22b" url[157,162]
```

## prints {"mode":"beautify"}: code

```
Called[^x], again[^x], named as the second call[^x-2], once more[^x], quoted[^a"b] and encoded[^a%22b].

[^x]: One.

[^x-2]: Two.

[^a"b]: Three.

[^a%22b]: Four.
```

## prints {"mode":"copy"}: code

```
Called[^x], again[^x], named as the second call[^x-2], once more[^x], quoted[^a"b] and encoded[^a%22b].

[^x]: One.

[^x-2]: Two.

[^a"b]: Three.

[^a%22b]: Four.

```
