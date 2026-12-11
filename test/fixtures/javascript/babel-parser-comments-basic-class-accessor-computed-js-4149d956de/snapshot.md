## tokenizes: tokens

```
([0,1] class[1,6] {[7,8] comment[9,16|11,14|9,11]/* name[17,20] comment[21,28|23,26|21,23]/* [[29,30] comment[31,38|33,36|31,33]/* name[38,39] comment[39,46|41,44|39,41]/* ][46,47] comment[48,55|50,53|48,50]/* ([56,57] comment[57,64|59,62|57,59]/* name[65,66] comment[67,74|69,72|67,69]/* ,[74,75] comment[76,83|78,81|76,78]/* )[83,84] comment[85,92|87,90|85,87]/* {[93,94] }[94,95] }[96,97] )[97,98] ;[98,99] ([100,101] class[101,106] {[107,108] comment[109,116|111,114|109,111]/* name[117,120] comment[121,128|123,126|121,123]/* [[129,130] comment[131,138|133,136|131,133]/* name[138,139] comment[139,146|141,144|139,141]/* ][146,147] comment[148,155|150,153|148,150]/* ([156,157] comment[157,164|159,162|157,159]/* )[164,165] comment[166,173|168,171|166,168]/* {[174,175] }[175,176] }[177,178] )[178,179] ;[179,180] ([181,182] class[182,187] {[188,189] name[190,193] comment[194,201|196,199|194,196]/* [[202,203] name[203,204] ][204,205] ([206,207] )[207,208] {[209,210] }[210,211] }[212,213] )[213,214] ;[214,215] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body[0]: ExpressionStatement[0,99]
    expression: ClassExpression[1,97]
      body: ClassBody[7,97]
        body: MethodDefinition[17,95] computed kind="set"
          key: Identifier[38,39] name="f"
          value: FunctionExpression[56,95]
            params: Identifier[65,66] name="a"
            body: BlockStatement[93,95]
  body[1]: ExpressionStatement[100,180]
    expression: ClassExpression[101,178]
      body: ClassBody[107,178]
        body: MethodDefinition[117,176] computed kind="get"
          key: Identifier[138,139] name="f"
          value: FunctionExpression[156,176]
            body: BlockStatement[174,176]
  body[2]: ExpressionStatement[181,215]
    expression: ClassExpression[182,213]
      body: ClassBody[188,213]
        body: MethodDefinition[190,211] computed kind="get"
          key: Identifier[203,204] name="f"
          value: FunctionExpression[206,211]
            body: BlockStatement[209,211]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    set [f](a) {}
  }
);
(
  class {
    get [f]() {}
  }
);
(
  class {
    get [f]() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{set[f](a){}});(class{get[f](){}});(class{get[f](){}});
```

## prints {"mode":"copy"}: code

```
(class { /* 1 */ set /* 2 */ [ /* 3 */f/* 4 */] /* 5 */ (/* 6 */ a /* 7 */, /* 8 */) /* 9 */ {} });
(class { /* 1 */ get /* 2 */ [ /* 3 */f/* 4 */] /* 5 */ (/* 6 */) /* 7 */ {} });
(class { get /* 1 */ [f] () {} });

```
