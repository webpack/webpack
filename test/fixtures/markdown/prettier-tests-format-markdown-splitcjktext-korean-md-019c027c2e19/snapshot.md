## tokenizes: tokens

```
enter:paragraph[0,50] enter:chunk-text[0,49] enter:data[0,49] exit:data[0,49] exit:chunk-text[0,49] exit:paragraph[0,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:paragraph[51,291] enter:chunk-text[51,290] enter:data[51,290] exit:data[51,290] exit:chunk-text[51,290] exit:paragraph[51,291] enter:line-ending-blank[291,292] exit:line-ending-blank[291,292] enter:paragraph[292,502] enter:chunk-text[292,501] enter:data[292,501] exit:data[292,501] exit:chunk-text[292,501] exit:paragraph[292,502] enter:line-ending-blank[502,503] exit:line-ending-blank[502,503] enter:paragraph[503,584] enter:chunk-text[503,583] enter:data[503,553] exit:data[503,553] enter:data[553,583] exit:data[553,583] exit:chunk-text[503,583] exit:paragraph[503,584] enter:line-ending-blank[584,585] exit:line-ending-blank[584,585] enter:paragraph[585,664] enter:chunk-text[585,663] enter:data[585,663] exit:data[585,663] exit:chunk-text[585,663] exit:paragraph[585,664] enter:line-ending-blank[664,665] exit:line-ending-blank[664,665] enter:paragraph[665,869] enter:chunk-text[665,868] enter:data[665,868] exit:data[665,868] exit:chunk-text[665,868] exit:paragraph[665,869] enter:line-ending-blank[869,870] exit:line-ending-blank[869,870] enter:paragraph[870,1044] enter:chunk-text[870,1043] enter:data[870,1043] exit:data[870,1043] exit:chunk-text[870,1043] exit:paragraph[870,1044] end=1044
```

## parses: tree

