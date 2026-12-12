## tokenizes: tokens

```
if[0,2] ([3,4] !/~[4,5] name[5,10] )[10,11] name[12,15] `[15,16] template[16,17] `[17,18] ;[18,19] if[20,22] ([23,24] name[24,28] )[28,29] name[30,33] `[33,34] template[34,34] ${[34,36] name[36,41] }[41,42] template[42,42] `[42,43] ;[43,44] name[45,51] =[52,53] !/~[54,55] ([55,56] name[56,59] `[59,60] template[60,61] `[61,62] )[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: IfStatement[0,19]
    test: UnaryExpression[4,10] prefix operator="!"
      argument: Identifier[5,10] name="ready"
    consequent: ExpressionStatement[12,19]
      expression: TaggedTemplateExpression[12,18]
        tag: Identifier[12,15] name="tag"
        quasi: TemplateLiteral[15,18]
          quasis: TemplateElement[16,17] value={"raw":"x","cooked":"x"} tail
  body[1]: IfStatement[20,44]
    test: Identifier[24,28] name="done"
    consequent: ExpressionStatement[30,44]
      expression: TaggedTemplateExpression[30,43]
        tag: Identifier[30,33] name="tag"
        quasi: TemplateLiteral[33,43]
          quasis[0]: TemplateElement[34,34] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[42,42] value={"raw":"","cooked":""} tail
          expressions: Identifier[36,41] name="value"
  body[2]: ExpressionStatement[45,64]
    expression: AssignmentExpression[45,63] operator="="
      left: Identifier[45,51] name="result"
      right: UnaryExpression[54,63] prefix operator="!"
        argument: TaggedTemplateExpression[56,62]
          tag: Identifier[56,59] name="tag"
          quasi: TemplateLiteral[59,62]
            quasis: TemplateElement[60,61] value={"raw":"y","cooked":"y"} tail
```

## prints {"mode":"beautify"}: code

```
if (!ready) tag`x`;
if (done) tag`${value}`;
result = !tag`y`;
```

## prints {"mode":"minify"}: code

```
if(!ready)tag`x`;if(done)tag`${value}`;result=!tag`y`;
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":false}}: code

```
ready||tag`x`,done&&tag`${value}`,result=!tag`y`;
```

## prints {"mode":"copy"}: code

```
if (!ready) tag`x`;
if (done) tag`${value}`;
result = !(tag`y`);

```
