## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] `[12,13] template[13,13] ${[13,15] name[15,25] .[25,26] name[26,30] }[30,31] template[31,34]=" \u0000" ${[34,36] num[36,37] }[37,38] template[38,40] ${[40,42] string[42,52|43,51]="/script>" }[52,53] template[53,55] ${[55,57] string[57,62|58,61]="!--" }[62,63] template[63,63] `[63,64] )[64,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[0,66]
    expression: CallExpression[0,65]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: TemplateLiteral[12,64]
        quasis[0]: TemplateElement[13,13] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[31,34] value={"raw":" \\0","cooked":" \u0000"}
        quasis[2]: TemplateElement[38,40] value={"raw":" <","cooked":" <"}
        quasis[3]: TemplateElement[53,55] value={"raw":" <","cooked":" <"}
        quasis[4]: TemplateElement[63,63] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[15,30]
          object: Identifier[15,25] name="globalThis"
          property: Identifier[26,30] name="name"
        expressions[1]: Literal[36,37] value=1 raw="1"
        expressions[2]: Literal[42,52] value="/script>" raw="\"/script>\""
        expressions[3]: Literal[57,62] value="!--" raw="\"!--\""
```

## prints {"mode":"beautify"}: code

```
console.log(`${globalThis.name} \0${1} <${"/script>"} <${"!--"}`);
```

## prints {"mode":"copy"}: code

```
console.log(`${globalThis.name} \0${1} <${"/script>"} <${"!--"}`);

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(`${globalThis.name} \x001 <\/script> \x3c!--`);
```
