## tokenizes: tokens

```
name[0,5] function[6,14] *[14,15] name[16,17] ([17,18] )[18,19] {[20,21] return[22,28] ([29,30] name[33,69] &&[70,72] name[75,115] &&[116,118] name[121,137] )[138,139] ;[139,140] name[142,147] ([148,149] name[152,188] &&[189,191] name[196,236] &&[237,239] name[244,260] )[261,262] ;[262,263] name[265,270] ([271,272] name[275,311] &&[312,314] name[319,359] &&[360,362] name[367,383] )[384,385] ;[385,386] }[387,388] end=389
```

## parses: tree

```
Program[0,389] sourceType="module"
  body: FunctionDeclaration[0,388] generator async
    id: Identifier[16,17] name="f"
    body: BlockStatement[20,388]
      body[0]: ReturnStatement[22,140]
        argument: LogicalExpression[33,137] operator="&&"
          left: LogicalExpression[33,115] operator="&&"
            left: Identifier[33,69] name="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
            right: Identifier[75,115] name="bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
          right: Identifier[121,137] name="cccccccccccccccc"
      body[1]: ExpressionStatement[142,263]
        expression: YieldExpression[142,262]
          argument: LogicalExpression[152,260] operator="&&"
            left: LogicalExpression[152,236] operator="&&"
              left: Identifier[152,188] name="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
              right: Identifier[196,236] name="bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
            right: Identifier[244,260] name="cccccccccccccccc"
      body[2]: ExpressionStatement[265,386]
        expression: AwaitExpression[265,385]
          argument: LogicalExpression[275,383] operator="&&"
            left: LogicalExpression[275,359] operator="&&"
              left: Identifier[275,311] name="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
              right: Identifier[319,359] name="bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
            right: Identifier[367,383] name="cccccccccccccccc"
```

## prints {"mode":"beautify"}: code

```
async function* f() {
  return aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
    cccccccccccccccc;

  yield aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
    cccccccccccccccc;

  await (
    aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&
      bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
      cccccccccccccccc
  );
}
```

## prints {"mode":"minify"}: code

```
async function*f(){return aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb&&cccccccccccccccc;yield aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb&&cccccccccccccccc;await(aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb&&cccccccccccccccc)}
```

## prints {"mode":"copy"}: code

```
async function* f() {
return (
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&
  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
  cccccccccccccccc
);

yield (
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
    cccccccccccccccc
);

await (
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
    cccccccccccccccc
);
}

```
