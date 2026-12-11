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
    children: Text[51,290] value="한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.\n한국어와\nEnglish를\n섞어\n보았습니다.\n한국어와\nEnglish를\n섞어\n보았습니다.\n한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다.\n한국어와\nEnglish를\n섞어\n보았습니다.\n한국어와\nEnglish를\n섞어\n보았습니다.\n한국어와 English를 섞어 보았습니다. 한국어와 English를 섞어 보았습니다."
  children[2]: Paragraph[292,502]
    children: Text[292,501] value="NVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.\nNVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.\nNVIDIA의\nRTX3000\n시리즈는\n삼성전자와\nTSMC에\n의해\n제조된다.\nNVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다.\nNVIDIA의 RTX3000 시리즈는 삼성전자와 TSMC에 의해 제조된다."
  children[3]: Paragraph[503,584]
    children: Text[503,583] value="대한민국(듣기 (도움말·정보), 大韓民國, 영어: Republic of Korea; ROK[3])은 동아시아의 한반도 중남부에 있는 공화국이다."
  children[4]: Paragraph[585,664]
    children: Text[585,663] value="서쪽으로는 서해를 사이에 두고 중화인민공화국이, 동쪽으로는 동해를 사이에 두고 일본이 있으며\n북쪽으로는 조선민주주의인민공화국과 맞닿아 있다."
  children[5]: Paragraph[665,869]
    children: Text[665,868] value="역대 대통령은 李承晩 과 許政 과 尹潽善 과 朴正熙 과 崔圭夏 과 朴忠勳 과 全斗煥 과 盧泰愚 과 金泳三 과 金大中 과 盧武鉉 과 李明博 과 朴槿惠 과 文在寅 과 尹錫悅 과 음...\n역대 대통령은\n李承晩\n과\n許政\n과\n尹潽善\n과\n朴正熙 과\n崔圭夏 과\n朴忠勳 과\n全斗煥 과\n盧泰愚 과\n金泳三\n과 金大中\n과 盧武鉉\n과 李明博\n과 朴槿惠\n과 文在寅\n과 尹錫悅 과\n음..."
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
