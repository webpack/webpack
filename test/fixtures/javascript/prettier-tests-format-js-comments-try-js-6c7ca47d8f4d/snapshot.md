## tokenizes: tokens

```
comment[0,12|2,12|0,2]// try[13,16] {[17,18] comment[19,31|21,31|19,21]// comment[34,46|36,46|34,36]// }[47,48] comment[49,61|51,61|49,51]// catch[62,67] ([67,68] name[68,69] )[69,70] {[71,72] comment[73,85|75,85|73,75]// comment[88,100|90,100|88,90]// }[101,102] comment[103,115|105,115|103,105]// finally[116,123] {[124,125] comment[126,138|128,138|126,128]// comment[141,153|143,153|141,143]// }[154,155] comment[156,169|158,169|156,158]// end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body: TryStatement[13,155]
    block: BlockStatement[17,48]
    handler: CatchClause[62,102]
      param: Identifier[68,69] name="e"
      body: BlockStatement[71,102]
    finalizer: BlockStatement[124,155]
```

## prints {"mode":"beautify"}: code

```
try {} catch (e) {} finally {}
```

## prints {"mode":"minify"}: code

```
try{}catch(e){}finally{}
```

## prints {"mode":"copy"}: code

```
// Comment 1
try { // Comment 2
  // Comment 3
}
// Comment 4
catch(e) { // Comment 5
  // Comment 6
}
// Comment 7
finally { // Comment 8
  // Comment 9
}
// Comment 10

```
