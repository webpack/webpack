## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] `[12,13] template[13,13] ${[13,15] num[15,16] }[16,17] template[17,19] `[19,20] )[20,21] ;[21,22] name[23,30] .[30,31] name[31,34] ([34,35] `[35,36] template[36,36] ${[36,38] name[38,44] .[44,45] name[45,48] `[48,49] template[49,50] `[50,51] }[51,52] template[52,54] `[54,55] )[55,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: TemplateLiteral[12,20]
        quasis[0]: TemplateElement[13,13] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[17,19] value={"raw":" x","cooked":" x"} tail
        expressions: Literal[15,16] value=1 raw="1"
  body[1]: ExpressionStatement[23,57]
    expression: CallExpression[23,56]
      callee: MemberExpression[23,34]
        object: Identifier[23,30] name="console"
        property: Identifier[31,34] name="log"
      arguments: TemplateLiteral[35,55]
        quasis[0]: TemplateElement[36,36] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[52,54] value={"raw":" y","cooked":" y"} tail
        expressions: TaggedTemplateExpression[38,51]
          tag: MemberExpression[38,48]
            object: Identifier[38,44] name="String"
            property: Identifier[45,48] name="raw"
          quasi: TemplateLiteral[48,51]
            quasis: TemplateElement[49,50] value={"raw":"a","cooked":"a"} tail
```

## prints {"mode":"beautify"}: code

```
console.log(`${1} x`);
console.log(`${String.raw`a`} y`);
```

## prints {"mode":"minify"}: code

```
console.log(`${1} x`);console.log(`${String.raw`a`} y`);
```

## prints {"mode":"minify","compress":{},"ecma":2020}: code

```
console.log(`1 x`),console.log(`${String.raw`a`} y`);
```

## prints {"mode":"copy"}: code

```
console.log(`${1} x`);
console.log(`${String.raw`a`} y`);

```
