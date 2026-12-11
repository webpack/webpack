## tokenizes: tokens

```
comment[0,4|2,4|0,2]// comment[6,10|8,10|6,8]// comment[11,15|13,15|11,13]// comment[16,20|18,20|16,18]// comment[21,25|23,25|21,23]// end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
```

## prints {"mode":"copy"}: code

```
"// a\r\n// b\r// c // d // e\n"
```
