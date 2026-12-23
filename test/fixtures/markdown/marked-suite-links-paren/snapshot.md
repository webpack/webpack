## tokenizes: tokens

```
enter:paragraph[0,60] enter:chunk-text[0,59] enter:data[0,1] exit:data[0,1] enter:link[1,28] enter:label-link[1,6] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,5] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:label-text[2,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[1,6] enter:resource[6,28] enter:resource-destination[7,27] exit:resource-destination[7,27] exit:resource[6,28] exit:link[1,28] enter:data[28,31] exit:data[28,31] enter:link[31,58] enter:label-link[31,36] enter:label-marker[31,32] exit:label-marker[31,32] enter:label-text[32,35] enter:chunk-text[32,35] enter:data[32,35] exit:data[32,35] exit:chunk-text[32,35] exit:label-text[32,35] enter:label-marker[35,36] exit:label-marker[35,36] exit:label-link[31,36] enter:resource[36,58] enter:resource-destination[37,57] exit:resource-destination[37,57] exit:resource[36,58] exit:link[31,58] enter:data[58,59] exit:data[58,59] exit:chunk-text[0,59] exit:paragraph[0,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,122] enter:chunk-text[61,121] enter:data[61,62] exit:data[61,62] enter:link[62,89] enter:label-link[62,67] enter:label-marker[62,63] exit:label-marker[62,63] enter:label-text[63,66] enter:chunk-text[63,66] enter:data[63,66] exit:data[63,66] exit:chunk-text[63,66] exit:label-text[63,66] enter:label-marker[66,67] exit:label-marker[66,67] exit:label-link[62,67] enter:resource[67,89] enter:resource-destination[68,88] exit:resource-destination[68,88] exit:resource[67,89] exit:link[62,89] enter:data[89,93] exit:data[89,93] enter:link[93,120] enter:label-link[93,98] enter:label-marker[93,94] exit:label-marker[93,94] enter:label-text[94,97] enter:chunk-text[94,97] enter:data[94,97] exit:data[94,97] exit:chunk-text[94,97] exit:label-text[94,97] enter:label-marker[97,98] exit:label-marker[97,98] exit:label-link[93,98] enter:resource[98,120] enter:resource-destination[99,119] exit:resource-destination[99,119] exit:resource[98,120] exit:link[93,120] enter:data[120,121] exit:data[120,121] exit:chunk-text[61,121] exit:paragraph[61,122] enter:line-ending-blank[122,123] exit:line-ending-blank[122,123] enter:paragraph[123,191] enter:chunk-text[123,190] enter:data[123,124] exit:data[123,124] enter:link[124,155] enter:label-link[124,129] enter:label-marker[124,125] exit:label-marker[124,125] enter:label-text[125,128] enter:chunk-text[125,128] enter:data[125,128] exit:data[125,128] exit:chunk-text[125,128] exit:label-text[125,128] enter:label-marker[128,129] exit:label-marker[128,129] exit:label-link[124,129] enter:resource[129,155] enter:resource-destination[130,150] exit:resource-destination[130,150] enter:resource-title[152,153] exit:resource-title[152,153] exit:resource[129,155] exit:link[124,155] enter:data[155,158] exit:data[155,158] enter:link[158,189] enter:label-link[158,163] enter:label-marker[158,159] exit:label-marker[158,159] enter:label-text[159,162] enter:chunk-text[159,162] enter:data[159,162] exit:data[159,162] exit:chunk-text[159,162] exit:label-text[159,162] enter:label-marker[162,163] exit:label-marker[162,163] exit:label-link[158,163] enter:resource[163,189] enter:resource-destination[164,184] exit:resource-destination[164,184] enter:resource-title[186,187] exit:resource-title[186,187] exit:resource[163,189] exit:link[158,189] enter:data[189,190] exit:data[189,190] exit:chunk-text[123,190] exit:paragraph[123,191] end=191
```

## parses: tree

```
Root[0,191]
  children[0]: Paragraph[0,60]
    children[0]: Text[0,1] value="("
    children[1]: Link[1,28] url[7,27]
      children: Text[2,5] value="one"
    children[2]: Text[28,31] value=") ("
    children[3]: Link[31,58] url[37,57]
      children: Text[32,35] value="two"
    children[4]: Text[58,59] value=")"
  children[1]: Paragraph[61,122]
    children[0]: Text[61,62] value="("
    children[1]: Link[62,89] url[68,88]
      children: Text[63,66] value="one"
    children[2]: Text[89,93] value=")  ("
    children[3]: Link[93,120] url[99,119]
      children: Text[94,97] value="two"
    children[4]: Text[120,121] value=")"
  children[2]: Paragraph[123,191]
    children[0]: Text[123,124] value="("
    children[1]: Link[124,155] url[130,150] title[152,153]
      children: Text[125,128] value="one"
    children[2]: Text[155,158] value=") ("
    children[3]: Link[158,189] url[164,184] title[186,187]
      children: Text[159,162] value="two"
    children[4]: Text[189,190] value=")"
```

## prints {"mode":"beautify"}: code

```
([one](http://example.com/1)) ([two](http://example.com/2))

([one](http://example.com/1))  ([two](http://example.com/2))

([one](http://example.com/1 "a")) ([two](http://example.com/2 "b"))
```

## prints {"mode":"copy"}: code

```
([one](http://example.com/1)) ([two](http://example.com/2))

([one](http://example.com/1))  ([two](http://example.com/2))

([one](http://example.com/1 "a")) ([two](http://example.com/2 "b"))

```