```
Root[0,1044]
  children[0]: Paragraph[0,50]
    children: Text[0,49] value="예문Latin예문Latin 예문Latin예문 Latin예문Latin 예문 Latin 예문"
  children[1]: Paragraph[51,291]
    children[0]: Text[51,98] value="한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다."
    children[1]: Text[98,99] value="\n"
    children[2]: Text[99,103] value="한국어와"
    children[3]: Text[103,104] value="\n"
    children[4]: Text[104,112] value="English를"
    children[5]: Text[112,113] value="\n"
    children[6]: Text[113,115] value="섞어"
    children[7]: Text[115,116] value="\n"
    children[8]: Text[116,122] value="보았습니다."
    children[9]: Text[122,123] value="\n"
    children[10]: Text[123,127] value="한국어와"
    children[11]: Text[127,128] value="\n"
    children[12]: Text[128,136] value="English를"
    children[13]: Text[136,137] value="\n"
    children[14]: Text[137,139] value="섞어"
    children[15]: Text[139,140] value="\n"
    children[16]: Text[140,146] value="보았습니다."
    children[17]: Text[146,147] value="\n"
    children[18]: Text[147,194] value="한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다."
    children[19]: Text[194,195] value="\n"
    children[20]: Text[195,199] value="한국어와"
    children[21]: Text[199,200] value="\n"
    children[22]: Text[200,208] value="English를"
    children[23]: Text[208,209] value="\n"
    children[24]: Text[209,211] value="섞어"
    children[25]: Text[211,212] value="\n"
    children[26]: Text[212,218] value="보았습니다."
    children[27]: Text[218,219] value="\n"
    children[28]: Text[219,223] value="한국어와"
    children[29]: Text[223,224] value="\n"
    children[30]: Text[224,232] value="English를"
    children[31]: Text[232,233] value="\n"
    children[32]: Text[233,235] value="섞어"
    children[33]: Text[235,236] value="\n"
    children[34]: Text[236,242] value="보았습니다."
    children[35]: Text[242,243] value="\n"
    children[36]: Text[243,290] value="한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다."
  children[2]: Paragraph[292,502]
    children[0]: Text[292,333] value="NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다."
    children[1]: Text[333,334] value="\n"
    children[2]: Text[334,375] value="NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다."
    children[3]: Text[375,376] value="\n"
    children[4]: Text[376,383] value="NVIDIA의"
    children[5]: Text[383,384] value="\n"
    children[6]: Text[384,391] value="RTX3000"
    children[7]: Text[391,392] value="\n"
    children[8]: Text[392,396] value="시리즈는"
    children[9]: Text[396,397] value="\n"
    children[10]: Text[397,402] value="삼성전자와"
    children[11]: Text[402,403] value="\n"
    children[12]: Text[403,408] value="TSMC에"
    children[13]: Text[408,409] value="\n"
    children[14]: Text[409,411] value="의해"
    children[15]: Text[411,412] value="\n"
    children[16]: Text[412,417] value="제조된다."
    children[17]: Text[417,418] value="\n"
    children[18]: Text[418,459] value="NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다."
    children[19]: Text[459,460] value="\n"
    children[20]: Text[460,501] value="NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다."
  children[3]: Paragraph[503,584]
    children: Text[503,583] value="대한민국(듣기 (도움말·정보), 大韓民國, 영어: Republic of Korea; ROK[3])은 동아시아의 한반도 중남부에 있는 공화국이다."
  children[4]: Paragraph[585,664]
    children[0]: Text[585,636] value="서쪽으로는 서해를 사이에 두고 중화인민공화국이, 동쪽으로는 동해를 사이에 두고 일본이 있으며"
    children[1]: Text[636,637] value="\n"
    children[2]: Text[637,663] value="북쪽으로는 조선민주주의인민공화국과 맞닿아 있다."
  children[5]: Paragraph[665,869]
    children[0]: Text[665,766] value="역대 대통령은 李承晩 과 許政 과 尹潽善 과 朴正熙 과 崔圭夏 과 朴忠勳 과 全斗煥 과 盧泰愚 과 金泳三 과 金大中 과 盧武鉉 과 李明博 과 朴槿惠 과 文在寅 과 尹錫悅 과 음..."
    children[1]: Text[766,767] value="\n"
    children[2]: Text[767,774] value="역대 대통령은"
    children[3]: Text[774,775] value="\n"
    children[4]: Text[775,778] value="李承晩"
    children[5]: Text[778,779] value="\n"
    children[6]: Text[779,780] value="과"
    children[7]: Text[780,781] value="\n"
    children[8]: Text[781,783] value="許政"
    children[9]: Text[783,784] value="\n"
    children[10]: Text[784,785] value="과"
    children[11]: Text[785,786] value="\n"
    children[12]: Text[786,789] value="尹潽善"
    children[13]: Text[789,790] value="\n"
    children[14]: Text[790,791] value="과"
    children[15]: Text[791,792] value="\n"
    children[16]: Text[792,797] value="朴正熙 과"
    children[17]: Text[797,798] value="\n"
    children[18]: Text[798,803] value="崔圭夏 과"
    children[19]: Text[803,804] value="\n"
    children[20]: Text[804,809] value="朴忠勳 과"
    children[21]: Text[809,810] value="\n"
    children[22]: Text[810,815] value="全斗煥 과"
    children[23]: Text[815,816] value="\n"
    children[24]: Text[816,821] value="盧泰愚 과"
    children[25]: Text[821,822] value="\n"
    children[26]: Text[822,825] value="金泳三"
    children[27]: Text[825,826] value="\n"
    children[28]: Text[826,831] value="과 金大中"
    children[29]: Text[831,832] value="\n"
    children[30]: Text[832,837] value="과 盧武鉉"
    children[31]: Text[837,838] value="\n"
    children[32]: Text[838,843] value="과 李明博"
    children[33]: Text[843,844] value="\n"
    children[34]: Text[844,849] value="과 朴槿惠"
    children[35]: Text[849,850] value="\n"
    children[36]: Text[850,855] value="과 文在寅"
    children[37]: Text[855,856] value="\n"
    children[38]: Text[856,863] value="과 尹錫悅 과"
    children[39]: Text[863,864] value="\n"
    children[40]: Text[864,868] value="음..."
  children[6]: Paragraph[870,1044]
    children: Text[870,1043] value="역대 대통령은 李承晩과 許政과 尹潽善과 朴正熙과 崔圭夏과 朴忠勳과 全斗煥과 盧泰愚과 金泳三과 金大中과 盧武鉉과 李明博과 朴槿惠과 文在寅과 尹錫悅과 음... 역대 대통령은 李承晩과 許政과 尹潽善과 朴正熙과 崔圭夏과 朴忠勳과 全斗煥과 盧泰愚과 金泳三과 金大中과 盧武鉉과 李明博과 朴槿惠과 文在寅과 尹錫悅과 음..."
```

