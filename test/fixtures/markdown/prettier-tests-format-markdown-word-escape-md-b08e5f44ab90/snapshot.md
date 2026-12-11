## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:data[0,6] exit:data[0,6] enter:character-escape[6,8] exit:character-escape[6,8] enter:data[8,22] exit:data[8,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,53] enter:chunk-text[24,52] enter:data[24,52] exit:data[24,52] exit:chunk-text[24,52] exit:paragraph[24,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:paragraph[54,76] enter:chunk-text[54,75] enter:data[54,61] exit:data[54,61] enter:character-escape[61,63] exit:character-escape[61,63] enter:data[63,75] exit:data[63,75] exit:chunk-text[54,75] exit:paragraph[54,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:paragraph[77,102] enter:chunk-text[77,101] enter:data[77,101] exit:data[77,101] exit:chunk-text[77,101] exit:paragraph[77,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:paragraph[103,115] enter:chunk-text[103,114] enter:data[103,106] exit:data[103,106] enter:emphasis[106,111] enter:attention-sequence[106,107] exit:attention-sequence[106,107] enter:chunk-text[107,110] enter:data[107,110] exit:data[107,110] exit:chunk-text[107,110] enter:attention-sequence[110,111] exit:attention-sequence[110,111] exit:emphasis[106,111] enter:data[111,114] exit:data[111,114] exit:chunk-text[103,114] exit:paragraph[103,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:paragraph[116,132] enter:chunk-text[116,131] enter:data[116,120] exit:data[116,120] enter:emphasis[120,127] enter:attention-sequence[120,121] exit:attention-sequence[120,121] enter:chunk-text[121,126] enter:data[121,126] exit:data[121,126] exit:chunk-text[121,126] enter:attention-sequence[126,127] exit:attention-sequence[126,127] exit:emphasis[120,127] enter:data[127,131] exit:data[127,131] exit:chunk-text[116,131] exit:paragraph[116,132] enter:line-ending-blank[132,133] exit:line-ending-blank[132,133] enter:paragraph[133,145] enter:chunk-text[133,144] enter:data[133,136] exit:data[133,136] enter:emphasis[136,141] enter:attention-sequence[136,137] exit:attention-sequence[136,137] enter:chunk-text[137,140] enter:data[137,140] exit:data[137,140] exit:chunk-text[137,140] enter:attention-sequence[140,141] exit:attention-sequence[140,141] exit:emphasis[136,141] enter:data[141,144] exit:data[141,144] exit:chunk-text[133,144] exit:paragraph[133,145] enter:line-ending-blank[145,146] exit:line-ending-blank[145,146] enter:paragraph[146,162] enter:chunk-text[146,161] enter:data[146,150] exit:data[146,150] enter:emphasis[150,157] enter:attention-sequence[150,151] exit:attention-sequence[150,151] enter:chunk-text[151,156] enter:data[151,156] exit:data[151,156] exit:chunk-text[151,156] enter:attention-sequence[156,157] exit:attention-sequence[156,157] exit:emphasis[150,157] enter:data[157,161] exit:data[157,161] exit:chunk-text[146,161] exit:paragraph[146,162] enter:line-ending-blank[162,163] exit:line-ending-blank[162,163] enter:atx-heading[163,198] enter:atx-heading-sequence[163,165] exit:atx-heading-sequence[163,165] enter:atx-heading-text[166,197] enter:chunk-text[166,197] enter:data[166,182] exit:data[166,182] enter:character-escape[182,184] exit:character-escape[182,184] enter:character-escape[184,186] exit:character-escape[184,186] enter:data[186,191] exit:data[186,191] enter:character-escape[191,193] exit:character-escape[191,193] enter:character-escape[193,195] exit:character-escape[193,195] enter:data[195,197] exit:data[195,197] exit:chunk-text[166,197] exit:atx-heading-text[166,197] exit:atx-heading[163,198] enter:line-ending-blank[198,199] exit:line-ending-blank[198,199] enter:paragraph[199,210] enter:chunk-text[199,209] enter:data[199,209] exit:data[199,209] exit:chunk-text[199,209] exit:paragraph[199,210] enter:line-ending-blank[210,211] exit:line-ending-blank[210,211] enter:paragraph[211,223] enter:chunk-text[211,222] enter:data[211,222] exit:data[211,222] exit:chunk-text[211,222] exit:paragraph[211,223] enter:line-ending-blank[223,224] exit:line-ending-blank[223,224] enter:paragraph[224,237] enter:chunk-text[224,236] enter:data[224,236] exit:data[224,236] exit:chunk-text[224,236] exit:paragraph[224,237] enter:line-ending-blank[237,238] exit:line-ending-blank[237,238] enter:paragraph[238,254] enter:chunk-text[238,253] enter:data[238,253] exit:data[238,253] exit:chunk-text[238,253] exit:paragraph[238,254] enter:line-ending-blank[254,255] exit:line-ending-blank[254,255] enter:paragraph[255,268] enter:chunk-text[255,267] enter:data[255,267] exit:data[255,267] exit:chunk-text[255,267] exit:paragraph[255,268] enter:line-ending-blank[268,269] exit:line-ending-blank[268,269] enter:paragraph[269,287] enter:chunk-text[269,286] enter:data[269,286] exit:data[269,286] exit:chunk-text[269,286] exit:paragraph[269,287] end=287
```

## parses: tree

```
Root[0,287]
  children[0]: Paragraph[0,23]
    children[0]: Text[0,6] value="hello "
    children[1]: Text[6,8] value="*"
    children[2]: Text[8,22] value=" world _ ~~ ya"
  children[1]: Paragraph[24,53]
    children: Text[24,52] value="escape & html < entity > foo"
  children[2]: Paragraph[54,76]
    children[0]: Text[54,61] value="qweqwe "
    children[1]: Text[61,63] value="\\"
    children[2]: Text[63,75] value=" \\ \\1 123123"
  children[3]: Paragraph[77,102]
    children[0]: Text[77,81] value="asd "
    children[1]: Text[81,86] value="&"
    children[2]: Text[86,91] value=" asd "
    children[3]: Text[91,97] value=""
    children[4]: Text[97,101] value=" 123"
  children[4]: Paragraph[103,115]
    children: Text[103,114] value="123_123_123"
  children[5]: Paragraph[116,132]
    children: Text[116,131] value="456 _ 456 _ 456"
  children[6]: Paragraph[133,145]
    children[0]: Text[133,136] value="123"
    children[1]: Emphasis[136,141]
      children: Text[137,140] value="123"
    children[2]: Text[141,144] value="123"
  children[7]: Paragraph[146,162]
    children: Text[146,161] value="123 * 123 * 123"
  children[8]: Heading[163,198] value=2
    children[0]: Text[166,182] value="类的 prototype 属性和"
    children[1]: Text[182,184] value="_"
    children[2]: Text[184,186] value="_"
    children[3]: Text[186,191] value="proto"
    children[4]: Text[191,193] value="_"
    children[5]: Text[193,195] value="_"
    children[6]: Text[195,197] value="属性"
  children[9]: Paragraph[199,210]
    children[0]: Text[199,202] value="123"
    children[1]: Text[202,206] value="�"
    children[2]: Text[206,209] value="123"
  children[10]: Paragraph[211,223]
    children[0]: Text[211,214] value="123"
    children[1]: Text[214,219] value="#"
    children[2]: Text[219,222] value="123"
  children[11]: Paragraph[224,237]
    children[0]: Text[224,227] value="123"
    children[1]: Text[227,233] value="Ϡ"
    children[2]: Text[233,236] value="123"
  children[12]: Paragraph[238,254]
    children[0]: Text[238,241] value="123"
    children[1]: Text[241,250] value="😉"
    children[2]: Text[250,253] value="123"
  children[13]: Paragraph[255,268]
    children[0]: Text[255,258] value="123"
    children[1]: Text[258,264] value="\""
    children[2]: Text[264,267] value="123"
  children[14]: Paragraph[269,287]
    children[0]: Text[269,272] value="123"
    children[1]: Text[272,283] value="�"
    children[2]: Text[283,286] value="123"
```

## prints {"mode":"beautify"}: code

```
hello \* world _ ~~ ya

escape & html < entity > foo

qweqwe \\ \ \1 123123

asd &amp; asd &#132; 123

123_123_123

456 _ 456 _ 456

123*123*123

123 * 123 * 123

## 类的 prototype 属性和\_\_proto\_\_属性

123&#0;123

123&#35;123

123&#992;123

123&#x1F609;123

123&#X22;123

123&#98765432;123
```
