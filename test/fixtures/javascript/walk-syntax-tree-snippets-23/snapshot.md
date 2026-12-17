## tokenizes: tokens

```
name[0,2] ([2,3] typeof[3,9] function[10,18] ([19,20] )[20,21] {[22,23] }[23,24] ,[24,25] typeof[26,32] string[33,36|34,35]="s" ,[36,37] typeof[38,44] `[45,46] template[46,46] ${[46,48] name[48,49] }[49,50] template[50,50] `[50,51] ,[51,52] typeof[53,59] name[60,69] ,[69,70] typeof[71,77] num[78,79] ,[79,80] typeof[81,87] num[88,90]=1n )[90,91] ;[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body: ExpressionStatement[0,92]
    expression: CallExpression[0,91]
      callee: Identifier[0,2] name="fn"
      arguments[0]: UnaryExpression[3,24] prefix operator="typeof"
        argument: FunctionExpression[10,24]
          body: BlockStatement[22,24]
      arguments[1]: UnaryExpression[26,36] prefix operator="typeof"
        argument: Literal[33,36] value="s" raw="\"s\""
      arguments[2]: UnaryExpression[38,51] prefix operator="typeof"
        argument: TemplateLiteral[45,51]
          quasis[0]: TemplateElement[46,46] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[50,50] value={"raw":"","cooked":""} tail
          expressions: Identifier[48,49] name="x"
      arguments[3]: UnaryExpression[53,69] prefix operator="typeof"
        argument: Identifier[60,69] name="undefined"
      arguments[4]: UnaryExpression[71,79] prefix operator="typeof"
        argument: Literal[78,79] value=1 raw="1"
      arguments[5]: UnaryExpression[81,90] prefix operator="typeof"
        argument: Literal[88,90] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
fn(
  typeof function () {},
  typeof "s",
  typeof `${x}`,
  typeof undefined,
  typeof 1,
  typeof 1n
);
```

## prints {"mode":"minify"}: code

```
fn(typeof function(){},typeof"s",typeof`${x}`,typeof undefined,typeof 1,typeof 1n);
```

## prints {"mode":"copy"}: code

```
fn(typeof function () {}, typeof "s", typeof `${x}`, typeof undefined, typeof 1, typeof 1n);
```
