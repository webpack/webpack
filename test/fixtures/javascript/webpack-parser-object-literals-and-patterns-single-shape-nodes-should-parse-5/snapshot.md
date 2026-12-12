## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ([4,5] )[5,6] {[7,8] }[8,9] ,[9,10] name[11,14] name[15,16] ([16,17] )[17,18] {[19,20] return[21,27] num[28,29] ;[29,30] }[31,32] ,[32,33] name[34,37] name[38,39] ([39,40] name[40,41] )[41,42] {[43,44] }[44,45] ,[45,46] name[47,52] name[53,55] ([55,56] )[56,57] {[58,59] }[59,60] ,[60,61] *[62,63] name[63,66] ([66,67] )[67,68] {[69,70] }[70,71] ,[71,72] [[73,74] name[74,75] ][75,76] :[76,77] num[78,79] ,[79,80] string[81,84|82,83]="s" :[84,85] num[86,87] ,[87,88] num[89,90] :[90,91] num[92,93] ,[93,94] name[95,97] ,[97,98] ...[99,102] name[102,104] }[105,106] )[106,107] ;[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: ExpressionStatement[0,108]
    expression: ObjectExpression[1,106]
      properties[0]: Property[3,9] method kind="init"
        key: Identifier[3,4] name="m"
        value: FunctionExpression[4,9]
          body: BlockStatement[7,9]
      properties[1]: Property[11,32] kind="get"
        key: Identifier[15,16] name="g"
        value: FunctionExpression[16,32]
          body: BlockStatement[19,32]
            body: ReturnStatement[21,30]
              argument: Literal[28,29] value=1 raw="1"
      properties[2]: Property[34,45] kind="set"
        key: Identifier[38,39] name="g"
        value: FunctionExpression[39,45]
          params: Identifier[40,41] name="v"
          body: BlockStatement[43,45]
      properties[3]: Property[47,60] method kind="init"
        key: Identifier[53,55] name="af"
        value: FunctionExpression[55,60] async
          body: BlockStatement[58,60]
      properties[4]: Property[62,71] method kind="init"
        key: Identifier[63,66] name="gen"
        value: FunctionExpression[66,71] generator
          body: BlockStatement[69,71]
      properties[5]: Property[73,79] computed kind="init"
        key: Identifier[74,75] name="k"
        value: Literal[78,79] value=1 raw="1"
      properties[6]: Property[81,87] kind="init"
        key: Literal[81,84] value="s" raw="\"s\""
        value: Literal[86,87] value=2 raw="2"
      properties[7]: Property[89,93] kind="init"
        key: Literal[89,90] value=3 raw="3"
        value: Literal[92,93] value=3 raw="3"
      properties[8]: Property[95,97] shorthand kind="init"
        key: Identifier[95,97] name="sh"
        value: Identifier[95,97] name="sh"
      properties[9]: SpreadElement[99,104]
        argument: Identifier[102,104] name="sp"
```

## prints {"mode":"beautify"}: code

```
(
  {
    m() {},
    get g() {
      return 1;
    },
    set g(v) {},
    async af() {},
    * gen() {},
    [k]: 1,
    s: 2,
    3: 3,
    sh: sh,
    ...sp
  }
);
```

## prints {"mode":"minify"}: code

```
({m(){},get g(){return 1},set g(v){},async af(){},*gen(){},[k]:1,s:2,3:3,sh:sh,...sp});
```

## prints {"mode":"copy"}: code

```
({ m() {}, get g() { return 1; }, set g(v) {}, async af() {}, *gen() {}, [k]: 1, "s": 2, 3: 3, sh, ...sp });
```
