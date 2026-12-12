## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] [[13,14] num[14,15] ,[15,16] num[16,17] ,[17,18] num[18,19] ,[19,20] num[20,21] ][21,22] ;[22,23] const[24,29] name[30,34] =[35,36] [[37,38] num[38,39] ,[39,40] num[41,42] ,[42,43] num[44,45] ,[45,46] num[47,48] ][48,49] ;[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: Identifier[6,10] name="arr1"
      init: ArrayExpression[13,22]
        elements[0]: Literal[14,15] value=1 raw="1"
        elements[1]: Literal[16,17] value=2 raw="2"
        elements[2]: Literal[18,19] value=3 raw="3"
        elements[3]: Literal[20,21] value=4 raw="4"
  body[1]: VariableDeclaration[24,50] kind="const"
    declarations: VariableDeclarator[30,49]
      id: Identifier[30,34] name="arr2"
      init: ArrayExpression[37,49]
        elements[0]: Literal[38,39] value=1 raw="1"
        elements[1]: Literal[41,42] value=2 raw="2"
        elements[2]: Literal[44,45] value=3 raw="3"
        elements[3]: Literal[47,48] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
const arr1 = [1, 2, 3, 4];
const arr2 = [1, 2, 3, 4];
```

## prints {"mode":"minify"}: code

```
const arr1=[1,2,3,4];const arr2=[1,2,3,4];
```

## prints {"mode":"copy"}: code

```
const arr1 = [1,2,3,4];
const arr2 = [1, 2, 3, 4];

```
