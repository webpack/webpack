## tokenizes: tokens

```
enter:paragraph[0,46] enter:chunk-text[0,45] enter:data[0,45] exit:data[0,45] exit:chunk-text[0,45] exit:paragraph[0,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,97] enter:chunk-text[47,96] enter:data[47,96] exit:data[47,96] exit:chunk-text[47,96] exit:paragraph[47,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,158] enter:chunk-text[98,157] enter:data[98,157] exit:data[98,157] exit:chunk-text[98,157] exit:paragraph[98,158] enter:line-ending-blank[158,159] exit:line-ending-blank[158,159] enter:paragraph[159,196] enter:chunk-text[159,195] enter:data[159,195] exit:data[159,195] exit:chunk-text[159,195] exit:paragraph[159,196] enter:line-ending-blank[196,197] exit:line-ending-blank[196,197] enter:paragraph[197,218] enter:chunk-text[197,217] enter:data[197,217] exit:data[197,217] exit:chunk-text[197,217] exit:paragraph[197,218] enter:line-ending-blank[218,219] exit:line-ending-blank[218,219] enter:paragraph[219,335] enter:chunk-text[219,334] enter:data[219,334] exit:data[219,334] exit:chunk-text[219,334] exit:paragraph[219,335] enter:line-ending-blank[335,336] exit:line-ending-blank[335,336] enter:paragraph[336,403] enter:chunk-text[336,402] enter:data[336,358] exit:data[336,358] enter:data[358,402] exit:data[358,402] exit:chunk-text[336,402] exit:paragraph[336,403] enter:line-ending-blank[403,404] exit:line-ending-blank[403,404] enter:paragraph[404,427] enter:chunk-text[404,426] enter:strong[404,413] enter:attention-sequence[404,406] exit:attention-sequence[404,406] enter:chunk-text[406,411] enter:data[406,411] exit:data[406,411] exit:chunk-text[406,411] enter:attention-sequence[411,413] exit:attention-sequence[411,413] exit:strong[404,413] enter:data[413,416] exit:data[413,416] enter:strong[416,426] enter:attention-sequence[416,418] exit:attention-sequence[416,418] enter:chunk-text[418,424] enter:data[418,424] exit:data[418,424] exit:chunk-text[418,424] enter:attention-sequence[424,426] exit:attention-sequence[424,426] exit:strong[416,426] exit:chunk-text[404,426] exit:paragraph[404,427] end=427
```

## parses: tree

```
Root[0,427]
  children[0]: Paragraph[0,46]
    children: Text[0,45] value="這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落"
  children[1]: Paragraph[47,97]
    children: Text[47,96] value="全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白"
  children[2]: Paragraph[98,158]
    children: Text[98,157] value="空白全形空白全形空白全形空白　空白全形空白全形空白全形空白　空白全形空白全形空白全形空白　空白全形空白全形空白全形空白"
  children[3]: Paragraph[159,196]
    children: Text[159,195] value="何でも薄暗いじめじめした所でニャーニャー泣いていた事だけは記憶している。"
  children[4]: Paragraph[197,218]
    children: Text[197,217] value="カ゚キ゚ク゚ケ゚コ゚でガギグゴ"
  children[5]: Paragraph[219,335]
    children: Text[219,334] value="nasalカ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚"
  children[6]: Paragraph[336,403]
    children: Text[336,402] value="かつてはワ行のワ、ヰ、ヱ、ヲに濁点を付して [v] 音を表現すること（ワ゛、ヰ゛、ヱ゛、ヲ゛）も行われたが、一般的にはならなかった。"
  children[7]: Paragraph[404,427]
    children[0]: Strong[404,413]
      children: Text[406,411] value="プリティア"
    children[1]: Text[413,414] value="\n"
    children[2]: Text[414,415] value="で"
    children[3]: Text[415,416] value="\n"
    children[4]: Strong[416,426]
      children: Text[418,424] value="フォーマット"
```

## prints {"mode":"beautify"}: code

```
這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落

全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白

空白全形空白全形空白全形空白　空白全形空白全形空白全形空白　空白全形空白全形空白全形空白　空白全形空白全形空白全形空白

何でも薄暗いじめじめした所でニャーニャー泣いていた事だけは記憶している。

カ゚キ゚ク゚ケ゚コ゚でガギグゴ

nasalカ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚

かつてはワ行のワ、ヰ、ヱ、ヲに濁点を付して [v] 音を表現すること（ワ゛、ヰ゛、ヱ゛、ヲ゛）も行われたが、一般的にはならなかった。

**プリティア**
で
**フォーマット**
```

## prints {"mode":"copy"}: code

```
這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落

全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白

空白全形空白全形空白全形空白　空白全形空白全形空白全形空白　空白全形空白全形空白全形空白　空白全形空白全形空白全形空白

何でも薄暗いじめじめした所でニャーニャー泣いていた事だけは記憶している。

カ゚キ゚ク゚ケ゚コ゚でガギグゴ

nasalカ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚カ゚キ゚ク゚ケ゚コ゚

かつてはワ行のワ、ヰ、ヱ、ヲに濁点を付して [v] 音を表現すること（ワ゛、ヰ゛、ヱ゛、ヲ゛）も行われたが、一般的にはならなかった。

**プリティア**
で
**フォーマット**

```
