## tokenizes: tokens

```
enter:paragraph[0,46] enter:chunk-text[0,45] enter:data[0,45] exit:data[0,45] exit:chunk-text[0,45] exit:paragraph[0,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,512] enter:chunk-text[47,511] enter:data[47,511] exit:data[47,511] exit:chunk-text[47,511] exit:paragraph[47,512] enter:line-ending-blank[512,513] exit:line-ending-blank[512,513] enter:paragraph[513,570] enter:chunk-text[513,569] enter:data[513,569] exit:data[513,569] exit:chunk-text[513,569] exit:paragraph[513,570] enter:line-ending-blank[570,571] exit:line-ending-blank[570,571] enter:paragraph[571,623] enter:chunk-text[571,622] enter:data[571,622] exit:data[571,622] exit:chunk-text[571,622] exit:paragraph[571,623] enter:line-ending-blank[623,624] exit:line-ending-blank[623,624] enter:paragraph[624,676] enter:chunk-text[624,675] enter:data[624,675] exit:data[624,675] exit:chunk-text[624,675] exit:paragraph[624,676] enter:line-ending-blank[676,677] exit:line-ending-blank[676,677] enter:paragraph[677,703] enter:chunk-text[677,702] enter:data[677,695] exit:data[677,695] enter:code-text[695,700] enter:code-text-sequence[695,696] exit:code-text-sequence[695,696] enter:code-text-data[696,699] exit:code-text-data[696,699] enter:code-text-sequence[699,700] exit:code-text-sequence[699,700] exit:code-text[695,700] enter:data[700,702] exit:data[700,702] exit:chunk-text[677,702] exit:paragraph[677,703] enter:line-ending-blank[703,704] exit:line-ending-blank[703,704] enter:paragraph[704,742] enter:chunk-text[704,741] enter:data[704,741] exit:data[704,741] exit:chunk-text[704,741] exit:paragraph[704,742] enter:line-ending-blank[742,743] exit:line-ending-blank[742,743] enter:paragraph[743,756] enter:chunk-text[743,755] enter:data[743,755] exit:data[743,755] exit:chunk-text[743,755] exit:paragraph[743,756] enter:line-ending-blank[756,757] exit:line-ending-blank[756,757] enter:paragraph[757,782] enter:chunk-text[757,781] enter:data[757,781] exit:data[757,781] exit:chunk-text[757,781] exit:paragraph[757,782] enter:line-ending-blank[782,783] exit:line-ending-blank[782,783] enter:paragraph[783,795] enter:chunk-text[783,794] enter:data[783,794] exit:data[783,794] exit:chunk-text[783,794] exit:paragraph[783,795] end=795
```

## parses: tree

```
Root[0,795]
  children[0]: Paragraph[0,46]
    children: Text[0,45] value="這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落"
  children[1]: Paragraph[47,512]
    children: Text[47,511] value="這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！"
  children[2]: Paragraph[513,570]
    children: Text[513,569] value="全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白"
  children[3]: Paragraph[571,623]
    children: Text[571,622] value="This ia an english paragraph with a CJK quote \"中文\"."
  children[4]: Paragraph[624,676]
    children: Text[624,675] value="This ia an english paragraph with a CJK quote “中文“."
  children[5]: Paragraph[677,703]
    children[0]: Text[677,695] value="扩展运算符（spread）是三个点（"
    children[1]: InlineCode[695,700] value="..."
    children[2]: Text[700,702] value="）。"
  children[6]: Paragraph[704,742]
    children[0]: Text[704,718] value="::: warning 注意"
    children[1]: Text[718,719] value="\n"
    children[2]: Text[719,737] value="该网站在国外无法访问，故以下演示无效"
    children[3]: Text[737,738] value="\n"
    children[4]: Text[738,741] value=":::"
  children[7]: Paragraph[743,756]
    children: Text[743,755] value="IVS 麻󠄁羽󠄀‼️"
  children[8]: Paragraph[757,782]
    children: Text[757,781] value="⿰あ⿱あ⿲あ⿳あ⿴あ⿵あ⿶あ⿷あ⿸あ⿹あ⿺あ⿻あ"
  children[9]: Paragraph[783,795]
    children[0]: Text[783,786] value="1.a"
    children[1]: Text[786,787] value="\n"
    children[2]: Text[787,790] value="2.b"
    children[3]: Text[790,791] value="\n"
    children[4]: Text[791,794] value="3.中"
```

## prints {"mode":"beautify"}: code

```
這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落

這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！

全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白

This ia an english paragraph with a CJK quote "中文".

This ia an english paragraph with a CJK quote “中文“.

扩展运算符（spread）是三个点（`...`）。

::: warning 注意
该网站在国外无法访问，故以下演示无效
:::

IVS 麻󠄁羽󠄀‼️

⿰あ⿱あ⿲あ⿳あ⿴あ⿵あ⿶あ⿷あ⿸あ⿹あ⿺あ⿻あ

1.a
2.b
3.中
```

## prints {"mode":"copy"}: code

```
這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落

這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！這是一個English混合著中文的一段Paragraph！

全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白全　　形　空白

This ia an english paragraph with a CJK quote "中文".

This ia an english paragraph with a CJK quote “中文“.

扩展运算符（spread）是三个点（`...`）。

::: warning 注意
该网站在国外无法访问，故以下演示无效
:::

IVS 麻󠄁羽󠄀‼️

⿰あ⿱あ⿲あ⿳あ⿴あ⿵あ⿶あ⿷あ⿸あ⿹あ⿺あ⿻あ

1.a
2.b
3.中

```
