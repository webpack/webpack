## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] `[12,13] template[13,23]="${ beep }" `[23,24] ,[24,25] `[25,26] template[26,31]="a${b" `[31,32] ,[32,33] `[33,34] template[34,39] `[39,40] ,[40,41] `[41,42] template[42,46] `[46,47] ,[47,48] `[48,49] template[49,53]="a\nb" `[53,54] ,[54,55] `[55,56] template[56,60]="x`y" `[60,61] ,[61,62] `[62,63] template[63,63] ${[63,65] num[65,66] }[66,67] template[67,70]="${" `[70,71] )[71,72] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: ExpressionStatement[0,72]
    expression: CallExpression[0,72]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: TemplateLiteral[12,24]
        quasis: TemplateElement[13,23] value={"raw":"\\${ beep }","cooked":"${ beep }"} tail
      arguments[1]: TemplateLiteral[25,32]
        quasis: TemplateElement[26,31] value={"raw":"a\\${b","cooked":"a${b"} tail
      arguments[2]: TemplateLiteral[33,40]
        quasis: TemplateElement[34,39] value={"raw":"plain","cooked":"plain"} tail
      arguments[3]: TemplateLiteral[41,47]
        quasis: TemplateElement[42,46] value={"raw":"it\"s","cooked":"it\"s"} tail
      arguments[4]: TemplateLiteral[48,54]
        quasis: TemplateElement[49,53] value={"raw":"a\\nb","cooked":"a\nb"} tail
      arguments[5]: TemplateLiteral[55,61]
        quasis: TemplateElement[56,60] value={"raw":"x\\`y","cooked":"x`y"} tail
      arguments[6]: TemplateLiteral[62,71]
        quasis[0]: TemplateElement[63,63] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[67,70] value={"raw":"\\${","cooked":"${"} tail
        expressions: Literal[65,66] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(`\${ beep }`, `a\${b`, `plain`, `it"s`, `a\nb`, `x\`y`, `${1}\${`);
```

## prints {"mode":"minify"}: code

```
console.log(`\${ beep }`,`a\${b`,`plain`,`it"s`,`a\nb`,`x\`y`,`${1}\${`);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
console.log("${ beep }","a${b",`plain`,`it"s`,`a\nb`,"x`y","1${");
```

## prints {"mode":"copy"}: code

```
console.log(`\${ beep }`,`a\${b`,`plain`,`it"s`,`a\nb`,`x\`y`,`${1}\${`)
```