## prints {"mode":"beautify"}: code

```
예문Latin예문Latin 예문Latin예문 Latin예문Latin 예문 Latin 예문

한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.

NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.
NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.
NVIDIA의
RTX3000
시리즈는
삼성전자와
TSMC에
의해
제조된다.
NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.
NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.

대한민국(듣기 (도움말·정보), 大韓民國, 영어: Republic of Korea; ROK[3])은 동아시아의 한반도 중남부에 있는 공화국이다.

서쪽으로는 서해를 사이에 두고 중화인민공화국이, 동쪽으로는 동해를 사이에 두고 일본이 있으며
북쪽으로는 조선민주주의인민공화국과 맞닿아 있다.

역대 대통령은 李承晩 과 許政 과 尹潽善 과 朴正熙 과 崔圭夏 과 朴忠勳 과 全斗煥 과 盧泰愚 과 金泳三 과 金大中 과 盧武鉉 과 李明博 과 朴槿惠 과 文在寅 과 尹錫悅 과 음...
역대 대통령은
李承晩
과
許政
과
尹潽善
과
朴正熙 과
崔圭夏 과
朴忠勳 과
全斗煥 과
盧泰愚 과
金泳三
과 金大中
과 盧武鉉
과 李明博
과 朴槿惠
과 文在寅
과 尹錫悅 과
음...

역대 대통령은 李承晩과 許政과 尹潽善과 朴正熙과 崔圭夏과 朴忠勳과 全斗煥과 盧泰愚과 金泳三과 金大中과 盧武鉉과 李明博과 朴槿惠과 文在寅과 尹錫悅과 음... 역대 대통령은 李承晩과 許政과 尹潽善과 朴正熙과 崔圭夏과 朴忠勳과 全斗煥과 盧泰愚과 金泳三과 金大中과 盧武鉉과 李明博과 朴槿惠과 文在寅과 尹錫悅과 음...
```

## prints {"mode":"copy"}: code

```
예문Latin예문Latin 예문Latin예문 Latin예문Latin 예문 Latin 예문

한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와
English를
섞어
보았습니다.
한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.

NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.
NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.
NVIDIA의
RTX3000
시리즈는
삼성전자와
TSMC에
의해
제조된다.
NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.
NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.

대한민국(듣기 (도움말·정보), 大韓民國, 영어: Republic of Korea; ROK[3])은 동아시아의 한반도 중남부에 있는 공화국이다.

서쪽으로는 서해를 사이에 두고 중화인민공화국이, 동쪽으로는 동해를 사이에 두고 일본이 있으며
북쪽으로는 조선민주주의인민공화국과 맞닿아 있다.

역대 대통령은 李承晩 과 許政 과 尹潽善 과 朴正熙 과 崔圭夏 과 朴忠勳 과 全斗煥 과 盧泰愚 과 金泳三 과 金大中 과 盧武鉉 과 李明博 과 朴槿惠 과 文在寅 과 尹錫悅 과 음...
역대 대통령은
李承晩
과
許政
과
尹潽善
과
朴正熙 과
崔圭夏 과
朴忠勳 과
全斗煥 과
盧泰愚 과
金泳三
과 金大中
과 盧武鉉
과 李明博
과 朴槿惠
과 文在寅
과 尹錫悅 과
음...

역대 대통령은 李承晩과 許政과 尹潽善과 朴正熙과 崔圭夏과 朴忠勳과 全斗煥과 盧泰愚과 金泳三과 金大中과 盧武鉉과 李明博과 朴槿惠과 文在寅과 尹錫悅과 음... 역대 대통령은 李承晩과 許政과 尹潽善과 朴正熙과 崔圭夏과 朴忠勳과 全斗煥과 盧泰愚과 金泳三과 金大中과 盧武鉉과 李明博과 朴槿惠과 文在寅과 尹錫悅과 음...

```
