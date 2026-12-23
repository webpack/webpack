## tokenizes: tokens

```
enter:paragraph[0,41] enter:chunk-text[0,40] enter:data[0,40] exit:data[0,40] exit:chunk-text[0,40] exit:paragraph[0,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,61] enter:chunk-text[42,60] enter:data[42,60] exit:data[42,60] exit:chunk-text[42,60] exit:paragraph[42,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:paragraph[62,82] enter:chunk-text[62,81] enter:data[62,81] exit:data[62,81] exit:chunk-text[62,81] exit:paragraph[62,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:paragraph[83,98] enter:chunk-text[83,97] enter:data[83,97] exit:data[83,97] exit:chunk-text[83,97] exit:paragraph[83,98] enter:line-ending-blank[98,99] exit:line-ending-blank[98,99] enter:paragraph[99,114] enter:chunk-text[99,113] enter:data[99,113] exit:data[99,113] exit:chunk-text[99,113] exit:paragraph[99,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,135] enter:chunk-text[115,134] enter:data[115,134] exit:data[115,134] exit:chunk-text[115,134] exit:paragraph[115,135] enter:line-ending-blank[135,136] exit:line-ending-blank[135,136] enter:paragraph[136,155] enter:chunk-text[136,154] enter:strong[136,154] enter:attention-sequence[136,138] exit:attention-sequence[136,138] enter:chunk-text[138,152] enter:data[138,152] exit:data[138,152] exit:chunk-text[138,152] enter:attention-sequence[152,154] exit:attention-sequence[152,154] exit:strong[136,154] exit:chunk-text[136,154] exit:paragraph[136,155] enter:line-ending-blank[155,156] exit:line-ending-blank[155,156] enter:paragraph[156,174] enter:chunk-text[156,173] enter:strong[156,173] enter:attention-sequence[156,158] exit:attention-sequence[156,158] enter:chunk-text[158,171] enter:data[158,171] exit:data[158,171] exit:chunk-text[158,171] enter:attention-sequence[171,173] exit:attention-sequence[171,173] exit:strong[156,173] exit:chunk-text[156,173] exit:paragraph[156,174] enter:line-ending-blank[174,175] exit:line-ending-blank[174,175] enter:paragraph[175,191] enter:chunk-text[175,190] enter:data[175,190] exit:data[175,190] exit:chunk-text[175,190] exit:paragraph[175,191] enter:line-ending-blank[191,192] exit:line-ending-blank[191,192] enter:paragraph[192,208] enter:chunk-text[192,207] enter:data[192,207] exit:data[192,207] exit:chunk-text[192,207] exit:paragraph[192,208] enter:line-ending-blank[208,209] exit:line-ending-blank[208,209] enter:paragraph[209,225] enter:chunk-text[209,224] enter:data[209,224] exit:data[209,224] exit:chunk-text[209,224] exit:paragraph[209,225] enter:line-ending-blank[225,226] exit:line-ending-blank[225,226] enter:paragraph[226,263] enter:chunk-text[226,262] enter:data[226,262] exit:data[226,262] exit:chunk-text[226,262] exit:paragraph[226,263] end=263
```

## parses: tree

```
Root[0,263]
  children[0]: Paragraph[0,41]
    children: Text[0,40] value="(See https://www.example.com/fhqwhgads.)"
  children[1]: Paragraph[42,61]
    children: Text[42,60] value="((http://foo.com))"
  children[2]: Paragraph[62,82]
    children: Text[62,81] value="((http://foo.com.))"
  children[3]: Paragraph[83,98]
    children: Text[83,97] value="HTTP://FOO.COM"
  children[4]: Paragraph[99,114]
    children: Text[99,113] value="hTtP://fOo.CoM"
  children[5]: Paragraph[115,135]
    children: Text[115,134] value="~~hello@email.com~~"
  children[6]: Paragraph[136,155]
    children: Strong[136,154]
      children: Text[138,152] value="me@example.com"
  children[7]: Paragraph[156,174]
    children: Strong[156,173] underscore
      children: Text[158,171] value="test@test.com"
  children[8]: Paragraph[175,191]
    children: Text[175,190] value="www.example.com"
  children[9]: Paragraph[192,208]
    children: Text[192,207] value="Www.example.com"
  children[10]: Paragraph[209,225]
    children: Text[209,224] value="WWW.example.com"
  children[11]: Paragraph[226,263]
    children: Text[226,262] value="(See hTtPS://example.com/fhqwhgads.)"
```

## prints {"mode":"beautify"}: code

```
(See https://www.example.com/fhqwhgads.)

((http://foo.com))

((http://foo.com.))

HTTP://FOO.COM

hTtP://fOo.CoM

~~hello@email.com~~

**me@example.com**

__test@test.com__

www.example.com

Www.example.com

WWW.example.com

(See hTtPS://example.com/fhqwhgads.)
```

## prints {"mode":"copy"}: code

```
(See https://www.example.com/fhqwhgads.)

((http://foo.com))

((http://foo.com.))

HTTP://FOO.COM

hTtP://fOo.CoM

~~hello@email.com~~

**me@example.com**

__test@test.com__

www.example.com

Www.example.com

WWW.example.com

(See hTtPS://example.com/fhqwhgads.)

```
