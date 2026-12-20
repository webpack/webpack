## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,20] .[20,21] name[21,31] ([31,32] ([32,33] {[33,34] name[36,44] ,[44,45] comment[47,51|49,51|47,49]// comment[53,57|55,57|53,55]// name[59,64] ,[64,65] name[67,73] ,[73,74] comment[76,80|78,80|76,78]// }[81,82] ,[82,83] name[84,87] )[87,88] =>[89,91] ([92,93] </>/<=/>=[95,96] name[96,99] name[100,103] =[103,104] {[104,105] name[105,108] }[108,109] </>/<=/>=[109,110] {[113,114] name[114,122] }[122,123] </>/<=/>=[125,126] error[127,131]:unterminated-reg-exp end=127
```

## parses: tree

```
undefined
```

## parses: errors

```
error[95,96]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (9:1)
```
