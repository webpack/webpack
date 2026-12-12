## tokenizes: tokens

```
([0,1] {[1,2] num[3,5]=0n :[5,6] num[7,8] ,[8,9] num[10,12]=1n ([12,13] )[13,14] {[15,16] }[16,17] ,[17,18] name[19,22] num[23,25]=2n ([25,26] )[26,27] {[27,28] }[28,29] ,[29,30] name[31,34] num[35,37]=3n ([37,38] name[38,39] )[39,40] {[40,41] }[41,42] ,[42,43] name[44,49] num[50,52]=4n ([52,53] )[53,54] {[55,56] }[56,57] ,[57,58] *[59,60] num[60,62]=5n ([62,63] )[63,64] {[65,66] }[66,67] }[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: ExpressionStatement[0,71]
    expression: ObjectExpression[1,69]
      properties[0]: Property[3,8] kind="init"
        key: Literal[3,5] value=0n raw="0n"
        value: Literal[7,8] value=0 raw="0"
      properties[1]: Property[10,17] method kind="init"
        key: Literal[10,12] value=1n raw="1n"
        value: FunctionExpression[12,17]
          body: BlockStatement[15,17]
      properties[2]: Property[19,29] kind="get"
        key: Literal[23,25] value=2n raw="2n"
        value: FunctionExpression[25,29]
          body: BlockStatement[27,29]
      properties[3]: Property[31,42] kind="set"
        key: Literal[35,37] value=3n raw="3n"
        value: FunctionExpression[37,42]
          params: Identifier[38,39] name="_"
          body: BlockStatement[40,42]
      properties[4]: Property[44,57] method kind="init"
        key: Literal[50,52] value=4n raw="4n"
        value: FunctionExpression[52,57] async
          body: BlockStatement[55,57]
      properties[5]: Property[59,67] method kind="init"
        key: Literal[60,62] value=5n raw="5n"
        value: FunctionExpression[62,67] generator
          body: BlockStatement[65,67]
```

## prints {"mode":"beautify"}: code

```
({ 0: 0, 1() {}, get 2() {}, set 3(_) {}, async 4() {}, * 5() {} });
```

## prints {"mode":"minify"}: code

```
({0:0,1(){},get 2(){},set 3(_){},async 4(){},*5(){}});
```

## prints {"mode":"copy"}: code

```
({ 0n: 0, 1n() {}, get 2n(){}, set 3n(_){}, async 4n() {}, *5n() {} });

```
