## tokenizes: tokens

```
name[0,1] ([1,2] `[2,3] template[3,3] ${[3,5] ([5,6] name[6,7] ([7,8] )[8,9] ,[9,10] num[11,12] )[12,13] &&[14,16] name[17,18] }[18,19] template[19,19] `[19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: Identifier[0,1] name="f"
      arguments: TemplateLiteral[2,20]
        quasis[0]: TemplateElement[3,3] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[19,19] value={"raw":"","cooked":""} tail
        expressions: LogicalExpression[5,18] operator="&&"
          left: SequenceExpression[6,12]
            expressions[0]: CallExpression[6,9]
              callee: Identifier[6,7] name="g"
            expressions[1]: Literal[11,12] value=1 raw="1"
          right: Identifier[17,18] name="c"
```

## prints {"mode":"beautify"}: code

```
f(`${(g(), 1) && c}`);
```

## prints {"mode":"minify"}: code

```
f(`${(g(),1)&&c}`);
```

## prints {"mode":"copy"}: code

```
f(`${(g(), 1) && c}`);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
f(`${g(),c}`);
```
