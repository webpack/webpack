## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:strong[0,6] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,4] enter:data[2,4] exit:data[2,4] exit:chunk-text[2,4] enter:attention-sequence[4,6] exit:attention-sequence[4,6] exit:strong[0,6] enter:data[6,11] exit:data[6,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,16] exit:data[13,16] enter:strong[16,24] enter:attention-sequence[16,18] exit:attention-sequence[16,18] enter:chunk-text[18,22] enter:data[18,22] exit:data[18,22] exit:chunk-text[18,22] enter:attention-sequence[22,24] exit:attention-sequence[22,24] exit:strong[16,24] exit:chunk-text[13,24] exit:paragraph[13,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,46] enter:chunk-text[26,45] enter:data[26,45] exit:data[26,45] exit:chunk-text[26,45] exit:paragraph[26,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,78] enter:chunk-text[47,77] enter:data[47,77] exit:data[47,77] exit:chunk-text[47,77] exit:paragraph[47,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,104] enter:chunk-text[79,103] enter:data[79,103] exit:data[79,103] exit:chunk-text[79,103] exit:paragraph[79,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,145] enter:chunk-text[105,144] enter:data[105,144] exit:data[105,144] exit:chunk-text[105,144] exit:paragraph[105,145] enter:line-ending-blank[145,146] exit:line-ending-blank[145,146] enter:paragraph[146,161] enter:chunk-text[146,160] enter:data[146,160] exit:data[146,160] exit:chunk-text[146,160] exit:paragraph[146,161] end=161
```

## parses: tree

```
Root[0,161]
  children[0]: Paragraph[0,12]
    children[0]: Strong[0,6] underscore
      children: Text[2,4] value="注意"
    children[1]: Text[6,11] value="：注意事項"
  children[1]: Paragraph[13,25]
    children[0]: Text[13,16] value="注意："
    children[1]: Strong[16,24] underscore
      children: Text[18,22] value="注意事項"
  children[2]: Paragraph[26,46]
    children: Text[26,45] value="正體字。︁_Traditional._"
  children[3]: Paragraph[47,78]
    children: Text[47,77] value="正體字。︁__Hong Kong and Taiwan.__"
  children[4]: Paragraph[79,104]
    children: Text[79,103] value="简体字 / 新字体。︀_Simplified._"
  children[5]: Paragraph[105,145]
    children: Text[105,144] value="简体字 / 新字体。︀__Mainland China or Japan.__"
  children[6]: Paragraph[146,161]
    children: Text[146,160] value="“︁Git”︁__Hub__"
```

## prints {"mode":"beautify"}: code

```
__注意__：注意事項

注意：__注意事項__

正體字。︁_Traditional._

正體字。︁__Hong Kong and Taiwan.__

简体字 / 新字体。︀_Simplified._

简体字 / 新字体。︀__Mainland China or Japan.__

“︁Git”︁__Hub__
```

## prints {"mode":"copy"}: code

```
__注意__：注意事項

注意：__注意事項__

正體字。︁_Traditional._

正體字。︁__Hong Kong and Taiwan.__

简体字 / 新字体。︀_Simplified._

简体字 / 新字体。︀__Mainland China or Japan.__

“︁Git”︁__Hub__

```
