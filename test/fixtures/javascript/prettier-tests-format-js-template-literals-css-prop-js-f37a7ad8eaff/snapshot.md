## tokenizes: tokens

```
function[0,8] name[9,22] ([23,24] name[24,29] )[29,30] {[31,32] comment[35,123|37,123|35,37]// return[126,132] ([133,134] </>/<=/>=[134,135] name[135,138] name[139,142] =[142,143] {[143,144] `[144,145] template[145,278] `[278,279] }[279,280] </>/<=/>=[280,281] name[286,290] name[291,295] name[296,298] name[299,303] name[304,309] name[310,317] .[317,318] </>/<=/>=[323,324] name[324,327] name[328,337] =[337,338] string[338,350|339,349]="some-class" </>/<=/>=[350,351] name[358,362] name[363,367] name[368,372] name[373,377] name[378,380] error[383,383]:number-identifier end=383
```

## parses: tree

```
undefined
```

## parses: errors

```
error[134,135]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (3:10)
```
