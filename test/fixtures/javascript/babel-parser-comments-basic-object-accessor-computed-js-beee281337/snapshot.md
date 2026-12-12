## tokenizes: tokens

```
([0,1] {[1,2] comment[3,10|5,8|3,5]/* name[11,14] comment[15,22|17,20|15,17]/* [[23,24] comment[25,32|27,30|25,27]/* name[32,33] comment[33,40|35,38|33,35]/* ][40,41] comment[42,49|44,47|42,44]/* ([50,51] comment[51,58|53,56|51,53]/* name[59,60] comment[61,68|63,66|61,63]/* ,[68,69] comment[70,77|72,75|70,72]/* )[77,78] comment[79,86|81,84|79,81]/* {[87,88] }[88,89] }[90,91] )[91,92] ;[92,93] ([94,95] {[95,96] comment[97,104|99,102|97,99]/* name[105,108] comment[109,116|111,114|109,111]/* [[117,118] comment[119,126|121,124|119,121]/* name[126,127] comment[127,134|129,132|127,129]/* ][134,135] comment[136,143|138,141|136,138]/* ([144,145] comment[145,152|147,150|145,147]/* )[152,153] comment[154,161|156,159|154,156]/* {[162,163] }[163,164] }[165,166] )[166,167] ;[167,168] ([169,170] {[170,171] name[172,175] comment[176,183|178,181|176,178]/* [[184,185] name[185,186] ][186,187] ([188,189] )[189,190] {[191,192] }[192,193] }[194,195] )[195,196] ;[196,197] end=198
```

## parses: tree

```
Program[0,198] sourceType="module"
  body[0]: ExpressionStatement[0,93]
    expression: ObjectExpression[1,91]
      properties: Property[11,89] computed kind="set"
        key: Identifier[32,33] name="f"
        value: FunctionExpression[50,89]
          params: Identifier[59,60] name="a"
          body: BlockStatement[87,89]
  body[1]: ExpressionStatement[94,168]
    expression: ObjectExpression[95,166]
      properties: Property[105,164] computed kind="get"
        key: Identifier[126,127] name="f"
        value: FunctionExpression[144,164]
          body: BlockStatement[162,164]
  body[2]: ExpressionStatement[169,197]
    expression: ObjectExpression[170,195]
      properties: Property[172,193] computed kind="get"
        key: Identifier[185,186] name="f"
        value: FunctionExpression[188,193]
          body: BlockStatement[191,193]
```

## prints {"mode":"beautify"}: code

```
({ set [f](a) {} });
({ get [f]() {} });
({ get [f]() {} });
```

## prints {"mode":"minify"}: code

```
({set[f](a){}});({get[f](){}});({get[f](){}});
```

## prints {"mode":"copy"}: code

```
({ /* 1 */ set /* 2 */ [ /* 3 */f/* 4 */] /* 5 */ (/* 6 */ a /* 7 */, /* 8 */) /* 9 */ {} });
({ /* 1 */ get /* 2 */ [ /* 3 */f/* 4 */] /* 5 */ (/* 6 */) /* 7 */ {} });
({ get /* 1 */ [f] () {} });

```
