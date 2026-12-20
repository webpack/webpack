## tokenizes: tokens

```
comment[0,8|2,8|0,2]// comment[9,18|11,18|9,11]// const[19,24] name[25,26] =[27,28] num[29,30] comment[31,44|33,44|31,33]// end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[19,30] kind="const"
    declarations: VariableDeclarator[25,30]
      id: Identifier[25,26] name="y"
      init: Literal[29,30] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const y = 5;
```

## prints {"mode":"minify"}: code

```
const y=5;
```

## prints {"mode":"copy"}: code

```
// howdy
// hi lol
const y = 5
//  traling! 

```
