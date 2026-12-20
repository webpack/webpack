## tokenizes: tokens

```
name[0,2] ([2,3] typeof[3,9] name[10,11] ,[11,12] typeof[13,19] name[20,27] ,[27,28] typeof[29,35] name[36,37] .[37,38] name[38,39] ,[39,40] typeof[41,47] ([48,49] ([49,50] )[50,51] =>[52,54] num[55,56] )[56,57] ,[57,58] void[59,63] num[64,65] ,[65,66] void[67,71] name[72,73] ,[73,74] !/~[75,76] num[76,77] ,[77,78] !/~[79,80] num[80,81] )[81,82] ;[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: ExpressionStatement[0,83]
    expression: CallExpression[0,82]
      callee: Identifier[0,2] name="fn"
      arguments[0]: UnaryExpression[3,11] prefix operator="typeof"
        argument: Identifier[10,11] name="a"
      arguments[1]: UnaryExpression[13,27] prefix operator="typeof"
        argument: Identifier[20,27] name="require"
      arguments[2]: UnaryExpression[29,39] prefix operator="typeof"
        argument: MemberExpression[36,39]
          object: Identifier[36,37] name="x"
          property: Identifier[38,39] name="y"
      arguments[3]: UnaryExpression[41,57] prefix operator="typeof"
        argument: ArrowFunctionExpression[49,56] expression
          body: Literal[55,56] value=1 raw="1"
      arguments[4]: UnaryExpression[59,65] prefix operator="void"
        argument: Literal[64,65] value=0 raw="0"
      arguments[5]: UnaryExpression[67,73] prefix operator="void"
        argument: Identifier[72,73] name="a"
      arguments[6]: UnaryExpression[75,77] prefix operator="!"
        argument: Literal[76,77] value=0 raw="0"
      arguments[7]: UnaryExpression[79,81] prefix operator="~"
        argument: Literal[80,81] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
fn(
  typeof a,
  typeof require,
  typeof x.y,
  typeof (() => 1),
  void 0,
  void a,
  !0,
  ~1
);
```

## prints {"mode":"minify"}: code

```
fn(typeof a,typeof require,typeof x.y,typeof(()=>1),void 0,void a,!0,~1);
```

## prints {"mode":"copy"}: code

```
fn(typeof a, typeof require, typeof x.y, typeof (() => 1), void 0, void a, !0, ~1);
```
