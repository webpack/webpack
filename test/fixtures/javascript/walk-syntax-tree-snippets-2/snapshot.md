## tokenizes: tokens

```
name[0,2] ([2,3] string[3,8|4,7]="a,b" .[8,9] name[9,14] ([14,15] string[15,18|16,17]="," )[18,19] ,[19,20] string[21,26|22,25]="abc" .[26,27] name[27,34] ([34,35] string[35,38|36,37]="b" ,[38,39] string[40,43|41,42]="c" )[43,44] ,[44,45] string[46,49|47,48]="a" .[49,50] name[50,57] ([57,58] string[58,61|59,60]="a" )[61,62] ,[62,63] `[64,65] template[65,66] ${[66,68] num[68,69] }[69,70] template[70,70] `[70,71] .[71,72] name[72,78] ([78,79] name[79,80] )[80,81] )[81,82] ;[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: ExpressionStatement[0,83]
    expression: CallExpression[0,82]
      callee: Identifier[0,2] name="fn"
      arguments[0]: CallExpression[3,19]
        callee: MemberExpression[3,14]
          object: Literal[3,8] value="a,b" raw="\"a,b\""
          property: Identifier[9,14] name="split"
        arguments: Literal[15,18] value="," raw="\",\""
      arguments[1]: CallExpression[21,44]
        callee: MemberExpression[21,34]
          object: Literal[21,26] value="abc" raw="\"abc\""
          property: Identifier[27,34] name="replace"
        arguments[0]: Literal[35,38] value="b" raw="\"b\""
        arguments[1]: Literal[40,43] value="c" raw="\"c\""
      arguments[2]: CallExpression[46,62]
        callee: MemberExpression[46,57]
          object: Literal[46,49] value="a" raw="\"a\""
          property: Identifier[50,57] name="indexOf"
        arguments: Literal[58,61] value="a" raw="\"a\""
      arguments[3]: CallExpression[64,81]
        callee: MemberExpression[64,78]
          object: TemplateLiteral[64,71]
            quasis[0]: TemplateElement[65,66] value={"raw":"t","cooked":"t"}
            quasis[1]: TemplateElement[70,70] value={"raw":"","cooked":""} tail
            expressions: Literal[68,69] value=1 raw="1"
          property: Identifier[72,78] name="concat"
        arguments: Identifier[79,80] name="x"
```

## prints {"mode":"beautify"}: code

```
fn(
  "a,b".split(","),
  "abc".replace("b", "c"),
  "a".indexOf("a"),
  `t${1}`.concat(x)
);
```

## prints {"mode":"minify"}: code

```
fn("a,b".split(","),"abc".replace("b","c"),"a".indexOf("a"),`t${1}`.concat(x));
```

## prints {"mode":"copy"}: code

```
fn("a,b".split(","), "abc".replace("b", "c"), "a".indexOf("a"), `t${1}`.concat(x));
```
