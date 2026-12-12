## tokenizes: tokens

```
enter:list-unordered[0,266] enter:list-item[0,133] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,32] enter:data[2,32] exit:data[2,32] exit:chunk-text[2,32] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:chunk-text[36,45] enter:data[36,45] exit:data[36,45] exit:chunk-text[36,45] enter:chunk-text[48,82] enter:data[48,82] exit:data[48,82] exit:chunk-text[48,82] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:list-unordered[86,120] enter:list-item[86,96] enter:list-item-prefix[88,89] enter:list-item-marker[88,89] exit:list-item-marker[88,89] exit:list-item-prefix[88,89] enter:chunk-text[90,95] enter:data[90,95] exit:data[90,95] exit:chunk-text[90,95] exit:list-item[86,96] enter:list-item[98,108] enter:list-item-prefix[100,101] enter:list-item-marker[100,101] exit:list-item-marker[100,101] exit:list-item-prefix[100,101] enter:chunk-text[102,107] enter:data[102,107] exit:data[102,107] exit:chunk-text[102,107] exit:list-item[98,108] enter:list-item[110,120] enter:list-item-prefix[112,113] enter:list-item-marker[112,113] exit:list-item-marker[112,113] exit:list-item-prefix[112,113] enter:chunk-text[114,119] enter:data[114,119] exit:data[114,119] exit:chunk-text[114,119] exit:list-item[110,120] exit:list-unordered[86,120] enter:chunk-text[122,132] enter:data[122,132] exit:data[122,132] exit:chunk-text[122,132] exit:list-item[0,133] enter:line-ending-blank[133,134] exit:line-ending-blank[133,134] enter:list-item[134,266] enter:list-item-prefix[134,135] enter:list-item-marker[134,135] exit:list-item-marker[134,135] exit:list-item-prefix[134,135] enter:chunk-text[136,166] enter:data[136,166] exit:data[136,166] exit:chunk-text[136,166] enter:line-ending-blank[167,168] exit:line-ending-blank[167,168] enter:chunk-text[170,179] enter:data[170,179] exit:data[170,179] exit:chunk-text[170,179] enter:chunk-text[182,216] enter:data[182,216] exit:data[182,216] exit:chunk-text[182,216] enter:list-unordered[219,253] enter:list-item[219,229] enter:list-item-prefix[221,222] enter:list-item-marker[221,222] exit:list-item-marker[221,222] exit:list-item-prefix[221,222] enter:chunk-text[223,228] enter:data[223,228] exit:data[223,228] exit:chunk-text[223,228] exit:list-item[219,229] enter:list-item[231,241] enter:list-item-prefix[233,234] enter:list-item-marker[233,234] exit:list-item-marker[233,234] exit:list-item-prefix[233,234] enter:chunk-text[235,240] enter:data[235,240] exit:data[235,240] exit:chunk-text[235,240] exit:list-item[231,241] enter:list-item[243,253] enter:list-item-prefix[245,246] enter:list-item-marker[245,246] exit:list-item-marker[245,246] exit:list-item-prefix[245,246] enter:chunk-text[247,252] enter:data[247,252] exit:data[247,252] exit:chunk-text[247,252] exit:list-item[243,253] exit:list-unordered[219,253] enter:chunk-text[255,265] enter:data[255,265] exit:data[255,265] exit:chunk-text[255,265] exit:list-item[134,266] exit:list-unordered[0,266] enter:line-ending-blank[266,267] exit:line-ending-blank[266,267] enter:html-flow[267,312] exit:html-flow[267,312] enter:line-ending-blank[312,313] exit:line-ending-blank[312,313] enter:list-unordered[313,343] enter:list-item[313,323] enter:list-item-prefix[315,316] enter:list-item-marker[315,316] exit:list-item-marker[315,316] exit:list-item-prefix[315,316] enter:chunk-text[317,322] enter:data[317,322] exit:data[317,322] exit:chunk-text[317,322] exit:list-item[313,323] enter:list-item[323,333] enter:list-item-prefix[325,326] enter:list-item-marker[325,326] exit:list-item-marker[325,326] exit:list-item-prefix[325,326] enter:chunk-text[327,332] enter:data[327,332] exit:data[327,332] exit:chunk-text[327,332] exit:list-item[323,333] enter:list-item[333,343] enter:list-item-prefix[335,336] enter:list-item-marker[335,336] exit:list-item-marker[335,336] exit:list-item-prefix[335,336] enter:chunk-text[337,342] enter:data[337,342] exit:data[337,342] exit:chunk-text[337,342] exit:list-item[333,343] exit:list-unordered[313,343] enter:html-flow[343,354] exit:html-flow[343,354] enter:line-ending-blank[354,355] exit:line-ending-blank[354,355] enter:html-flow[355,441] exit:html-flow[355,441] end=441
```

## parses: tree

```
Root[0,441]
  children[0]: List[0,266] spread
    children[0]: ListItem[0,133] spread
      children[0]: Paragraph[2,33]
        children: Text[2,32] value="Some text in an unordered list"
      children[1]: Html[36,83] value="<details>\n  <summary>Summary title</summary>\n"
      children[2]: List[86,120]
        children[0]: ListItem[86,96]
          children: Paragraph[90,96]
            children: Text[90,95] value="Lorem"
        children[1]: ListItem[98,108]
          children: Paragraph[102,108]
            children: Text[102,107] value="ipsum"
        children[2]: ListItem[110,120]
          children: Paragraph[114,120]
            children: Text[114,119] value="dolor"
      children[3]: Html[122,133] value="</details>\n"
    children[1]: ListItem[134,266] spread
      children[0]: Paragraph[136,167]
        children: Text[136,166] value="Some text in an unordered list"
      children[1]: Html[170,266] value="<details>\n  <summary>Summary title</summary>\n  - Lorem\n  - ipsum\n  - dolor\n</details>\n"
  children[1]: Html[267,312] value="<details>\n  <summary>Summary title</summary>\n"
  children[2]: List[313,343]
    children[0]: ListItem[313,323]
      children: Paragraph[317,323]
        children: Text[317,322] value="Lorem"
    children[1]: ListItem[323,333]
      children: Paragraph[327,333]
        children: Text[327,332] value="ipsum"
    children[2]: ListItem[333,343]
      children: Paragraph[337,343]
        children: Text[337,342] value="dolor"
  children[3]: Html[343,354] value="</details>\n"
  children[4]: Html[355,441] value="<details>\n  <summary>Summary title</summary>\n  - Lorem\n  - ipsum\n  - dolor\n</details>\n"
```

## prints {"mode":"beautify"}: code

```
- Some text in an unordered list
  
  <details>
    <summary>Summary title</summary>
  
  - Lorem
  - ipsum
  - dolor
  
  </details>

- Some text in an unordered list
  
  <details>
    <summary>Summary title</summary>
    - Lorem
    - ipsum
    - dolor
  </details>

<details>
  <summary>Summary title</summary>

- Lorem
- ipsum
- dolor

</details>

<details>
  <summary>Summary title</summary>
  - Lorem
  - ipsum
  - dolor
</details>
```

## prints {"mode":"copy"}: code

```
- Some text in an unordered list

  <details>
    <summary>Summary title</summary>

    - Lorem
    - ipsum
    - dolor
  </details>

- Some text in an unordered list

  <details>
    <summary>Summary title</summary>
    - Lorem
    - ipsum
    - dolor
  </details>

<details>
  <summary>Summary title</summary>

  - Lorem
  - ipsum
  - dolor
</details>

<details>
  <summary>Summary title</summary>
  - Lorem
  - ipsum
  - dolor
</details>

```
