## tokenizes: tokens

```
name[0,2] ([2,3] `[3,4] template[4,5] ${[5,7] name[7,8] }[8,9] template[9,10] `[10,11] ,[11,12] name[13,19] .[19,20] name[20,23] `[23,24] template[24,25] ${[25,27] num[27,28] }[28,29] template[29,29] `[29,30] ,[30,31] name[32,33] ?[34,35] num[36,37] :[38,39] num[40,41] ,[41,42] true[43,47] ?[48,49] name[50,51] :[52,53] name[54,55] ,[55,56] name[57,58] ||[59,61] name[62,63] ,[63,64] name[65,66] &&[67,69] num[70,71] ,[71,72] name[73,74] ??[75,77] num[78,79] )[79,80] ;[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExpressionStatement[0,81]
    expression: CallExpression[0,80]
      callee: Identifier[0,2] name="fn"
      arguments[0]: TemplateLiteral[3,11]
        quasis[0]: TemplateElement[4,5] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[9,10] value={"raw":"c","cooked":"c"} tail
        expressions: Identifier[7,8] name="b"
      arguments[1]: TaggedTemplateExpression[13,30]
        tag: MemberExpression[13,23]
          object: Identifier[13,19] name="String"
          property: Identifier[20,23] name="raw"
        quasi: TemplateLiteral[23,30]
          quasis[0]: TemplateElement[24,25] value={"raw":"x","cooked":"x"}
          quasis[1]: TemplateElement[29,29] value={"raw":"","cooked":""} tail
          expressions: Literal[27,28] value=1 raw="1"
      arguments[2]: ConditionalExpression[32,41]
        test: Identifier[32,33] name="a"
        consequent: Literal[36,37] value=1 raw="1"
        alternate: Literal[40,41] value=2 raw="2"
      arguments[3]: ConditionalExpression[43,55]
        test: Literal[43,47] value=true raw="true"
        consequent: Identifier[50,51] name="x"
        alternate: Identifier[54,55] name="b"
      arguments[4]: LogicalExpression[57,63] operator="||"
        left: Identifier[57,58] name="a"
        right: Identifier[62,63] name="b"
      arguments[5]: LogicalExpression[65,71] operator="&&"
        left: Identifier[65,66] name="a"
        right: Literal[70,71] value=1 raw="1"
      arguments[6]: LogicalExpression[73,79] operator="??"
        left: Identifier[73,74] name="a"
        right: Literal[78,79] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
fn(
  `a${b}c`,
  String.raw`x${1}`,
  a ? 1 : 2,
  true ? x : b,
  a || b,
  a && 1,
  a ?? 2
);
```

## prints {"mode":"minify"}: code

```
fn(`a${b}c`,String.raw`x${1}`,a?1:2,true?x:b,a||b,a&&1,a??2);
```

## prints {"mode":"copy"}: code

```
fn(`a${b}c`, String.raw`x${1}`, a ? 1 : 2, true ? x : b, a || b, a && 1, a ?? 2);
```
