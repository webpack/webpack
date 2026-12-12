## tokenizes: tokens

```
name[0,2] ([2,3] [[3,4] num[4,5] ,[5,6] num[7,8] ][8,9] ,[9,10] [[11,12] ...[12,15] name[15,16] ][16,17] ,[17,18] {[19,20] }[20,21] .[21,22] name[22,23] ,[23,24] name[25,26] ?.[26,28] name[28,29] ,[29,30] name[31,32] ?.[32,34] name[34,35] .[35,36] name[36,37] ([37,38] )[38,39] ,[39,40] new[41,44] name[45,50] ([50,51] num[51,52] )[52,53] ,[53,54] this[55,59] ,[59,60] import[61,67] .[67,68] name[68,72] .[72,73] name[73,76] ,[76,77] num[78,80]=1n )[80,81] ;[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ExpressionStatement[0,82]
    expression: CallExpression[0,81]
      callee: Identifier[0,2] name="fn"
      arguments[0]: ArrayExpression[3,9]
        elements[0]: Literal[4,5] value=1 raw="1"
        elements[1]: Literal[7,8] value=2 raw="2"
      arguments[1]: ArrayExpression[11,17]
        elements: SpreadElement[12,16]
          argument: Identifier[15,16] name="a"
      arguments[2]: MemberExpression[19,23]
        object: ObjectExpression[19,21]
        property: Identifier[22,23] name="x"
      arguments[3]: ChainExpression[25,29]
        expression: MemberExpression[25,29] optional
          object: Identifier[25,26] name="a"
          property: Identifier[28,29] name="b"
      arguments[4]: ChainExpression[31,39]
        expression: CallExpression[31,39]
          callee: MemberExpression[31,37]
            object: MemberExpression[31,35] optional
              object: Identifier[31,32] name="a"
              property: Identifier[34,35] name="b"
            property: Identifier[36,37] name="c"
      arguments[5]: NewExpression[41,53]
        callee: Identifier[45,50] name="Array"
        arguments: Literal[51,52] value=1 raw="1"
      arguments[6]: ThisExpression[55,59]
      arguments[7]: MemberExpression[61,76]
        object: MetaProperty[61,72]
          meta: Identifier[61,67] name="import"
          property: Identifier[68,72] name="meta"
        property: Identifier[73,76] name="url"
      arguments[8]: Literal[78,80] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
fn(
  [1, 2],
  [...a],
  {}.x,
  a?.b,
  a?.b.c(),
  new Array(1),
  this,
  import.meta.url,
  1n
);
```

## prints {"mode":"minify"}: code

```
fn([1,2],[...a],{}.x,a?.b,a?.b.c(),new Array(1),this,import.meta.url,1n);
```

## prints {"mode":"copy"}: code

```
fn([1, 2], [...a], {}.x, a?.b, a?.b.c(), new Array(1), this, import.meta.url, 1n);
```
