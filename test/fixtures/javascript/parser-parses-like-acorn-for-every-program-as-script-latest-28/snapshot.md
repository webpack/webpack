## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] ,[11,12] name[13,14] :[14,15] num[16,17] ,[17,18] [[19,20] name[20,21] ][21,22] :[22,23] num[24,25] ,[25,26] name[27,28] ([28,29] )[29,30] {[31,32] }[32,33] ,[33,34] name[35,38] name[39,40] ([40,41] )[41,42] {[43,44] }[44,45] ,[45,46] name[47,50] name[51,52] ([52,53] name[53,54] )[54,55] {[56,57] }[57,58] ,[58,59] name[60,65] name[66,67] ([67,68] )[68,69] {[70,71] }[71,72] ,[72,73] *[74,75] name[75,76] ([76,77] )[77,78] {[79,80] }[80,81] ,[81,82] name[83,88] *[89,90] name[90,91] ([91,92] )[92,93] {[94,95] }[95,96] ,[96,97] ...[98,101] name[101,107] ,[107,108] name[109,118] :[118,119] null[120,124] }[125,126] ;[126,127] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: VariableDeclaration[0,127] kind="var"
    declarations: VariableDeclarator[4,126]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,126]
        properties[0]: Property[10,11] shorthand kind="init"
          key: Identifier[10,11] name="a"
          value: Identifier[10,11] name="a"
        properties[1]: Property[13,17] kind="init"
          key: Identifier[13,14] name="b"
          value: Literal[16,17] value=1 raw="1"
        properties[2]: Property[19,25] computed kind="init"
          key: Identifier[20,21] name="c"
          value: Literal[24,25] value=2 raw="2"
        properties[3]: Property[27,33] method kind="init"
          key: Identifier[27,28] name="d"
          value: FunctionExpression[28,33]
            body: BlockStatement[31,33]
        properties[4]: Property[35,45] kind="get"
          key: Identifier[39,40] name="e"
          value: FunctionExpression[40,45]
            body: BlockStatement[43,45]
        properties[5]: Property[47,58] kind="set"
          key: Identifier[51,52] name="e"
          value: FunctionExpression[52,58]
            params: Identifier[53,54] name="v"
            body: BlockStatement[56,58]
        properties[6]: Property[60,72] method kind="init"
          key: Identifier[66,67] name="f"
          value: FunctionExpression[67,72] async
            body: BlockStatement[70,72]
        properties[7]: Property[74,81] method kind="init"
          key: Identifier[75,76] name="g"
          value: FunctionExpression[76,81] generator
            body: BlockStatement[79,81]
        properties[8]: Property[83,96] method kind="init"
          key: Identifier[90,91] name="h"
          value: FunctionExpression[91,96] generator async
            body: BlockStatement[94,96]
        properties[9]: SpreadElement[98,107]
          argument: Identifier[101,107] name="spread"
        properties[10]: Property[109,124] kind="init"
          key: Identifier[109,118] name="__proto__"
          value: Literal[120,124] raw="null"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    a: a,
    b: 1,
    [c]: 2,
    d() {},
    get e() {},
    set e(v) {},
    async f() {},
    * g() {},
    async* h() {},
    ...spread,
    __proto__: null
  };
```

## prints {"mode":"minify"}: code

```
var o={a:a,b:1,[c]:2,d(){},get e(){},set e(v){},async f(){},*g(){},async*h(){},...spread,__proto__:null};
```

## prints {"mode":"copy"}: code

```
var o = { a, b: 1, [c]: 2, d() {}, get e() {}, set e(v) {}, async f() {}, *g() {}, async *h() {}, ...spread, __proto__: null };
```
