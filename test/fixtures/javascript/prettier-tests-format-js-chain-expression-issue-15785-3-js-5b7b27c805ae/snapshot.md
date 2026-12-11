## tokenizes: tokens

```
name[0,6] .[6,7] name[7,10] ([10,11] `[14,15] template[15,58] ${[58,60] name[60,67] ?.[67,69] name[69,71] }[71,72] template[72,122] ${[122,124] name[124,128] .[128,129] name[129,138] ([138,139] name[139,147] )[147,148] }[148,149] template[149,149] `[149,150] )[151,152] ;[152,153] name[154,160] .[160,161] name[161,164] ([164,165] `[168,169] template[169,212] ${[212,214] name[214,221] .[221,222] name[222,224] }[224,225] template[225,275] ${[275,277] name[277,281] .[281,282] name[282,291] ([291,292] name[292,300] )[300,301] }[301,302] template[302,302] `[302,303] )[304,305] ;[305,306] end=307
```

## parses: tree

```
Program[0,307] sourceType="module"
  body[0]: ExpressionStatement[0,153]
    expression: CallExpression[0,152]
      callee: MemberExpression[0,10]
        object: Identifier[0,6] name="logger"
        property: Identifier[7,10] name="log"
      arguments: TemplateLiteral[14,150]
        quasis[0]: TemplateElement[15,58] value={"raw":"A long template string with a conditional: ","cooked":"A long template string with a conditional: "}
        quasis[1]: TemplateElement[72,122] value={"raw":", and then some more content that continues until ","cooked":", and then some more content that continues until "}
        quasis[2]: TemplateElement[149,149] value={"raw":"","cooked":""} tail
        expressions[0]: ChainExpression[60,71]
          expression: MemberExpression[60,71] optional
            object: Identifier[60,67] name="channel"
            property: Identifier[69,71] name="id"
        expressions[1]: CallExpression[124,148]
          callee: MemberExpression[124,138]
            object: Identifier[124,128] name="JSON"
            property: Identifier[129,138] name="stringify"
          arguments: Identifier[139,147] name="location"
  body[1]: ExpressionStatement[154,306]
    expression: CallExpression[154,305]
      callee: MemberExpression[154,164]
        object: Identifier[154,160] name="logger"
        property: Identifier[161,164] name="log"
      arguments: TemplateLiteral[168,303]
        quasis[0]: TemplateElement[169,212] value={"raw":"A long template string with a conditional: ","cooked":"A long template string with a conditional: "}
        quasis[1]: TemplateElement[225,275] value={"raw":", and then some more content that continues until ","cooked":", and then some more content that continues until "}
        quasis[2]: TemplateElement[302,302] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[214,224]
          object: Identifier[214,221] name="channel"
          property: Identifier[222,224] name="id"
        expressions[1]: CallExpression[277,301]
          callee: MemberExpression[277,291]
            object: Identifier[277,281] name="JSON"
            property: Identifier[282,291] name="stringify"
          arguments: Identifier[292,300] name="location"
```

## prints {"mode":"beautify"}: code

```
logger.log(
  `A long template string with a conditional: ${channel?.id}, and then some more content that continues until ${JSON.stringify(
    location
  )}`
);
logger.log(
  `A long template string with a conditional: ${channel.id}, and then some more content that continues until ${JSON.stringify(
    location
  )}`
);
```

## prints {"mode":"minify"}: code

```
logger.log(`A long template string with a conditional: ${channel?.id}, and then some more content that continues until ${JSON.stringify(location)}`);logger.log(`A long template string with a conditional: ${channel.id}, and then some more content that continues until ${JSON.stringify(location)}`);
```

## prints {"mode":"copy"}: code

```
logger.log(
  `A long template string with a conditional: ${channel?.id}, and then some more content that continues until ${JSON.stringify(location)}`
);
logger.log(
  `A long template string with a conditional: ${channel.id}, and then some more content that continues until ${JSON.stringify(location)}`
);

```
